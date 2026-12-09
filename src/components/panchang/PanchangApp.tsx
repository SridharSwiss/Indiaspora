"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, LocateFixed } from "lucide-react";
import { useTr } from "@/lib/i18n/client";
import { isLocale } from "@/lib/i18n/config";
import { addDays, computeDay, localToUtc, parseIso, todayIso, type DayPanchang, type Element, type Place, type Span } from "@/lib/panchang/engine";
import { AYANA, CHOGHADIYA, CHOGHADIYA_QUALITY, GRAHA, KARANA, MASA, ADHIKA, NAKSHATRA, PAKSHA, PLACES, RASHI, RITU, SAMVATSARA, VARA, YOGA, tithiName, DEFAULT_PLACE, type Name } from "@/lib/panchang/names";
import { LOCALE_SCRIPT, SCRIPTS, type Script } from "@/lib/panchang/script";
import { BAD, Card, Ctx, GOOD, MoonIcon, Row, makeClock, makeDates, makeNm, useP, useScriptFont, useTranslit, TAB_SLUG, type PanchangCtx, type Tab } from "./shared";
import { KundaliView, MuhurtaExtras, TransitsCard } from "./Extras";
import { FestivalsView, MonthView, SkyView } from "./CalendarViews";
import StotraLibrary from "./StotraLibrary";

const TABS: Tab[] = ["today", "muhurta", "month", "festivals", "sky", "kundali"];
const isIso = (s: string | null): s is string => !!s && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

