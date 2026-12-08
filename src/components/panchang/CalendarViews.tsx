"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTr } from "@/lib/i18n/client";
import { computeLite, eclipses, festivalsForYear, grahas, isoDate, parseIso, weekdayOf, type FestivalHit, type Place } from "@/lib/panchang/engine";
import { EKADASHI, FESTIVAL, GRAHA, INDIA_REFERENCE, MASA, NAKSHATRA, PAKSHA, RASHI, SOLAR_MONTH, tithiName, type Name } from "@/lib/panchang/names";
import { Card, MoonIcon, intlLocale, useP } from "./shared";

// ── festival data (computed once per year and place, off the first paint) ────
const cache = new Map<string, FestivalHit[]>();
const keyOf = (year: number, p: Place) => `${year}|${p.lat.toFixed(3)}|${p.lon.toFixed(3)}|${p.tz}`;
function useFestivals(year: number, place: Place, enabled = true): FestivalHit[] | null {
  const k = keyOf(year, place);
  const [, bump] = useState(0);
  useEffect(() => {
    if (!enabled || cache.has(k)) return;
    const id = setTimeout(() => { cache.set(k, festivalsForYear(year, place)); bump((n) => n + 1); }, 30);
    return () => clearTimeout(id);
  }, [k, enabled, year, place]);
  return enabled ? cache.get(k) ?? null : null;
}

function hitName(h: FestivalHit): Name {
  const join = (a: Name, b: Name): Name => [`${a[0]} ${b[0]}`, `${a[1]} ${b[1]}`];
  if (h.id === "ekadashi" && h.month != null) return join(EKADASHI[h.month][h.paksha ?? 0], FESTIVAL.ekadashi);
  if ((h.id === "purnima" || h.id === "amavasya") && h.month != null) return join(MASA[h.month], FESTIVAL[h.id]);
  if (h.id === "sankranti" && h.rashi != null) return join(RASHI[h.rashi], FESTIVAL.sankranti);
  if (h.id === "pradosh" && h.paksha != null) return FESTIVAL.pradosh;
  return FESTIVAL[h.id];
}

