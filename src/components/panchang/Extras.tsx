"use client";

import { useEffect, useMemo, useState } from "react";
import { useTr } from "@/lib/i18n/client";
import {
  CHANDRA_GOOD, TARA_BAD, TARA_GOOD, birthChart, chandraOf, lagnaTable, panchaka, parseIso, taraOf, transitsForYear, localToUtc,
  type DayPanchang, type Place,
} from "@/lib/panchang/engine";
import { GRAHA, KARANA, LAGNA, NAKSHATRA, PLACES, RASHI, TARA, YOGA, tithiName, PAKSHA } from "@/lib/panchang/names";
import { BAD, Card, GOOD, Row, intlLocale, useP } from "./shared";

const control = { background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", borderRadius: 12, minHeight: 44 } as const;

// ── Muhurta: lagna, Bhadra, Panchaka, personal strength ──────────────────────
export function MuhurtaExtras({ day }: { day: DayPanchang }) {
  const { tr } = useTr();
  const p = useP();
  const { nm, clock } = p;
  const lagna = useMemo(() => lagnaTable(day), [day]);
  const pk = useMemo(() => panchaka(day), [day]);
  const bhadra = day.karana.filter((k) => k.index === 6);
  const [star, setStar] = useState(-1);
  const [sign, setSign] = useState(-1);
  useEffect(() => {
    try { const s = Number(localStorage.getItem("panchang.star") ?? -1), r = Number(localStorage.getItem("panchang.sign") ?? -1); if (s >= 0 && s < 27) setStar(s); if (r >= 0 && r < 12) setSign(r); } catch {}
  }, []);
  const save = (k: string, v: number, set: (n: number) => void) => { set(v); try { localStorage.setItem(k, String(v)); } catch {} };
  const tara = star >= 0 ? taraOf(star, day.nakshatra[0].index) : 0;
  const chandra = sign >= 0 ? chandraOf(sign, day.moonRashi) : 0;
  const verdict = (good: boolean, bad: boolean) => <span className="font-bold" style={{ color: good ? GOOD : bad ? BAD : "var(--text-2)" }}>{good ? tr("Good") : bad ? tr("Avoid") : tr("Neutral")}</span>;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card title={tr("Lagna (rising sign) through the day")}>
        <p className="text-sm mb-2" style={{ color: "var(--text-2)" }}>{tr("The sign rising on the eastern horizon. At sunrise it is always the Sun's own sign.")}</p>
        <ul>
          {lagna.map((l) => (
            <li key={l.start} className="flex justify-between gap-3 py-2 text-sm" style={{ borderTop: "1px solid var(--border)" }}>
              <span className="font-semibold" style={{ color: "var(--text)" }}>{nm(RASHI[l.index])}</span>
              <span style={{ color: "var(--text-2)" }}>{clock(l.start)} – {clock(l.end)}</span>
            </li>
          ))}
        </ul>
      </Card>

      <div className="space-y-4">
        <Card title={tr("Bhadra and Panchaka")} accent={BAD}>
          <Row label={tr("Bhadra (Vishti karana)")} value={bhadra.length ? bhadra.map((b) => `${clock(b.start)} – ${clock(b.end)}`).join(", ") : tr("None today")} />
          <Row label={tr("Panchaka")} value={pk ? `${clock(pk.start)} – ${clock(pk.end)}` : tr("None today")} />
          <p className="text-xs mt-3" style={{ color: "var(--text-3)" }}>{tr("Bhadra is the Vishti half-tithi. Panchaka is the time the Moon spends in Kumbha and Meena, about five days each month. Both are traditionally avoided for new beginnings.")}</p>
        </Card>

        <Card title={tr("Your Tarabalam and Chandrabalam")} accent={GOOD}>
          <p className="text-sm mb-3" style={{ color: "var(--text-2)" }}>{tr("Choose your birth star and Moon sign to see how the day's Moon sits for you. Your choice stays on this device.")}</p>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="x-star" className="block text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>{tr("Birth star (janma nakshatra)")}</label>
              <select id="x-star" className="w-full px-2 text-sm" style={control} value={star} onChange={(e) => save("panchang.star", Number(e.target.value), setStar)}>
                <option value={-1}>{tr("Choose")}</option>
                {NAKSHATRA.map((n, i) => <option key={i} value={i}>{nm(n)}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="x-sign" className="block text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>{tr("Moon sign (janma rashi)")}</label>
              <select id="x-sign" className="w-full px-2 text-sm" style={control} value={sign} onChange={(e) => save("panchang.sign", Number(e.target.value), setSign)}>
                <option value={-1}>{tr("Choose")}</option>
                {RASHI.map((n, i) => <option key={i} value={i}>{nm(n)}</option>)}
              </select>
            </div>
          </div>
          {tara > 0 && <Row label={tr("Tarabalam")} value={<>{nm(TARA[tara - 1])} · {verdict(TARA_GOOD.includes(tara), TARA_BAD.includes(tara))}</>} sub={tr("until {time}", { time: clock(day.nakshatra[0].end) })} />}
          {chandra > 0 && <Row label={tr("Chandrabalam")} value={<>{tr("Moon in house {n} from your sign", { n: chandra })} · {verdict(CHANDRA_GOOD.includes(chandra), !CHANDRA_GOOD.includes(chandra))}</>} sub={tr("until {time}", { time: clock(day.moonRashiEnds) })} />}
        </Card>
      </div>
    </div>
  );
}

// ── Planets: sign changes and retrograde periods in the year ─────────────────
export function TransitsCard() {
  const { tr } = useTr();
  const p = useP();
  const { nm } = p;
  const year = parseIso(p.date).y;
  const [rows, setRows] = useState<ReturnType<typeof transitsForYear> | null>(null);
  useEffect(() => { setRows(null); const id = setTimeout(() => setRows(transitsForYear(year, p.place.tz)), 30); return () => clearTimeout(id); }, [year, p.place.tz]);
  const dt = useMemo(() => new Intl.DateTimeFormat(intlLocale(p.locale), { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: p.place.tz }), [p.locale, p.place.tz]);
  return (
    <Card title={tr("Sign changes and retrograde periods in {year}", { year })}>
      <p className="text-sm mb-3" style={{ color: "var(--text-2)" }}>{tr("When each planet enters a new sidereal sign, and when it turns retrograde or direct. The Sun's sign changes are listed under Sankranti in the festivals tab.")}</p>
      {!rows && <p className="text-sm" role="status" style={{ color: "var(--text-2)" }}>{tr("Calculating…")}</p>}
      <ul className="grid md:grid-cols-2 gap-x-8">
        {(rows ?? []).map((t, i) => (
          <li key={i} className="flex items-baseline justify-between gap-3 py-2 text-sm" style={{ borderTop: "1px solid var(--border)" }}>
            <span>
              <span className="font-semibold" style={{ color: "var(--text)" }}>{nm(GRAHA[t.graha])}</span>{" "}
              <span style={{ color: t.kind === "retro" ? BAD : "var(--text-2)" }}>
                {t.kind === "ingress" ? tr("enters {sign}", { sign: nm(RASHI[t.rashi]) }) : t.kind === "retro" ? tr("turns retrograde in {sign}", { sign: nm(RASHI[t.rashi]) }) : tr("turns direct in {sign}", { sign: nm(RASHI[t.rashi]) })}
              </span>
            </span>
            <span className="whitespace-nowrap" style={{ color: "var(--text-2)" }} suppressHydrationWarning>{dt.format(t.at)}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

// ── Kundali (birth chart) ─────────────────────────────────────────────────────
// South Indian layout: the signs keep fixed squares, clockwise from Meena in the top-left corner.
const SOUTH: (number | null)[] = [11, 0, 1, 2, 10, null, null, 3, 9, null, null, 4, 8, 7, 6, 5];

export function KundaliView() {
  const { tr } = useTr();
  const p = useP();
  const { nm } = p;
  const [date, setDate] = useState("");
  const [time, setTime] = useState("12:00");
  const [placeId, setPlaceId] = useState(p.place.id === "here" ? "other" : p.place.id);
  const [lat, setLat] = useState(String(p.place.lat.toFixed(4)));
  const [lon, setLon] = useState(String(p.place.lon.toFixed(4)));
  const [off, setOff] = useState("5.5");
  const [shown, setShown] = useState<{ ms: number; place: Place } | null>(null);
  const [err, setErr] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}/.test(time)) { setErr(tr("Please enter the date and time of birth.")); return; }
    const { y, m, d } = parseIso(date);
    const [hh, mm] = time.split(":").map(Number);
    if (y < 1800 || y > 2100) { setErr(tr("Please enter a year between 1800 and 2100.")); return; }
    const preset = PLACES.find((x) => x.id === placeId);
    if (preset) {
      setShown({ ms: localToUtc(y, m, d, 0, preset.tz) + (hh * 60 + mm) * 60000, place: preset });
    } else {
      const la = Number(lat), lo = Number(lon), o = Number(off);
      if (![la, lo, o].every(Number.isFinite) || Math.abs(la) > 66 || Math.abs(lo) > 180 || Math.abs(o) > 14) { setErr(tr("Please check the latitude, longitude and time difference to UTC.")); return; }
      setShown({ ms: Date.UTC(y, m - 1, d, hh, mm) - o * 3600000, place: { id: "birth", name: `${la}°, ${lo}°`, lat: la, lon: lo, tz: "UTC" } });
    }
    setErr("");
  };

  const chart = useMemo(() => (shown ? birthChart(shown.ms, shown.place) : null), [shown]);
  const dms = (x: number) => `${Math.floor(x)}° ${String(Math.floor((x % 1) * 60)).padStart(2, "0")}′`;
  const ym = useMemo(() => new Intl.DateTimeFormat(intlLocale(p.locale), { day: "numeric", month: "short", year: "numeric", timeZone: shown?.place.tz ?? "UTC" }), [p.locale, shown]);
  const now = Date.now();

  return (
    <div className="space-y-4">
      <Card title={tr("Kundali (birth chart)")}>
        <p className="text-sm mb-4" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>{tr("Enter a date, time and place of birth to see the rising sign, the positions of the nine grahas and the Vimshottari dasha periods. The chart is calculated on your device; nothing you enter leaves it unless you ask for a written reading.")}</p>
        <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 items-end">
          <div><label htmlFor="k-date" className="block text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>{tr("Date of birth")}</label>
            <input id="k-date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 text-sm" style={control} /></div>
          <div><label htmlFor="k-time" className="block text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>{tr("Time of birth (local)")}</label>
            <input id="k-time" type="time" required value={time} onChange={(e) => setTime(e.target.value)} className="w-full px-3 text-sm" style={control} /></div>
          <div><label htmlFor="k-place" className="block text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>{tr("Place of birth")}</label>
            <select id="k-place" value={placeId} onChange={(e) => setPlaceId(e.target.value)} className="w-full px-3 text-sm" style={control}>
              <optgroup label={tr("India")}>{PLACES.filter((x) => x.group === "in").map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</optgroup>
              <optgroup label={tr("Switzerland")}>{PLACES.filter((x) => x.group === "ch").map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</optgroup>
              <option value="other">{tr("Another place (enter coordinates)")}</option>
            </select></div>
          <button type="submit" className="px-5 text-sm font-bold" style={{ ...control, background: "var(--in)", color: "#fff", border: "none" }}>{tr("Show chart")}</button>
          {placeId === "other" && (
            <>
              <div><label htmlFor="k-lat" className="block text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>{tr("Latitude (north is positive)")}</label>
                <input id="k-lat" inputMode="decimal" value={lat} onChange={(e) => setLat(e.target.value)} className="w-full px-3 text-sm" style={control} /></div>
              <div><label htmlFor="k-lon" className="block text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>{tr("Longitude (east is positive)")}</label>
                <input id="k-lon" inputMode="decimal" value={lon} onChange={(e) => setLon(e.target.value)} className="w-full px-3 text-sm" style={control} /></div>
              <div><label htmlFor="k-off" className="block text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>{tr("Hours ahead of UTC (India is 5.5)")}</label>
                <input id="k-off" inputMode="decimal" value={off} onChange={(e) => setOff(e.target.value)} className="w-full px-3 text-sm" style={control} /></div>
            </>
          )}
        </form>
        {err && <p className="text-sm mt-3" role="alert" style={{ color: BAD }}>{err}</p>}
      </Card>

      {chart && (
        <>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,420px)_1fr]">
            <section className="rounded-3xl p-4" style={{ background: "#14122B", border: "1px solid rgba(233,196,106,0.35)" }} aria-label={tr("Rashi chart, South Indian style")}>
              <div className="grid grid-cols-4" style={{ gap: 1, background: "rgba(233,196,106,0.5)", border: "1px solid rgba(233,196,106,0.5)" }}>
                {SOUTH.map((r, i) => r == null ? (
                  i === 5 ? <div key={i} className="col-span-2 row-span-2 flex flex-col items-center justify-center text-center p-2" style={{ background: "#14122B", color: "#E9C46A" }}>
                    <span aria-hidden style={{ fontSize: 26 }}>ॐ</span>
                    <span className="text-xs mt-1" style={{ color: "#CFC8E8" }}>{tr("Rashi chart")}</span>
                  </div> : null
                ) : (
                  <div key={i} className="p-1.5" style={{ background: chart.lagnaRashi === r ? "#2A2458" : "#1B1740", minHeight: 84 }}>
                    <span className="block text-xs" style={{ color: "#E9C46A" }}>{nm(RASHI[r])}</span>
                    {chart.lagnaRashi === r && <span className="block text-xs font-bold" style={{ color: "#8FE3B5" }}>{nm(LAGNA)}</span>}
                    {chart.grahas.filter((g) => g.rashi === r).map((g) => <span key={g.id} className="block text-xs font-semibold" style={{ color: "#FFF8E7" }}>{nm(GRAHA[g.id])}{g.retro && g.id > 1 && g.id < 7 ? " ℞" : ""}</span>)}
                  </div>
                ))}
              </div>
              <p className="text-xs mt-2 text-center" style={{ color: "#CFC8E8" }}>{tr("South Indian layout: each sign keeps its square; ℞ marks a retrograde planet.")}</p>
            </section>

            <Card title={tr("At the moment of birth")}>
              <Row label={tr("Lagna (rising sign)")} value={nm(RASHI[chart.lagnaRashi])} sub={dms(chart.lagna % 30)} />
              <Row label={tr("Moon sign (rashi)")} value={nm(RASHI[chart.moonRashi])} />
              <Row label={tr("Birth star (janma nakshatra)")} value={`${nm(NAKSHATRA[chart.nakshatra])} · ${chart.pada}`} />
              <Row label={tr("Tithi (lunar day)")} value={`${nm(PAKSHA[chart.tithi < 15 ? 0 : 1])} ${nm(tithiName(chart.tithi))}`} />
              <Row label={tr("Yoga")} value={nm(YOGA[chart.yoga])} />
              <Row label={tr("Karana (half tithi)")} value={nm(KARANA[chart.karana])} />
            </Card>
          </div>

          <Card title={tr("Positions of the nine grahas")}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr style={{ color: "var(--text-3)" }}><th className="text-left p-2">{tr("Graha")}</th><th className="text-left p-2">{tr("Rashi (sign)")}</th><th className="text-left p-2">{tr("Position in sign")}</th><th className="text-left p-2">{tr("Nakshatra and pada")}</th></tr></thead>
                <tbody>
                  {chart.grahas.map((g) => (
                    <tr key={g.id} style={{ borderTop: "1px solid var(--border)" }}>
                      <td className="p-2 font-semibold" style={{ color: "var(--text)" }}>{nm(GRAHA[g.id])}{g.retro && g.id > 1 && g.id < 7 ? " ℞" : ""}</td>
                      <td className="p-2" style={{ color: "var(--text)" }}>{nm(RASHI[g.rashi])}</td>
                      <td className="p-2" style={{ color: "var(--text-2)" }}>{dms(g.deg)}</td>
                      <td className="p-2" style={{ color: "var(--text-2)" }}>{nm(NAKSHATRA[g.nakshatra])} · {g.pada}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title={tr("Vimshottari dasha (120-year cycle)")}>
            <p className="text-sm mb-3" style={{ color: "var(--text-2)" }}>{tr("Major periods counted from the Moon's position in its birth star, with a year of 365.25 days.")}</p>
            <ul className="grid md:grid-cols-2 gap-x-8">
              {chart.dashas.map((d) => {
                const live = now >= d.start && now < d.end;
                return (
                  <li key={d.start} className="flex items-baseline justify-between gap-3 py-2 px-2 rounded-lg text-sm" style={{ borderTop: "1px solid var(--border)", background: live ? "var(--in-bg)" : undefined }}>
                    <span className="font-semibold" style={{ color: "var(--text)" }}>{nm(GRAHA[d.lord])}{live && <span className="ml-2 text-xs font-bold" style={{ color: "var(--in)" }}>{tr("Now")}</span>}</span>
                    <span style={{ color: "var(--text-2)" }} suppressHydrationWarning>{ym.format(Math.max(d.start, chart.at))} – {ym.format(d.end)}</span>
                  </li>
                );
              })}
            </ul>
          </Card>
          <Reading ms={shown!.ms} lat={shown!.place.lat} lon={shown!.place.lon} />
          <p className="text-xs" style={{ color: "var(--text-3)" }}>{tr("A birth time that is a few minutes off can change the rising sign, and with it the reading.")}</p>
        </>
      )}
    </div>
  );
}

// Written reading: sent to the server only after the visitor asks for it.
function Reading({ ms, lat, lon }: { ms: number; lat: number; lon: number }) {
  const { tr } = useTr();
  const p = useP();
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => { setState("idle"); setText(""); setMsg(""); }, [ms, lat, lon]);

  const ask = async () => {
    setState("loading"); setMsg(""); setText("");
    try {
      const r = await fetch("/api/panchang/reading", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ms, lat, lon, locale: p.locale }) });
      if (r.ok && r.body && !(r.headers.get("content-type") ?? "").includes("json")) {
        // The reading arrives as it is written.
        const reader = r.body.getReader(), dec = new TextDecoder();
        let all = "";
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          all += dec.decode(value, { stream: true });
          setText(all);
        }
        if (all.trim()) { setState("done"); return; }
        throw new Error("empty");
      }
      const d = await r.json().catch(() => ({} as { error?: string }));
      setMsg(d.error === "not_configured" ? tr("Readings are not switched on yet. Please try again later.")
        : d.error === "rate_limited" ? tr("Too many readings were requested. Please try again in an hour.")
        : tr("The reading could not be written. Please try again."));
      setState("error");
    } catch { setMsg(tr("The reading could not be written. Please try again.")); setState("error"); }
  };

  const sections = text.replace(/\*\*|__|`/g, "").replace(/^#{1,6}\s+/gm, "## ").split(/^##\s+/m).map((x) => x.trim()).filter(Boolean).map((x) => { const i = x.indexOf("\n"); return i < 0 ? { title: "", body: x } : { title: x.slice(0, i).trim(), body: x.slice(i + 1).trim() }; });

  const showing = state === "done" || (state === "loading" && sections.length > 0);

  return (
    <Card title={tr("Reading from your chart")}>
      {!showing && (
        <>
          <p className="text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7, maxWidth: "72ch" }}>{tr("Get a short written reading of this chart: temperament, strengths, things to be mindful of and the current dasha period. It is written by an AI model from the calculated positions.")}</p>
          <p className="text-sm mt-2" style={{ color: "var(--text-2)", lineHeight: 1.7, maxWidth: "72ch" }}>{tr("If you continue, the moment and the coordinates of birth are sent to NVIDIA, which hosts the AI model, to write the reading. No name is sent and Indiaspora does not store them.")}</p>
          <button type="button" onClick={ask} disabled={state === "loading"} className="btn-primary mt-4 px-6 text-sm font-bold" style={{ minHeight: 44, borderRadius: 12, opacity: state === "loading" ? 0.7 : 1 }}>
            {state === "loading" ? tr("Writing your reading…") : tr("Write my reading")}
          </button>
          <p className="text-sm mt-3" role="status" aria-live="polite" style={{ color: BAD, minHeight: 20 }}>{msg}</p>
        </>
      )}
      {showing && (
        <div style={{ maxWidth: "72ch" }} aria-busy={state === "loading"}>
          {sections.map((s2, i) => (
            <section key={i} className="mb-4 rounded-xl" style={{ background: "var(--in-bg)", borderInlineStart: "3px solid var(--in)", padding: "16px 20px" }}>
              {s2.title && <h4 className="text-base font-bold mb-2" style={{ color: "var(--text)", lineHeight: 1.4 }}>{s2.title}</h4>}
              {s2.body.split(/\n\s*\n/).map((para, j) => (
                <p key={j} className={j ? "text-base mt-3" : "text-base"} style={{ color: "var(--text-2)", lineHeight: 1.75 }}>{para.replace(/\s*\n\s*/g, " ")}</p>
              ))}
            </section>
          ))}
          {state === "loading" && <p className="text-sm mb-4" role="status" style={{ color: "var(--text-3)" }}>{tr("Writing your reading…")}</p>}
          <p className="text-xs" style={{ color: "var(--text-3)", lineHeight: 1.6 }}>{tr("Written by an AI model from the calculated chart, following traditional Jyotish associations. It is for reflection, not a fact or advice. For decisions about health, money, law or marriage, speak to a qualified person.")}</p>
        </div>
      )}
    </Card>
  );
}