export default function PanchangApp({ initialDate, initialTab = "today" }: { initialDate: string; initialTab?: Tab }) {
  const { tr, locale, href } = useTr();
  const [place, setPlace] = useState<Place>(DEFAULT_PLACE);
  const [date, setDate] = useState(initialDate);
  const [tab, setTab] = useState<Tab>(initialTab);
  const [script, setScriptState] = useState<Script>(isLocale(locale) ? LOCALE_SCRIPT[locale] : "latin");
  const [textId, setTextId] = useState<string | null>(null);
  const [today, setToday] = useState(initialDate);
  const [geoMsg, setGeoMsg] = useState("");
  const [ready, setReady] = useState(false);

  // restore saved choices and the shared link (?tab=&date=&place=&text=)
  useEffect(() => {
    let p = DEFAULT_PLACE as Place;
    try {
      const saved = JSON.parse(localStorage.getItem("panchang.place") || "null");
      if (saved && typeof saved.lat === "number" && typeof saved.lon === "number" && typeof saved.tz === "string") p = saved;
      const s = localStorage.getItem("panchang.script") as Script | null;
      if (s && SCRIPTS.some((x) => x.id === s)) setScriptState(s);
    } catch {}
    const q = new URLSearchParams(window.location.search);
    const qp = PLACES.find((x) => x.id === q.get("place"));
    if (qp) p = qp;
    setPlace(p);
    const t = todayIso(p.tz);
    setToday(t);
    setDate(isIso(q.get("date")) ? q.get("date")! : t);
    if (q.get("text")) { window.location.replace(href("/community/spiritual") + "?tab=stotras&text=" + encodeURIComponent(q.get("text")!)); return; }
    setReady(true);
  }, []);

  // keep the address bar shareable
  useEffect(() => {
    if (!ready) return;
    const q = new URLSearchParams();
    if (date !== today) q.set("date", date);
    if (place.id !== DEFAULT_PLACE.id && place.id !== "here") q.set("place", place.id);
    if (tab === "library" && textId) q.set("text", textId);
    const s = q.toString();
    const path = href(`/panchang${TAB_SLUG[tab] ? `/${TAB_SLUG[tab]}` : ""}`);
    window.history.replaceState(null, "", path + (s ? `?${s}` : ""));
  }, [ready, tab, date, place, textId, today, href]);

  const choosePlace = useCallback((p: Place) => {
    setPlace(p);
    try { localStorage.setItem("panchang.place", JSON.stringify(p)); } catch {}
    const t = todayIso(p.tz);
    setToday((old) => { setDate((d) => (d === old ? t : d)); return t; });
  }, []);
  const setScript = useCallback((s: Script) => {
    setScriptState(s);
    try { localStorage.setItem("panchang.script", s); } catch {}
  }, []);

  const locate = () => {
    if (!navigator.geolocation) { setGeoMsg(tr("Your browser does not share a location. Please pick a city.")); return; }
    setGeoMsg(tr("Finding your location…"));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Zurich";
        choosePlace({ id: "here", name: `${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`, lat: pos.coords.latitude, lon: pos.coords.longitude, tz, elevation: Math.max(0, pos.coords.altitude ?? 0) });
        setGeoMsg("");
      },
      () => setGeoMsg(tr("We could not read your location. Please pick a city.")),
      { timeout: 10000, maximumAge: 600000 },
    );
  };

  const translit = useTranslit(script !== "latin" || tab === "library");
  const font = useScriptFont(script);
  const ctx = useMemo<PanchangCtx>(() => ({
    place, date, today, script, translit, locale,
    nm: makeNm(script, translit),
    clock: makeClock(place.tz, date),
    ...makeDates(locale),
    goto: (d, t) => { setDate(d); if (t) setTab(t); },
    setScript,
  }), [place, date, today, script, translit, locale, setScript]);

  const day = useMemo(() => computeDay(date, place), [date, place]);
  const tabLabel: Record<Tab, string> = {
    today: tr("Day"), muhurta: tr("Muhurta"), month: tr("Month"), festivals: tr("Festivals & vrats"), sky: tr("Planets & eclipses"), kundali: tr("Kundali"), library: tr("Stotras & prayers"),
  };
  const control = { background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", borderRadius: 12, minHeight: 44 } as const;

  return (
    <Ctx.Provider value={ctx}>
      <div id="panchang" style={{ fontFamily: font }}>
        {/* ── controls: where, when, which script ── */}
        <div className="rounded-2xl p-4 grid gap-3 md:grid-cols-[1.2fr_1.4fr_1fr]" style={{ background: "var(--surface-2)", border: "1px solid var(--border-2)" }}>
          <div>
            <label htmlFor="p-place" className="block text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>{tr("Place")}</label>
            <div className="flex gap-2">
              <select id="p-place" className="w-full px-3 text-sm" style={control} value={place.id}
                onChange={(e) => { const p = PLACES.find((x) => x.id === e.target.value); if (p) choosePlace(p); }}>
                {place.id === "here" && <option value="here">{tr("My location")} ({place.name})</option>}
                <optgroup label={tr("Switzerland")}>{PLACES.filter((p) => p.group === "ch").map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</optgroup>
                <optgroup label={tr("India")}>{PLACES.filter((p) => p.group === "in").map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</optgroup>
              </select>
              <button type="button" onClick={locate} className="px-3 shrink-0" style={control} aria-label={tr("Use my location")} title={tr("Use my location")}><LocateFixed size={18} /></button>
            </div>
          </div>
          <div>
            <label htmlFor="p-date" className="block text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>{tr("Date")}</label>
            <div className="flex gap-2">
              <button type="button" onClick={() => setDate(addDays(date, -1))} className="px-3 shrink-0" style={control} aria-label={tr("Previous day")}><ChevronLeft size={18} /></button>
              <input id="p-date" type="date" className="w-full px-3 text-sm" style={control} value={date} min="1900-01-01" max="2100-12-31"
                onChange={(e) => { if (isIso(e.target.value)) setDate(e.target.value); }} />
              <button type="button" onClick={() => setDate(addDays(date, 1))} className="px-3 shrink-0" style={control} aria-label={tr("Next day")}><ChevronRight size={18} /></button>
              <button type="button" onClick={() => setDate(today)} disabled={date === today} className="px-3 shrink-0 text-sm font-semibold"
                style={{ ...control, opacity: date === today ? 0.5 : 1, color: "var(--in)" }}>{tr("Today")}</button>
            </div>
          </div>
          <div>
            <label htmlFor="p-script" className="block text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>{tr("Script for Sanskrit names and texts")}</label>
            <select id="p-script" className="w-full px-3 text-sm" style={control} value={script} onChange={(e) => setScript(e.target.value as Script)}>
              {SCRIPTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </div>
          {geoMsg && <p className="text-xs md:col-span-3" role="status" style={{ color: "var(--text-2)" }}>{geoMsg}</p>}
        </div>

        {/* ── tabs ── */}
        <div role="tablist" aria-label={tr("Panchang sections")} className="flex gap-1 overflow-x-auto mt-4 py-2"
          style={{ position: "sticky", top: 64, zIndex: 20, background: "var(--base)", scrollbarWidth: "none" }}>
          {TABS.map((t) => (
            <button key={t} role="tab" type="button" aria-selected={tab === t} onClick={() => setTab(t)}
              className="px-4 text-sm font-semibold whitespace-nowrap rounded-full"
              style={{ minHeight: 40, background: tab === t ? "var(--in)" : "var(--surface)", color: tab === t ? "#fff" : "var(--text-2)", border: `1px solid ${tab === t ? "var(--in)" : "var(--border-2)"}` }}>
              {tabLabel[t]}
            </button>
          ))}
        </div>

        <div className="mt-4" role="tabpanel">
          {tab !== "library" && tab !== "kundali" && !day && <Card><p className="text-sm" style={{ color: "var(--text-2)" }}>{tr("The Sun does not rise or set at this place on this date, so a sunrise-based panchang cannot be calculated.")}</p></Card>}
          {tab === "today" && day && <TodayView day={day} />}
          {tab === "muhurta" && day && <MuhurtaView day={day} />}
          {tab === "month" && <MonthView />}
          {tab === "festivals" && <FestivalsView />}
          {tab === "sky" && day && <><SkyView at={day.sunrise} /><div className="mt-4"><TransitsCard /></div></>}
          {tab === "kundali" && <KundaliView />}
          {tab === "library" && <StotraLibrary textId={textId} onOpen={setTextId} />}
        </div>
      </div>
    </Ctx.Provider>
  );
}

// ── Day ───────────────────────────────────────────────────────────────────────
function useNow(active: boolean) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (!active) { setNow(null); return; }
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(id);
  }, [active]);
  return now;
}