// ── Month ─────────────────────────────────────────────────────────────────────
export function MonthView() {
  const { tr } = useTr();
  const p = useP();
  const { nm } = p;
  const sel = parseIso(p.date);
  const [ym, setYm] = useState({ y: sel.y, m: sel.m });
  useEffect(() => { setYm({ y: sel.y, m: sel.m }); }, [sel.y, sel.m]);
  const move = (n: number) => setYm(({ y, m }) => { const t = new Date(Date.UTC(y, m - 1 + n, 1)); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1 }; });

  const days = useMemo(() => {
    const n = new Date(Date.UTC(ym.y, ym.m, 0)).getUTCDate();
    return Array.from({ length: n }, (_, i) => { const iso = isoDate(ym.y, ym.m, i + 1); return { iso, d: i + 1, lite: computeLite(iso, p.place) }; });
  }, [ym, p.place]);
  const hits = useFestivals(ym.y, p.place);
  const byDate = useMemo(() => {
    const m = new Map<string, FestivalHit[]>();
    for (const h of hits ?? []) if (h.kind !== "vrat" || h.id === "ekadashi" || h.id === "purnima" || h.id === "amavasya") { const a = m.get(h.date) ?? []; a.push(h); m.set(h.date, a); }
    return m;
  }, [hits]);

  const fmt = useMemo(() => new Intl.DateTimeFormat(intlLocale(p.locale), { month: "long", year: "numeric", timeZone: "UTC" }), [p.locale]);
  const wd = useMemo(() => { const f = new Intl.DateTimeFormat(intlLocale(p.locale), { weekday: "short", timeZone: "UTC" }); return Array.from({ length: 7 }, (_, i) => f.format(Date.UTC(2024, 0, 1 + i))); }, [p.locale]); // 1 Jan 2024 is a Monday
  const lead = (weekdayOf(days[0].iso) + 6) % 7;
  const btn = { background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", borderRadius: 12, minHeight: 44, minWidth: 44 } as const;

  const cellBody = (x: (typeof days)[number]) => {
    const l = x.lite;
    const fs = byDate.get(x.iso) ?? [];
    return (
      <>
        {l && (
          <span className="block text-xs mt-1" style={{ color: l.tithi < 15 ? "var(--text-2)" : "var(--text-3)" }}>
            {nm(tithiName(l.tithi))}
          </span>
        )}
        {l && <span className="block text-xs" style={{ color: "var(--text-3)" }}>{nm(NAKSHATRA[l.nakshatra])}</span>}
        {fs.map((h) => (
          <span key={h.id + h.date} className="block text-xs mt-1 font-semibold" style={{ color: h.kind === "festival" ? "var(--sw)" : "var(--in)" }}>{nm(hitName(h))}</span>
        ))}
      </>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-4">
        <button type="button" onClick={() => move(-1)} style={btn} aria-label={tr("Previous month")}><ChevronLeft size={18} className="mx-auto" /></button>
        <h2 className="text-xl font-bold text-center" style={{ color: "var(--text)" }} suppressHydrationWarning>{fmt.format(Date.UTC(ym.y, ym.m - 1, 1))}</h2>
        <button type="button" onClick={() => move(1)} style={btn} aria-label={tr("Next month")}><ChevronRight size={18} className="mx-auto" /></button>
      </div>
      <p className="text-sm mb-4" style={{ color: "var(--text-2)" }}>{tr("Each day shows the tithi and nakshatra at sunrise in {place}. Tap a day for its full panchang.", { place: p.place.id === "here" ? tr("My location") : p.place.name })}</p>

      {/* wide screens: calendar grid */}
      <div className="hidden md:grid grid-cols-7 gap-1.5">
        {wd.map((w) => <div key={w} className="text-xs font-bold text-center py-1" style={{ color: "var(--text-3)" }}>{w}</div>)}
        {Array.from({ length: lead }, (_, i) => <div key={`e${i}`} />)}
        {days.map((x) => (
          <button key={x.iso} type="button" onClick={() => p.goto(x.iso, "today")} className="text-left rounded-xl p-2"
            style={{ minHeight: 112, background: x.iso === p.date ? "var(--in-bg)" : "var(--surface)", border: `1px solid ${x.iso === p.today ? "var(--in)" : "var(--border-2)"}`, outline: x.iso === p.date ? "2px solid var(--in)" : undefined }}>
            <span className="flex items-center justify-between">
              <span className="text-base font-bold" style={{ color: "var(--text)" }}>{x.d}</span>
              {x.lite && <MoonIcon phase={x.lite.phase} size={18} />}
            </span>
            {cellBody(x)}
          </button>
        ))}
      </div>

      {/* phones: one row per day */}
      <ul className="md:hidden space-y-1.5">
        {days.map((x) => (
          <li key={x.iso}>
            <button type="button" onClick={() => p.goto(x.iso, "today")} className="w-full text-left rounded-xl p-3 flex items-start gap-3"
              style={{ background: x.iso === p.date ? "var(--in-bg)" : "var(--surface)", border: `1px solid ${x.iso === p.today ? "var(--in)" : "var(--border-2)"}` }}>
              <span className="text-center shrink-0" style={{ width: 44 }}>
                <span className="block text-lg font-bold" style={{ color: "var(--text)" }}>{x.d}</span>
                <span className="block text-xs" style={{ color: "var(--text-3)" }}>{wd[(weekdayOf(x.iso) + 6) % 7]}</span>
              </span>
              <span className="flex-1">{cellBody(x)}</span>
              {x.lite && <MoonIcon phase={x.lite.phase} size={22} />}
            </button>
          </li>
        ))}
      </ul>
      {!hits && <p className="text-xs mt-3" role="status" style={{ color: "var(--text-3)" }}>{tr("Calculating festivals…")}</p>}
    </div>
  );
}

// ── Festivals and vrats ──────────────────────────────────────────────────────
type Filter = "festival" | "ekadashi" | "moon" | "vrat" | "sankranti";

export function FestivalsView() {
  const { tr } = useTr();
  const p = useP();
  const { nm } = p;
  const [year, setYear] = useState(parseIso(p.date).y);
  const [filter, setFilter] = useState<Filter>("festival");
  const [compare, setCompare] = useState(true);
  const hits = useFestivals(year, p.place);
  const isIndia = p.place.tz === "Asia/Kolkata";
  const india = useFestivals(year, INDIA_REFERENCE, compare && !isIndia && !!hits);

  const match = (h: FestivalHit) =>
    filter === "festival" ? h.kind === "festival"
      : filter === "ekadashi" ? h.id === "ekadashi"
      : filter === "moon" ? h.id === "purnima" || h.id === "amavasya"
      : filter === "sankranti" ? h.kind === "sankranti"
      : h.kind === "vrat" && !["ekadashi", "purnima", "amavasya"].includes(h.id);
  const list = (hits ?? []).filter(match);
  const next = list.find((h) => h.date >= p.today)?.date;

  const indiaDate = (h: FestivalHit): string | null => {
    if (!india) return null;
    const c = india.find((x) => x.id === h.id && x.rashi === h.rashi && Math.abs(Date.parse(x.date) - Date.parse(h.date)) <= 3 * 86400000);
    return c && c.date !== h.date ? c.date : null;
  };
  const months = useMemo(() => { const f = new Intl.DateTimeFormat(intlLocale(p.locale), { month: "long", timeZone: "UTC" }); return Array.from({ length: 12 }, (_, i) => f.format(Date.UTC(2024, i, 1))); }, [p.locale]);

  const chips: [Filter, string][] = [
    ["festival", tr("Festivals")], ["ekadashi", tr("Ekadashi")], ["moon", tr("Purnima and Amavasya")], ["vrat", tr("Other vrats")], ["sankranti", tr("Sankranti")],
  ];
  const btn = { background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", borderRadius: 12, minHeight: 44, minWidth: 44 } as const;
  const place = p.place.id === "here" ? tr("My location") : p.place.name;

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-4">
        <button type="button" onClick={() => setYear(year - 1)} style={btn} aria-label={tr("Previous year")}><ChevronLeft size={18} className="mx-auto" /></button>
        <h2 className="text-xl font-bold" style={{ color: "var(--text)" }}>{year}</h2>
        <button type="button" onClick={() => setYear(year + 1)} style={btn} aria-label={tr("Next year")}><ChevronRight size={18} className="mx-auto" /></button>
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        {chips.map(([id, label]) => (
          <button key={id} type="button" onClick={() => setFilter(id)} aria-pressed={filter === id} className="px-4 text-sm font-semibold rounded-full"
            style={{ minHeight: 40, background: filter === id ? "var(--in)" : "var(--surface)", color: filter === id ? "#fff" : "var(--text-2)", border: `1px solid ${filter === id ? "var(--in)" : "var(--border-2)"}` }}>{label}</button>
        ))}
      </div>
      <p className="text-sm mb-2" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
        {tr("Dates are calculated for {place}. A festival is kept on the day its tithi is running at the prescribed time (sunrise, midday, dusk or midnight), so a date in Switzerland can fall a day earlier than in India.", { place })}
      </p>
      {!isIndia && (
        <label className="flex items-center gap-2 text-sm mb-4" style={{ color: "var(--text)" }}>
          <input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} style={{ width: 18, height: 18 }} />
          {tr("Show the date in India (New Delhi) when it is different")}
        </label>
      )}
      {!hits && <p className="text-sm" role="status" style={{ color: "var(--text-2)" }}>{tr("Calculating festivals…")}</p>}

      <div className="grid gap-4 md:grid-cols-2">
        {months.map((mName, mi) => {
          const rows = list.filter((h) => parseIso(h.date).m === mi + 1);
          if (!rows.length) return null;
          return (
            <Card key={mName} title={mName}>
              <ul>
                {rows.map((h, i) => {
                  const ind = indiaDate(h);
                  return (
                    <li key={h.id + h.date + i} style={{ borderTop: "1px solid var(--border)" }}>
                      <button type="button" onClick={() => p.goto(h.date, "today")} className="w-full text-left flex items-baseline justify-between gap-3 py-2">
                        <span>
                          <span className={h.major ? "font-bold" : "font-semibold"} style={{ color: "var(--text)" }}>{nm(hitName(h))}</span>
                          {h.date === next && <span className="ml-2 text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "var(--in)", color: "#fff" }}>{tr("Next")}</span>}
                          {h.id === "pradosh" && h.paksha != null && <span className="block text-xs" style={{ color: "var(--text-3)" }}>{nm(PAKSHA[h.paksha])}</span>}
                          {h.kind === "sankranti" && h.at != null && <span className="block text-xs" style={{ color: "var(--text-3)" }}>{tr("The Sun enters the sign at {time}.", { time: p.clock(h.at, h.date) })}</span>}
                          {h.kind === "sankranti" && h.rashi != null && <span className="block text-xs" style={{ color: "var(--text-3)" }}>{tr("Solar month: Tamil {ta}, Malayalam {ml}, Bengali {bn}", { ta: SOLAR_MONTH.tamil[h.rashi], ml: SOLAR_MONTH.malayalam[h.rashi], bn: SOLAR_MONTH.bengali[h.rashi] })}</span>}
                          {ind && <span className="block text-xs" style={{ color: "var(--sw)" }} suppressHydrationWarning>{tr("India: {date}", { date: p.shortDate(ind) })}</span>}
                        </span>
                        <span className="text-sm whitespace-nowrap" style={{ color: "var(--text-2)" }} suppressHydrationWarning>{p.shortDate(h.date)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Card>
          );
        })}
      </div>
      {hits && !list.length && <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr("Nothing in this list for {year}.", { year })}</p>}
    </div>
  );
}

// ── Planets and eclipses ─────────────────────────────────────────────────────
export function SkyView({ at }: { at: number }) {
  const { tr } = useTr();
  const p = useP();
  const { nm } = p;
  const rows = useMemo(() => grahas(at), [at]);
  const ecl = useMemo(() => eclipses(at, p.place, 6).slice(0, 8), [at, p.place]);
  const dms = (x: number) => `${Math.floor(x)}° ${String(Math.floor((x % 1) * 60)).padStart(2, "0")}′`;
  const western = [tr("Sun"), tr("Moon"), tr("Mars"), tr("Mercury"), tr("Jupiter"), tr("Venus"), tr("Saturn"), tr("North lunar node"), tr("South lunar node")];
  const kind = (k: string) => (k === "total" ? tr("Total") : k === "annular" ? tr("Annular") : tr("Partial"));
  const dt = useMemo(() => new Intl.DateTimeFormat(intlLocale(p.locale), { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: p.place.tz }), [p.locale, p.place.tz]);
  const place = p.place.id === "here" ? tr("My location") : p.place.name;

  return (
    <div className="space-y-4">
      <Card title={tr("Positions of the nine grahas")}>
        <p className="text-sm mb-3" style={{ color: "var(--text-2)" }}>{tr("Sidereal positions (Lahiri ayanamsa) at sunrise on the selected date, at {time}.", { time: p.clock(at) })}</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ color: "var(--text-3)" }}>
                <th className="text-left p-2">{tr("Graha")}</th><th className="text-left p-2">{tr("Rashi (sign)")}</th><th className="text-left p-2">{tr("Position in sign")}</th><th className="text-left p-2">{tr("Nakshatra and pada")}</th><th className="text-left p-2">{tr("Motion")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((g) => (
                <tr key={g.id} style={{ borderTop: "1px solid var(--border)" }}>
                  <td className="p-2"><span className="font-semibold" style={{ color: "var(--text)" }}>{nm(GRAHA[g.id])}</span><span className="block text-xs" style={{ color: "var(--text-3)" }}>{western[g.id]}</span></td>
                  <td className="p-2" style={{ color: "var(--text)" }}>{nm(RASHI[g.rashi])}</td>
                  <td className="p-2" style={{ color: "var(--text-2)" }}>{dms(g.deg)}</td>
                  <td className="p-2" style={{ color: "var(--text-2)" }}>{nm(NAKSHATRA[g.nakshatra])} · {g.pada}</td>
                  <td className="p-2" style={{ color: g.retro && g.id < 7 ? "var(--sw)" : "var(--text-2)" }}>{g.retro ? tr("Retrograde") : tr("Direct")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs mt-3" style={{ color: "var(--text-3)" }}>{tr("Rahu and Ketu are the mean lunar nodes and always move backwards.")}</p>
      </Card>

      <Card title={tr("Next eclipses")}>
        <p className="text-sm mb-3" style={{ color: "var(--text-2)" }}>{tr("Solar eclipses and umbral lunar eclipses after the selected date, with visibility from {place}. Times are local.", { place })}</p>
        <ul>
          {ecl.map((e) => (
            <li key={e.peak} className="flex items-baseline justify-between gap-3 py-2 text-sm" style={{ borderTop: "1px solid var(--border)" }}>
              <span>
                <span className="font-semibold" style={{ color: "var(--text)" }}>{e.type === "solar" ? tr("Solar eclipse") : tr("Lunar eclipse")} · {kind(e.kind)}</span>
                <span className="block text-xs" style={{ color: e.visible ? "var(--em)" : "var(--text-3)" }}>
                  {e.visible
                    ? e.type === "solar" && e.obscuration != null ? tr("Visible here: {n}% of the Sun is covered at maximum.", { n: Math.round(e.obscuration * 100) }) : tr("Visible here: the Moon is above the horizon at maximum.")
                    : tr("Not visible from here.")}
                </span>
              </span>
              <span className="text-right" style={{ color: "var(--text-2)" }} suppressHydrationWarning>{dt.format(e.peak)}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
