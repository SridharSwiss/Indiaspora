// Panchang API: GET /api/panchang?date=YYYY-MM-DD&place=zurich
//   or ?date=…&lat=47.37&lon=8.54&tz=Europe/Zurich        → the day's panchang as JSON (times in ISO 8601, UTC)
//   add &festivals=1 to get every festival, vrat and sankranti of that year for the place.
// Pure calculation (no database, no external service). Same engine as the /panchang page.
import { NextRequest, NextResponse } from "next/server";
import { computeDay, festivalsForYear, todayIso, parseIso, type Place, type Span, type Element } from "@/lib/panchang/engine";
import { AYANA, CHOGHADIYA, FESTIVAL, GRAHA, KARANA, MASA, NAKSHATRA, PAKSHA, PLACES, RASHI, RITU, SAMVATSARA, VARA, YOGA, tithiName, EKADASHI } from "@/lib/panchang/names";

const iso = (ms: number | null) => (ms == null ? null : new Date(ms).toISOString());
const span = (s: Span) => ({ start: iso(s.start), end: iso(s.end) });

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  let place: Place | undefined = PLACES.find((p) => p.id === (q.get("place") ?? "zurich"));
  if (q.has("lat") || q.has("lon")) {
    const lat = Number(q.get("lat")), lon = Number(q.get("lon")), tz = q.get("tz") ?? "UTC";
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return NextResponse.json({ error: "lat must be -90..90 and lon -180..180" }, { status: 400 });
    try { new Intl.DateTimeFormat("en", { timeZone: tz }); } catch { return NextResponse.json({ error: "tz must be an IANA time zone, e.g. Europe/Zurich" }, { status: 400 }); }
    place = { id: "custom", name: `${lat},${lon}`, lat, lon, tz };
  }
  if (!place) return NextResponse.json({ error: `unknown place; use one of: ${PLACES.map((p) => p.id).join(", ")} or lat, lon and tz` }, { status: 400 });
  const date = q.get("date") ?? todayIso(place.tz);
  const y = parseIso(date).y;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) || y < 1900 || y > 2100) return NextResponse.json({ error: "date must be YYYY-MM-DD between 1900 and 2100" }, { status: 400 });

  const d = computeDay(date, place);
  if (!d) return NextResponse.json({ error: "the Sun does not rise or set at this place on this date" }, { status: 422 });
  const el = (items: Element[], name: (i: number) => string) => items.map((e) => ({ name: name(e.index), start: iso(e.start), end: iso(e.end) }));
  const body: Record<string, unknown> = {
    date, place: { name: place.name, lat: place.lat, lon: place.lon, tz: place.tz },
    method: { ephemeris: "astronomy-engine", ayanamsa: "Lahiri (Chitrapaksha)", ayanamsaDegrees: Number(d.ayanamsa.toFixed(4)), dayStart: "sunrise" },
    sunrise: iso(d.sunrise), sunset: iso(d.sunset), moonrise: iso(d.moonrise), moonset: iso(d.moonset),
    vara: VARA[d.weekday][0], paksha: PAKSHA[d.paksha][0],
    tithi: el(d.tithi, (i) => tithiName(i)[0]), nakshatra: el(d.nakshatra, (i) => NAKSHATRA[i][0]), yoga: el(d.yoga, (i) => YOGA[i][0]), karana: el(d.karana, (i) => KARANA[i][0]),
    month: { amanta: MASA[d.month.amanta][0], purnimanta: MASA[d.month.purnimanta][0], adhika: d.month.adhika },
    year: { shaka: d.shaka, vikram: d.vikram, gujaratiVikram: d.gujaratiVikram, samvatsara: SAMVATSARA[d.samvatsara][0] },
    sunSign: RASHI[d.sunRashi][0], moonSign: RASHI[d.moonRashi][0], ritu: RITU[d.ritu][0], ayana: AYANA[d.ayana][0],
    avoid: { rahuKalam: span(d.rahu), yamaganda: span(d.yamaganda), gulikaKalam: span(d.gulika) },
    good: { brahmaMuhurta: span(d.brahma), abhijitMuhurta: span(d.abhijit) },
    choghadiya: { day: d.choghadiyaDay.map((c) => ({ name: CHOGHADIYA[c.type][0], ...span(c) })), night: d.choghadiyaNight.map((c) => ({ name: CHOGHADIYA[c.type][0], ...span(c) })) },
    hora: { day: d.horaDay.map((h) => ({ lord: GRAHA[h.lord][0], ...span(h) })), night: d.horaNight.map((h) => ({ lord: GRAHA[h.lord][0], ...span(h) })) },
  };
  if (q.get("festivals") === "1") {
    body.festivals = festivalsForYear(y, place).map((h) => ({
      date: h.date, kind: h.kind,
      name: h.id === "ekadashi" && h.month != null ? `${EKADASHI[h.month][h.paksha ?? 0][0]} Ekadashi` : h.id === "sankranti" && h.rashi != null ? `${RASHI[h.rashi][0]} Sankranti` : (h.id === "purnima" || h.id === "amavasya") && h.month != null ? `${MASA[h.month][0]} ${FESTIVAL[h.id][0]}` : FESTIVAL[h.id][0],
      ...(h.at ? { at: iso(h.at) } : {}),
    }));
  }
  return NextResponse.json(body, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400", "Access-Control-Allow-Origin": "*" } });
}