function TodayView({ day }: { day: DayPanchang }) {
  const { tr } = useTr();
  const p = useP();
  const { nm, clock } = p;
  const isToday = day.date === p.today;
  const now = useNow(isToday);
  const t0 = day.tithi[0];
  const monthName = (i: number, adhika: boolean): string => (adhika ? `${nm(ADHIKA)} ${nm(MASA[i])}` : nm(MASA[i]));
  const until = (e: Element) => tr("until {time}", { time: clock(e.end) });
  const span = (s: Span) => `${clock(s.start)} – ${clock(s.end)}`;
  const mins = Math.round(day.dayLength / 60000);

  const limb = (label: string, items: Element[], name: (i: number) => Name) => (
    <div className="py-2" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="text-xs font-bold mb-1" style={{ color: "var(--text-3)" }}>{label}</div>
      {items.map((e, i) => (
        <div key={`${e.index}-${e.start}`} className="flex items-baseline justify-between gap-3 text-sm" style={{ opacity: i === 0 ? 1 : 0.8 }}>
          <span className={i === 0 ? "font-semibold" : ""} style={{ color: "var(--text)" }}>{nm(name(e.index))}</span>
          <span style={{ color: "var(--text-2)" }}>{until(e)}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-4">
      {/* headline: the almanac panel with the sky dial */}
      <section className="rounded-3xl p-5 sm:p-8 grid gap-6 md:grid-cols-[1fr_auto] items-center" style={{ background: SKY_BG, color: "#F4EEDC", border: "1px solid rgba(233,196,106,0.35)", boxShadow: "0 20px 50px -24px rgba(20,18,43,0.7)" }}>
        <div>
          <p className="text-sm" style={{ color: "#CFC8E8" }} suppressHydrationWarning>{p.longDate(day.date)} · {p.place.id === "here" ? tr("My location") : p.place.name}</p>
          <p className="text-xs font-bold uppercase mt-4" style={{ letterSpacing: "0.14em", color: "#E9C46A" }}>{nm(PAKSHA[day.paksha])}</p>
          <h2 className="text-4xl sm:text-5xl font-bold mt-1" style={{ color: "#FFF8E7", fontFamily: p.script === "latin" ? "'Playfair Display', serif" : undefined, lineHeight: 1.15 }}>{nm(tithiName(t0.index))}</h2>
          <p className="text-sm mt-2" style={{ color: "#CFC8E8" }}>{tr("Tithi at sunrise, running until {time}.", { time: clock(t0.end) })}</p>
          <div className="flex flex-wrap gap-2 mt-5">
            {[monthName(day.month.amanta, day.month.adhika), nm(NAKSHATRA[day.nakshatra[0].index]), nm(YOGA[day.yoga[0].index]), nm(VARA[day.weekday])].map((x, i) => (
              <span key={i} className="px-3 py-1 rounded-full text-sm" style={{ border: "1px solid rgba(233,196,106,0.45)", color: "#F4EEDC", background: "rgba(233,196,106,0.08)" }}>{x}</span>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-6 text-sm" style={{ maxWidth: 360 }}>
            <span style={{ color: "#CFC8E8" }}>{tr("Sunrise")} <strong style={{ color: "#FFF8E7" }}>{clock(day.sunrise)}</strong></span>
            <span style={{ color: "#CFC8E8" }}>{tr("Sunset")} <strong style={{ color: "#FFF8E7" }}>{clock(day.sunset)}</strong></span>
            <span style={{ color: "#CFC8E8" }}>{tr("Rahu Kalam")} <strong style={{ color: "#FF9C8F" }}>{span(day.rahu)}</strong></span>
            <span style={{ color: "#CFC8E8" }}>{tr("Abhijit Muhurta")} <strong style={{ color: "#8FE3B5" }}>{span(day.abhijit)}</strong></span>
          </div>
        </div>
        <DayDial day={day} now={now} />
      </section>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card title={tr("The five limbs (pancha anga)")}>
          {limb(tr("Tithi (lunar day)"), day.tithi, tithiName)}
          {limb(tr("Nakshatra (Moon's star)"), day.nakshatra, (i) => NAKSHATRA[i])}
          {limb(tr("Yoga"), day.yoga, (i) => YOGA[i])}
          {limb(tr("Karana (half tithi)"), day.karana, (i) => KARANA[i])}
          <Row label={tr("Vara (weekday)")} value={nm(VARA[day.weekday])} />
        </Card>

        <Card title={tr("Sun and Moon")}>
          <Row label={tr("Sunrise")} value={clock(day.sunrise)} />
          <Row label={tr("Sunset")} value={clock(day.sunset)} />
          <Row label={tr("Moonrise")} value={clock(day.moonrise)} />
          <Row label={tr("Moonset")} value={clock(day.moonset)} />
          <Row label={tr("Day length")} value={tr("{h} h {m} min", { h: Math.floor(mins / 60), m: mins % 60 })} />
          <Row label={tr("Sun sign (rashi)")} value={nm(RASHI[day.sunRashi])} />
          <Row label={tr("Moon sign (rashi)")} value={nm(RASHI[day.moonRashi])} sub={tr("until {time}", { time: clock(day.moonRashiEnds) })} />
        </Card>

        <Card title={tr("Hindu calendar")}>
          <Row label={tr("Month (Amanta)")} value={monthName(day.month.amanta, day.month.adhika)} />
          <Row label={tr("Month (Purnimanta)")} value={monthName(day.month.purnimanta, day.month.adhika)} />
          <Row label={tr("Paksha (fortnight)")} value={nm(PAKSHA[day.paksha])} />
          <Row label={tr("Shaka Samvat")} value={day.shaka} sub={nm(SAMVATSARA[day.samvatsara])} />
          <Row label={tr("Vikram Samvat")} value={day.vikram} sub={tr("Gujarati year: {n}", { n: day.gujaratiVikram })} />
          <Row label={tr("Ritu (season)")} value={nm(RITU[day.ritu])} />
          <Row label={tr("Ayana (Sun's course)")} value={nm(AYANA[day.ayana])} />
        </Card>

        <Card title={tr("Times to avoid")} accent={BAD}>
          <Row label={tr("Rahu Kalam")} value={span(day.rahu)} />
          <Row label={tr("Yamaganda")} value={span(day.yamaganda)} />
          <Row label={tr("Gulika Kalam")} value={span(day.gulika)} />
          <p className="text-xs mt-3" style={{ color: "var(--text-3)" }}>{tr("Each is one eighth of the daylight; which eighth depends on the weekday.")}</p>
        </Card>

        <Card title={tr("Good times")} accent={GOOD}>
          <Row label={tr("Brahma Muhurta")} value={span(day.brahma)} sub={tr("before sunrise")} />
          <Row label={tr("Abhijit Muhurta")} value={span(day.abhijit)} sub={tr("around midday")} />
          <p className="text-xs mt-3" style={{ color: "var(--text-3)" }}>{tr("For the eight Choghadiya periods and the planetary hours, open the Muhurta tab.")}</p>
        </Card>

        <Card title={tr("Puja times")}>
          <Row label={tr("Madhyahna (midday)")} value={clock(day.madhyahna)} />
          <Row label={tr("Pradosh (after sunset)")} value={span(day.pradosh)} />
          <Row label={tr("Nishita (midnight)")} value={span(day.nishita)} />
          <Row label={tr("Ayanamsa (Lahiri)")} value={`${Math.floor(day.ayanamsa)}° ${Math.floor((day.ayanamsa % 1) * 60)}′`} />
        </Card>
      </div>
    </div>
  );
}

const SKY_BG = "radial-gradient(1px 1px at 12% 18%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 28% 72%, #fff 50%, transparent 51%), radial-gradient(1.5px 1.5px at 44% 30%, #F6E7B8 50%, transparent 51%), radial-gradient(1px 1px at 61% 84%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 73% 12%, #fff 50%, transparent 51%), radial-gradient(1.5px 1.5px at 88% 58%, #F6E7B8 50%, transparent 51%), radial-gradient(1px 1px at 94% 26%, #fff 50%, transparent 51%), radial-gradient(120% 140% at 85% 0%, #3A2A6B 0%, #1B1740 45%, #0F0D24 100%)";

/**
 * The sky dial: one turn is the selected date, noon at the top and midnight at the bottom, so the Sun
 * climbs on the left and sets on the right. Rings from outside in: daylight and night, the sixteen
 * Choghadiya periods, then the times to avoid (red) and the good times (green). The Moon sits in the centre.
 */
function DayDial({ day, now }: { day: DayPanchang; now: number | null }) {
  const { tr } = useTr();
  const { place } = useP();
  const { y, m, d } = parseIso(day.date);
  const start = localToUtc(y, m, d, 0, place.tz);
  const next = parseIso(addDays(day.date, 1));
  const len = localToUtc(next.y, next.m, next.d, 0, place.tz) - start;
  const C = 130;
  const ang = (ms: number) => (((ms - start) / len) - 0.5) * 360;
  const pt = (r: number, deg: number) => { const a = (deg * Math.PI) / 180; return `${(C + r * Math.sin(a)).toFixed(2)} ${(C - r * Math.cos(a)).toFixed(2)}`; };
  const arc = (r: number, s: Span, pad = 0) => {
    const a1 = ang(s.start) + pad, a2 = ang(s.end) - pad;
    return `M ${pt(r, a1)} A ${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${pt(r, a2)}`;
  };
  const ring = (s: Span, r: number, w: number, color: string, key: string, pad = 0) => <path key={key} d={arc(r, s, pad)} stroke={color} strokeWidth={w} fill="none" strokeLinecap="butt" />;
  const qc = (t: number) => (CHOGHADIYA_QUALITY[t] > 0 ? "#5CC08B" : CHOGHADIYA_QUALITY[t] < 0 ? "#E0574F" : "#8C89A8");
  const live = now != null && now >= start && now <= start + len;
  const legend = (color: string, label: string) => (
    <span className="inline-flex items-center gap-1.5"><span aria-hidden style={{ width: 10, height: 10, borderRadius: 99, background: color, display: "inline-block" }} />{label}</span>
  );
  return (
    <figure className="mx-auto" style={{ width: "min(100%, 300px)" }}>
      <svg viewBox="0 0 260 260" role="img" aria-label={tr("Sky dial for the day: noon at the top, midnight at the bottom, with daylight, Choghadiya, times to avoid and good times")}>
        <circle cx={C} cy={C} r={112} fill="rgba(15,13,36,0.55)" stroke="rgba(233,196,106,0.35)" />
        {Array.from({ length: 24 }, (_, h) => h).filter((h) => h % 6 !== 0).map((h) => { const a = (h / 24 - 0.5) * 360; return <line key={h} x1={pt(118, a).split(" ")[0]} y1={pt(118, a).split(" ")[1]} x2={pt(h % 6 === 0 ? 126 : 122, a).split(" ")[0]} y2={pt(h % 6 === 0 ? 126 : 122, a).split(" ")[1]} stroke="#E9C46A" strokeOpacity={h % 6 === 0 ? 0.9 : 0.4} strokeWidth={1} />; })}
        {ring({ start: day.sunset, end: day.nextSunrise }, 103, 12, "#2C2A5E", "night")}
        {ring({ start: day.sunrise, end: day.sunset }, 103, 12, "#E9C46A", "day")}
        {[...day.choghadiyaDay, ...day.choghadiyaNight].map((c) => ring(c, 87, 8, qc(c.type), `c${c.start}`, 1))}
        {ring(day.rahu, 74, 6, "#E0574F", "rahu")}{ring(day.yamaganda, 74, 6, "#E0574F", "yama")}{ring(day.gulika, 74, 6, "#E0574F", "gulika")}
        {ring(day.abhijit, 74, 6, "#5CC08B", "abhijit")}{ring(day.brahma, 74, 6, "#5CC08B", "brahma")}
        <g transform={`translate(${C - 36} ${C - 36})`}><MoonIcon phase={day.tithi[0].index * 12 + 6} size={72} /></g>
        {live && (
          <g>
            <line x1={pt(46, ang(now!)).split(" ")[0]} y1={pt(46, ang(now!)).split(" ")[1]} x2={pt(110, ang(now!)).split(" ")[0]} y2={pt(110, ang(now!)).split(" ")[1]} stroke="#fff" strokeWidth={1.5} />
            <circle cx={pt(103, ang(now!)).split(" ")[0]} cy={pt(103, ang(now!)).split(" ")[1]} r={5} fill="#fff" stroke="#14122B" strokeWidth={1.5} />
          </g>
        )}
        <text x={C} y={10} textAnchor="middle" fontSize="9" fill="#E9C46A">12</text>
        <text x={C} y={258} textAnchor="middle" fontSize="9" fill="#E9C46A">00</text>
        <text x={3} y={C + 3} fontSize="9" fill="#E9C46A">06</text>
        <text x={257} y={C + 3} textAnchor="end" fontSize="9" fill="#E9C46A">18</text>
      </svg>
      <figcaption className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs mt-2" style={{ color: "#CFC8E8" }}>
        {legend("#E9C46A", tr("Daylight"))}{legend("#5CC08B", tr("Good"))}{legend("#E0574F", tr("Avoid"))}{legend("#8C89A8", tr("Neutral"))}{live && legend("#fff", tr("Now"))}
        <span className="basis-full text-center">{tr("{n}% of the Moon is lit", { n: Math.round(day.moonIllum * 100) })}</span>
      </figcaption>
    </figure>
  );
}

// ── Muhurta ───────────────────────────────────────────────────────────────────
function MuhurtaView({ day }: { day: DayPanchang }) {
  const { tr } = useTr();
  const p = useP();
  const { nm, clock } = p;
  const now = useNow(true);
  const live = (s: Span) => now != null && now >= s.start && now < s.end;
  const quality = (q: number) => (q > 0 ? tr("Good") : q < 0 ? tr("Avoid") : tr("Neutral"));
  const color = (q: number) => (q > 0 ? GOOD : q < 0 ? BAD : "var(--text-3)");

  const chog = (title: string, rows: DayPanchang["choghadiyaDay"]) => (
    <Card title={title}>
      <ul>
        {rows.map((r) => {
          const q = CHOGHADIYA_QUALITY[r.type];
          return (
            <li key={r.start} className="flex items-center justify-between gap-3 py-2 px-2 rounded-lg text-sm"
              style={{ borderTop: "1px solid var(--border)", background: live(r) ? "var(--in-bg)" : undefined, outline: live(r) ? "1px solid var(--in)" : undefined }}>
              <span className="flex items-center gap-2">
                <span aria-hidden style={{ width: 8, height: 8, borderRadius: 99, background: color(q) }} />
                <span className="font-semibold" style={{ color: "var(--text)" }}>{nm(CHOGHADIYA[r.type])}</span>
                <span className="text-xs" style={{ color: color(q) }}>{quality(q)}</span>
                {live(r) && <span className="text-xs font-bold" style={{ color: "var(--in)" }}>{tr("Now")}</span>}
              </span>
              <span style={{ color: "var(--text-2)" }}>{clock(r.start)} – {clock(r.end)}</span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
  const hora = (title: string, rows: DayPanchang["horaDay"]) => (
    <Card title={title}>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
        {rows.map((r) => (
          <li key={r.start} className="flex items-center justify-between gap-3 py-2 px-2 rounded-lg text-sm"
            style={{ borderTop: "1px solid var(--border)", background: live(r) ? "var(--in-bg)" : undefined, outline: live(r) ? "1px solid var(--in)" : undefined }}>
            <span className="font-semibold" style={{ color: "var(--text)" }}>{nm(GRAHA[r.lord])}</span>
            <span style={{ color: "var(--text-2)" }}>{clock(r.start)} – {clock(r.end)}</span>
          </li>
        ))}
      </ul>
    </Card>
  );

  return (
    <div className="space-y-4">
      <p className="text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }} suppressHydrationWarning>
        {tr("Choghadiya divides the daylight and the night into eight parts each. Amrit, Shubh and Labh are good for starting something, Chal is neutral, and Udveg, Kaal and Rog are avoided. Times are for {place} on {date}.", { place: p.place.id === "here" ? tr("My location") : p.place.name, date: p.longDate(day.date) })}
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {chog(tr("Day Choghadiya (sunrise to sunset)"), day.choghadiyaDay)}
        {chog(tr("Night Choghadiya (sunset to sunrise)"), day.choghadiyaNight)}
      </div>
      <p className="text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
        {tr("Hora is the planetary hour: daylight and night are each divided into twelve parts, and each part is ruled by a planet, starting with the ruler of the weekday.")}
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {hora(tr("Day Hora"), day.horaDay)}
        {hora(tr("Night Hora"), day.horaNight)}
      </div>
      <MuhurtaExtras day={day} />
    </div>
  );
}
