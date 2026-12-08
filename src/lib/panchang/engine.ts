// Panchang engine — pure TypeScript, runs on the server (API route, SSR) and in the browser.
//
// Astronomy: astronomy-engine (MIT, Don Cross) — positions good to about one arcminute.
// Method: "drik" (observational) panchang with the Chitrapaksha (Lahiri) ayanamsa:
//   tithi   = (Moon − Sun apparent longitude) / 12°
//   nakshatra = sidereal Moon / 13°20′,  yoga = (sidereal Sun + Moon) / 13°20′,  karana = half tithi
//   the day runs from local sunrise to the next sunrise (upper limb, standard refraction).
// Sidereal longitude is measured on the J2000 ecliptic minus the Lahiri ayanamsa at J2000
// (23.857092°), which equals "longitude of date − ayanamsa of date" to well under an arcsecond.
import * as A from "astronomy-engine";

export type Place = { id: string; name: string; lat: number; lon: number; tz: string; elevation?: number };
export type Span = { start: number; end: number };
export type Element = { index: number; start: number; end: number };

const AYANAMSA_J2000 = 23.857092;
const DAY = 86400000;
const norm = (d: number) => ((d % 360) + 360) % 360;
const ROT_EQJ_ECL = A.Rotation_EQJ_ECL();

const t2d = (ms: number) => new Date(ms);

/** Apparent geocentric longitude on the J2000 ecliptic (degrees). */
function eclLonJ2000(body: A.Body, ms: number): number {
  const v = A.GeoVector(body, t2d(ms), true);
  const e = A.RotateVector(ROT_EQJ_ECL, v);
  return norm((Math.atan2(e.y, e.x) * 180) / Math.PI);
}

export function siderealLon(body: A.Body, ms: number): number {
  return norm(eclLonJ2000(body, ms) - AYANAMSA_J2000);
}

/** Moon − Sun elongation, 0..360 (tithi angle). */
export function moonPhase(ms: number): number {
  return A.MoonPhase(t2d(ms));
}

/** Lahiri ayanamsa of date (mean), for display. */
export function ayanamsa(ms: number): number {
  const T = (ms - Date.UTC(2000, 0, 1, 12)) / (DAY * 36525);
  return AYANAMSA_J2000 + (5028.796195 * T + 1.1054348 * T * T) / 3600;
}

// ── time zones ────────────────────────────────────────────────────────────────
const fmtCache = new Map<string, Intl.DateTimeFormat>();
function partsFmt(tz: string) {
  let f = fmtCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    fmtCache.set(tz, f);
  }
  return f;
}
export function localParts(ms: number, tz: string) {
  const o: Record<string, number> = {};
  for (const p of partsFmt(tz).formatToParts(t2d(ms))) if (p.type !== "literal") o[p.type] = Number(p.value);
  return { y: o.year, m: o.month, d: o.day, h: o.hour, min: o.minute, s: o.second };
}
/** UTC offset (minutes) of the zone at an instant. */
export function tzOffset(ms: number, tz: string): number {
  const p = localParts(ms, tz);
  return Math.round((Date.UTC(p.y, p.m - 1, p.d, p.h, p.min, p.s) - Math.floor(ms / 1000) * 1000) / 60000);
}
/** Instant of local wall-clock time in the zone. */
export function localToUtc(y: number, m: number, d: number, h: number, tz: string): number {
  const guess = Date.UTC(y, m - 1, d, h);
  let ms = guess - tzOffset(guess, tz) * 60000;
  ms = guess - tzOffset(ms, tz) * 60000;
  return ms;
}
export const isoDate = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
export function parseIso(s: string): { y: number; m: number; d: number } {
  const [y, m, d] = s.split("-").map(Number);
  return { y, m, d };
}
export function todayIso(tz: string, now = Date.now()): string {
  const p = localParts(now, tz);
  return isoDate(p.y, p.m, p.d);
}
export function addDays(iso: string, n: number): string {
  const { y, m, d } = parseIso(iso);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return isoDate(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
}
export function weekdayOf(iso: string): number {
  const { y, m, d } = parseIso(iso);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

// ── rise / set ────────────────────────────────────────────────────────────────
function riseSet(body: A.Body, place: Place, dir: 1 | -1, fromMs: number, limitDays = 1.2): number | null {
  const obs = new A.Observer(place.lat, place.lon, place.elevation ?? 0);
  const r = A.SearchRiseSet(body, obs, dir, t2d(fromMs), limitDays);
  return r ? r.date.getTime() : null;
}

// ── generic "angle reaches next multiple" search ─────────────────────────────
function crossing(fn: (ms: number) => number, target: number, fromMs: number, stepMs: number, maxMs: number): number {
  // fn is an increasing angle (mod 360). Find first t ≥ fromMs where fn(t) passes `target`.
  const diff = (ms: number) => { const x = norm(fn(ms) - target); return x > 180 ? x - 360 : x; };
  let a = fromMs, da = diff(a);
  for (let b = a + stepMs; b <= fromMs + maxMs; b += stepMs) {
    const db = diff(b);
    if (da < 0 && db >= 0 && db - da < 180) {
      let lo = a, hi = b;
      for (let i = 0; i < 40 && hi - lo > 500; i++) { const mid = (lo + hi) / 2; if (diff(mid) < 0) lo = mid; else hi = mid; }
      return (lo + hi) / 2;
    }
    a = b; da = db;
  }
  return fromMs + maxMs;
}

type AngleFn = (ms: number) => number;
const fnTithi: AngleFn = moonPhase;
const fnMoon: AngleFn = (ms) => siderealLon(A.Body.Moon, ms);
const fnSun: AngleFn = (ms) => siderealLon(A.Body.Sun, ms);
const fnYoga: AngleFn = (ms) => norm(fnMoon(ms) + fnSun(ms));

/** All segments of an element (size° per unit) that touch [from, to]. */
function segments(fn: AngleFn, size: number, count: number, from: number, to: number, stepMs: number): Element[] {
  const out: Element[] = [];
  let t = from;
  let idx = Math.floor(fn(t) / size) % count;
  // start of the current segment (look back)
  const startAngle = idx * size;
  let start = from;
  {
    // search backwards for when it entered this segment
    const back = stepMs * 40;
    const s = crossing(fn, startAngle, from - back, stepMs, back);
    start = s >= from ? from : s;
  }
  for (let guard = 0; guard < 12; guard++) {
    const endAngle = norm((idx + 1) * size);
    const end = crossing(fn, endAngle, t, stepMs, stepMs * 60);
    out.push({ index: idx, start, end });
    if (end >= to) break;
    start = end; t = end + 1000; idx = (idx + 1) % count;
  }
  return out;
}

export const tithiAt = (ms: number) => Math.floor(moonPhase(ms) / 12);            // 0..29
export const nakshatraAt = (ms: number) => Math.floor(fnMoon(ms) / (360 / 27));  // 0..26
export const rashiOf = (lon: number) => Math.floor(lon / 30);                    // 0..11

/** Karana name index 0..10 from half-tithi number 0..59. 0-6 movable, 7 Shakuni, 8 Chatushpada, 9 Naga, 10 Kimstughna. */
export function karanaName(k: number): number {
  if (k === 0) return 10;
  if (k >= 57) return k - 50;
  return (k - 1) % 7;
}

// ── lunar month ───────────────────────────────────────────────────────────────
export type LunarMonth = { amanta: number; purnimanta: number; adhika: boolean; newMoon: number; nextNewMoon: number };

const lmCache = new Map<number, LunarMonth>();
export function lunarMonth(ms: number): LunarMonth {
  const prev = A.SearchMoonPhase(0, t2d(ms - 30 * DAY), 35);
  let nm = prev!.date.getTime();
  // step forward until nm ≤ ms < next
  let next = A.SearchMoonPhase(0, t2d(nm + DAY), 35)!.date.getTime();
  while (next <= ms) { nm = next; next = A.SearchMoonPhase(0, t2d(nm + DAY), 35)!.date.getTime(); }
  const key = Math.round(nm / 60000);
  const hit = lmCache.get(key);
  if (hit) return withPurnimanta(hit, ms);
  const r0 = rashiOf(fnSun(nm)), r1 = rashiOf(fnSun(next));
  const lm: LunarMonth = { amanta: (r0 + 1) % 12, purnimanta: 0, adhika: r0 === r1, newMoon: nm, nextNewMoon: next };
  lmCache.set(key, lm);
  return withPurnimanta(lm, ms);
}
function withPurnimanta(lm: LunarMonth, ms: number): LunarMonth {
  const krishna = moonPhase(ms) >= 180;
  return { ...lm, purnimanta: krishna && !lm.adhika ? (lm.amanta + 1) % 12 : lm.amanta };
}

// ── the day ───────────────────────────────────────────────────────────────────
export type DayPanchang = {
  date: string; weekday: number; place: Place;
  sunrise: number; sunset: number; nextSunrise: number; prevSunset: number;
  moonrise: number | null; moonset: number | null;
  tithi: Element[]; nakshatra: Element[]; yoga: Element[]; karana: Element[];
  paksha: 0 | 1; month: LunarMonth;
  sunRashi: number; moonRashi: number; sunNakshatra: number; moonRashiEnds: number;
  shaka: number; vikram: number; gujaratiVikram: number; samvatsara: number;
  ritu: number; ayana: 0 | 1; ayanamsa: number; dayLength: number; moonIllum: number;
  rahu: Span; yamaganda: Span; gulika: Span; abhijit: Span; brahma: Span;
  madhyahna: number; pradosh: Span; nishita: Span;
  choghadiyaDay: { type: number; start: number; end: number }[];
  choghadiyaNight: { type: number; start: number; end: number }[];
  horaDay: { lord: number; start: number; end: number }[];
  horaNight: { lord: number; start: number; end: number }[];
};

const RAHU = [8, 2, 7, 5, 6, 4, 3], YAMA = [5, 4, 3, 2, 1, 7, 6], GULIKA = [7, 6, 5, 4, 3, 2, 1];
// Choghadiya types: 0 Udveg 1 Chal 2 Labh 3 Amrit 4 Kaal 5 Shubh 6 Rog
const CHOG_DAY_CYCLE = [0, 1, 2, 3, 4, 5, 6], CHOG_DAY_START = [0, 3, 6, 2, 5, 1, 4];
const CHOG_NIGHT_CYCLE = [5, 3, 1, 6, 4, 2, 0], CHOG_NIGHT_START = [5, 1, 4, 0, 3, 6, 2];
// Hora lords: weekday numbering 0 Sun 1 Mon 2 Tue 3 Wed 4 Thu 5 Fri 6 Sat; Chaldean order
const HORA_ORDER = [0, 5, 3, 1, 6, 4, 2];

export type SunTimes = { sunrise: number; sunset: number; nextSunrise: number; prevSunset: number };
export function sunTimes(date: string, place: Place): SunTimes | null {
  const { y, m, d } = parseIso(date);
  const midnight = localToUtc(y, m, d, 0, place.tz);
  const sunrise = riseSet(A.Body.Sun, place, 1, midnight);
  if (sunrise == null) return null;
  const sunset = riseSet(A.Body.Sun, place, -1, sunrise);
  const nextSunrise = sunset != null ? riseSet(A.Body.Sun, place, 1, sunset) : null;
  const prevSunset = riseSet(A.Body.Sun, place, -1, sunrise - DAY, 1.2);
  if (sunset == null || nextSunrise == null || prevSunset == null) return null;
  return { sunrise, sunset, nextSunrise, prevSunset };
}

export function computeDay(date: string, place: Place): DayPanchang | null {
  const st = sunTimes(date, place);
  if (!st) return null;
  const { sunrise, sunset, nextSunrise, prevSunset } = st;
  const weekday = weekdayOf(date);
  const { y, m } = parseIso(date);
  const dayLen = sunset - sunrise, nightLen = nextSunrise - sunset, prevNight = sunrise - prevSunset;

  // Moonrise and moonset of the civil date (local midnight to midnight), as printed calendars give them
  const { d: dd } = parseIso(date);
  const midnight = localToUtc(y, m, dd, 0, place.tz);
  const moonrise = riseSet(A.Body.Moon, place, 1, midnight, 1);
  const moonset = riseSet(A.Body.Moon, place, -1, midnight, 1);

  const H = 3600000;
  const tithi = segments(fnTithi, 12, 30, sunrise, nextSunrise, H);
  const nakshatra = segments(fnMoon, 360 / 27, 27, sunrise, nextSunrise, H);
  const yoga = segments(fnYoga, 360 / 27, 27, sunrise, nextSunrise, H);
  const karana = segments(fnTithi, 6, 60, sunrise, nextSunrise, H / 2).map((k) => ({ ...k, index: karanaName(k.index) }));

  const month = lunarMonth(sunrise);
  const sunLon = fnSun(sunrise), moonLon = fnMoon(sunrise);
  const moonRashi = rashiOf(moonLon);
  const moonRashiEnds = crossing(fnMoon, norm((moonRashi + 1) * 30), sunrise, H, 70 * H);

  // Year reckoning: the Chaitradi year starts at Chaitra Shukla Pratipada.
  const beforeNewYear = m <= 4 && month.amanta >= 9;
  const shaka = y - 78 - (beforeNewYear ? 1 : 0);
  const vikram = shaka + 135;
  const gujaratiVikram = vikram - (month.amanta < 7 ? 1 : 0); // Kartikadi year starts at Kartika Shukla Pratipada
  const samvatsara = (((shaka + 11) % 60) + 60) % 60;

  const tropSun = A.SunPosition(t2d(sunrise)).elon;
  const ritu = Math.floor(norm(tropSun + 30) / 60); // 0 Vasanta … 5 Shishira (drik ritu)
  const ayana: 0 | 1 = tropSun >= 270 || tropSun < 90 ? 0 : 1; // 0 Uttarayana, 1 Dakshinayana

  const part = (i: number): Span => ({ start: sunrise + ((i - 1) * dayLen) / 8, end: sunrise + (i * dayLen) / 8 });
  const mid = sunrise + dayLen / 2;
  const nightMid = sunset + nightLen / 2;

  const chog = (start: number, len: number, cycle: number[], first: number) =>
    Array.from({ length: 8 }, (_, i) => ({ type: cycle[(cycle.indexOf(first) + i) % 7], start: start + (i * len) / 8, end: start + ((i + 1) * len) / 8 }));
  const hora = (start: number, len: number, offset: number) =>
    Array.from({ length: 12 }, (_, i) => ({ lord: HORA_ORDER[(HORA_ORDER.indexOf(weekday) + offset + i) % 7], start: start + (i * len) / 12, end: start + ((i + 1) * len) / 12 }));

  return {
    date, weekday, place, sunrise, sunset, nextSunrise, prevSunset, moonrise, moonset,
    tithi, nakshatra, yoga, karana,
    paksha: tithi[0].index < 15 ? 0 : 1, month,
    sunRashi: rashiOf(sunLon), moonRashi, sunNakshatra: Math.floor(sunLon / (360 / 27)), moonRashiEnds,
    shaka, vikram, gujaratiVikram, samvatsara, ritu, ayana, ayanamsa: ayanamsa(sunrise),
    dayLength: dayLen, moonIllum: A.Illumination(A.Body.Moon, t2d(sunrise)).phase_fraction,
    rahu: part(RAHU[weekday]), yamaganda: part(YAMA[weekday]), gulika: part(GULIKA[weekday]),
    abhijit: { start: mid - dayLen / 30, end: mid + dayLen / 30 },
    brahma: { start: sunrise - (2 * prevNight) / 15, end: sunrise - prevNight / 15 },
    madhyahna: mid,
    pradosh: { start: sunset, end: sunset + nightLen / 5 },
    nishita: { start: nightMid - nightLen / 30, end: nightMid + nightLen / 30 },
    choghadiyaDay: chog(sunrise, dayLen, CHOG_DAY_CYCLE, CHOG_DAY_START[weekday]),
    choghadiyaNight: chog(sunset, nightLen, CHOG_NIGHT_CYCLE, CHOG_NIGHT_START[weekday]),
    horaDay: hora(sunrise, dayLen, 0),
    horaNight: hora(sunset, nightLen, 12),
  };
}

// ── light-weight day summary (month grid) ────────────────────────────────────
export type DayLite = { date: string; sunrise: number; sunset: number; tithi: number; nakshatra: number; phase: number };
export function computeLite(date: string, place: Place): DayLite | null {
  const { y, m, d } = parseIso(date);
  const midnight = localToUtc(y, m, d, 0, place.tz);
  const sunrise = riseSet(A.Body.Sun, place, 1, midnight);
  if (sunrise == null) return null;
  const sunset = riseSet(A.Body.Sun, place, -1, sunrise) ?? sunrise + DAY / 2;
  const phase = moonPhase(sunrise);
  return { date, sunrise, sunset, tithi: Math.floor(phase / 12), nakshatra: nakshatraAt(sunrise), phase };
}

// ── planets ───────────────────────────────────────────────────────────────────
export type Graha = { id: number; lon: number; rashi: number; deg: number; nakshatra: number; pada: number; retro: boolean };
const BODIES = [A.Body.Sun, A.Body.Moon, A.Body.Mars, A.Body.Mercury, A.Body.Jupiter, A.Body.Venus, A.Body.Saturn];
/** Mean lunar ascending node (Rahu), tropical of date, degrees (Meeus ch. 47). */
function meanNode(ms: number): number {
  const T = (ms - Date.UTC(2000, 0, 1, 12)) / (DAY * 36525);
  return norm(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + (T * T * T) / 467441);
}
export function grahas(ms: number): Graha[] {
  const mk = (id: number, lon: number, retro: boolean): Graha => {
    const n = lon / (360 / 27);
    return { id, lon, rashi: rashiOf(lon), deg: lon % 30, nakshatra: Math.floor(n), pada: Math.floor((n % 1) * 4) + 1, retro };
  };
  const out = BODIES.map((b, i) => {
    const lon = siderealLon(b, ms);
    const later = siderealLon(b, ms + 3600000);
    const d = norm(later - lon);
    return mk(i, lon, i > 1 && d > 180);
  });
  const rahu = norm(meanNode(ms) - ayanamsa(ms));
  out.push(mk(7, rahu, true), mk(8, norm(rahu + 180), true));
  return out;
}

// ── eclipses ──────────────────────────────────────────────────────────────────
export type Eclipse = { type: "lunar" | "solar"; kind: string; peak: number; visible: boolean; obscuration?: number };
export function eclipses(fromMs: number, place: Place, count = 6): Eclipse[] {
  const obs = new A.Observer(place.lat, place.lon, place.elevation ?? 0);
  const out: Eclipse[] = [];
  let le = A.SearchLunarEclipse(t2d(fromMs));
  for (let i = 0; i < count; i++) {
    if (le.kind !== A.EclipseKind.Penumbral) {
      const hor = A.Horizon(le.peak.date, obs, ...raDec(A.Body.Moon, le.peak.date, obs), "normal");
      out.push({ type: "lunar", kind: le.kind, peak: le.peak.date.getTime(), visible: hor.altitude > 0, obscuration: le.obscuration });
    }
    le = A.NextLunarEclipse(le.peak);
  }
  let se = A.SearchGlobalSolarEclipse(t2d(fromMs));
  for (let i = 0; i < count; i++) {
    const local = A.SearchLocalSolarEclipse(se.peak.AddDays(-1), obs);
    const same = Math.abs(local.peak.time.date.getTime() - se.peak.date.getTime()) < DAY / 2;
    const visible = same && local.peak.altitude > 0 && local.obscuration > 0;
    out.push({ type: "solar", kind: se.kind, peak: (visible ? local.peak.time.date : se.peak.date).getTime(), visible, obscuration: visible ? local.obscuration : undefined });
    se = A.NextGlobalSolarEclipse(se.peak);
  }
  return out.sort((a, b) => a.peak - b.peak);
}
function raDec(body: A.Body, date: Date, obs: A.Observer): [number, number] {
  const eq = A.Equator(body, date, obs, true, true);
  return [eq.ra, eq.dec];
}

// ── festivals and vrats ──────────────────────────────────────────────────────
export type Kala = "udaya" | "madhyahna" | "aparahna" | "pradosh" | "nishita" | "moonrise" | "sunset" | "dawn";
/** bhadra: the first half of Purnima is Vishti karana (Bhadra), which Holika Dahan and Raksha Bandhan avoid. */
export type FestivalRule = { id: string; month: number; tithi: number; kala: Kala; major?: boolean; offset?: number; bhadra?: boolean };
export type FestivalHit = { id: string; date: string; major: boolean; kind: "festival" | "vrat" | "sankranti"; at?: number; month?: number; paksha?: number; rashi?: number };

// month = amanta month index (0 Chaitra … 11 Phalguna); tithi 1..30 (15 Purnima, 30 Amavasya, 16.. = Krishna)
export const FESTIVAL_RULES: FestivalRule[] = [
  { id: "ugadi", month: 0, tithi: 1, kala: "udaya", major: true },
  { id: "ram-navami", month: 0, tithi: 9, kala: "madhyahna", major: true },
  { id: "hanuman-jayanti", month: 0, tithi: 15, kala: "udaya" },
  { id: "akshaya-tritiya", month: 1, tithi: 3, kala: "udaya", major: true },
  { id: "buddha-purnima", month: 1, tithi: 15, kala: "udaya" },
  { id: "rath-yatra", month: 3, tithi: 2, kala: "udaya" },
  { id: "guru-purnima", month: 3, tithi: 15, kala: "udaya" },
  { id: "nag-panchami", month: 4, tithi: 5, kala: "udaya" },
  { id: "raksha-bandhan", month: 4, tithi: 15, kala: "aparahna", major: true, bhadra: true },
  { id: "janmashtami", month: 4, tithi: 23, kala: "nishita", major: true },
  { id: "ganesh-chaturthi", month: 5, tithi: 4, kala: "madhyahna", major: true },
  { id: "navratri", month: 6, tithi: 1, kala: "udaya", major: true },
  { id: "durga-ashtami", month: 6, tithi: 8, kala: "udaya" },
  { id: "maha-navami", month: 6, tithi: 9, kala: "madhyahna" },
  { id: "dussehra", month: 6, tithi: 10, kala: "aparahna", major: true },
  { id: "sharad-purnima", month: 6, tithi: 15, kala: "pradosh" },
  { id: "karva-chauth", month: 6, tithi: 19, kala: "moonrise" },
  { id: "dhanteras", month: 6, tithi: 28, kala: "pradosh" },
  { id: "naraka-chaturdashi", month: 6, tithi: 29, kala: "dawn", offset: 1 },
  { id: "diwali", month: 6, tithi: 30, kala: "pradosh", major: true },
  { id: "govardhan-puja", month: 7, tithi: 1, kala: "udaya" },
  { id: "bhai-dooj", month: 7, tithi: 2, kala: "aparahna" },
  { id: "chhath-puja", month: 7, tithi: 6, kala: "sunset" },
  { id: "kartik-purnima", month: 7, tithi: 15, kala: "udaya" },
  { id: "vasant-panchami", month: 10, tithi: 5, kala: "udaya" },
  { id: "maha-shivaratri", month: 10, tithi: 29, kala: "nishita", major: true },
  { id: "holika-dahan", month: 11, tithi: 15, kala: "pradosh", bhadra: true },
  { id: "holi", month: 11, tithi: 15, kala: "pradosh", major: true, offset: 1, bhadra: true },
];

type DayCtx = { date: string; sunrise: number; sunset: number; nextSunrise: number; moonrise: number | null };

function kalaWindow(k: Kala, c: DayCtx): Span {
  const day = c.sunset - c.sunrise, night = c.nextSunrise - c.sunset;
  switch (k) {
    case "udaya": return { start: c.sunrise, end: c.sunrise + 60000 };
    case "madhyahna": return { start: c.sunrise + (2 * day) / 5, end: c.sunrise + (3 * day) / 5 };
    case "aparahna": return { start: c.sunrise + (3 * day) / 5, end: c.sunrise + (4 * day) / 5 };
    case "pradosh": return { start: c.sunset, end: c.sunset + night / 5 };
    case "nishita": return { start: c.sunset + (7 * night) / 15, end: c.sunset + (8 * night) / 15 };
    case "sunset": return { start: c.sunset - 60000, end: c.sunset };
    case "dawn": return { start: c.nextSunrise - (2 * night) / 15, end: c.nextSunrise }; // before the *next* sunrise
    case "moonrise": { const t = c.moonrise ?? c.sunset + night / 4; return { start: t, end: t + 60000 }; }
  }
}

/** Day (index into ctx) on which the tithi interval best covers the kala window. */
function pickDay(ctx: DayCtx[], seg: Span, kala: Kala): number {
  let best = -1, bestOv = 0;
  for (let i = 0; i < ctx.length; i++) {
    const w = kalaWindow(kala, ctx[i]);
    const ov = (Math.min(seg.end, w.end) - Math.max(seg.start, w.start)) / (w.end - w.start);
    if (ov > bestOv + 1e-6) { bestOv = ov; best = i; }
  }
  if (best >= 0) return best;
  // tithi never touches the window: take the day whose sunrise it covers, else the day in which it begins
  for (let i = 0; i < ctx.length; i++) if (seg.start <= ctx[i].sunrise && seg.end > ctx[i].sunrise) return i;
  for (let i = 0; i < ctx.length; i++) if (seg.start >= ctx[i].sunrise && seg.start < ctx[i].nextSunrise) return i;
  return 0;
}

/**
 * Every festival, vrat and sankranti falling in a Gregorian year, computed for the place.
 * Observance days follow the usual "tithi present at the prescribed time of day" rules, so a
 * date here can differ by a day from a calendar computed for India.
 */
export function festivalsForYear(year: number, place: Place): FestivalHit[] {
  const out: FestivalHit[] = [];
  const startMs = localToUtc(year, 1, 1, 0, place.tz) - 20 * DAY;
  const endMs = localToUtc(year + 1, 1, 1, 0, place.tz) + 20 * DAY;

  // day table
  const first = todayIso(place.tz, startMs);
  const ctx: DayCtx[] = [];
  for (let i = 0, d = first; ; i++, d = addDays(d, 1)) {
    const st = sunTimes(d, place);
    if (!st) { if (ctx.length && ctx[ctx.length - 1].sunrise > endMs) break; if (i > 420) break; continue; }
    if (st.sunrise > endMs) break;
    ctx.push({ date: d, sunrise: st.sunrise, sunset: st.sunset, nextSunrise: st.nextSunrise, moonrise: null });
  }
  if (ctx.length < 300) return out;
  const idxAt = (ms: number) => {
    let lo = 0, hi = ctx.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (ctx[mid].sunrise <= ms) lo = mid; else hi = mid - 1; }
    return lo;
  };
  const near = (ms: number, endMsSeg: number) => {
    const a = Math.max(0, idxAt(ms) - 1), b = Math.min(ctx.length - 1, idxAt(endMsSeg) + 1);
    const slice = ctx.slice(a, b + 1);
    return slice;
  };
  const withMoon = (c: DayCtx[]) => c.map((x) => ({ ...x, moonrise: riseSet(A.Body.Moon, place, 1, x.sunrise, (x.nextSunrise - x.sunrise) / DAY) }));
  const inYear = (d: string) => d.startsWith(String(year));

  // walk every tithi of the period
  let t = ctx[0].sunrise;
  let idx = tithiAt(t);
  let segStart = crossing(fnTithi, idx * 12, t - 2 * DAY, 3600000, 2 * DAY);
  const last = ctx[ctx.length - 1].sunrise;
  while (segStart < last) {
    const segEnd = crossing(fnTithi, norm((idx + 1) * 12), Math.max(segStart, t) + 1000, 3600000, 2 * DAY);
    const seg = { start: segStart, end: segEnd };
    const n = idx + 1; // 1..30
    const lm = lunarMonth((segStart + segEnd) / 2);
    const paksha = n <= 15 ? 0 : 1;
    const days = near(segStart, segEnd);
    const push = (id: string, kala: Kala, major: boolean, kind: FestivalHit["kind"], offset = 0, bhadra = false) => {
      const c = kala === "moonrise" ? withMoon(days) : days;
      let i = pickDay(c, seg, kala);
      if (bhadra && i + 1 < c.length) {
        // Bhadra lasts for the first half of Purnima. If it is still running past the prescribed time
        // (past midnight for Holika Dahan, past the afternoon for Raksha Bandhan), the observance moves to the next day.
        const bhadraEnd = (seg.start + seg.end) / 2;
        const limit = kala === "pradosh" ? c[i].sunset + (c[i].nextSunrise - c[i].sunset) / 2 : kalaWindow(kala, c[i]).end;
        if (bhadraEnd > limit && (kala === "pradosh" || seg.end > c[i + 1].sunrise)) i++;
      }
      const date = addDays(c[i].date, offset);
      if (inYear(date)) out.push({ id, date, major, kind, month: lm.amanta, paksha });
    };
    if (!lm.adhika) for (const r of FESTIVAL_RULES) if (r.month === lm.amanta && r.tithi === n) push(r.id, r.kala, !!r.major, "festival", r.offset ?? 0, !!r.bhadra);
    // recurring vrats
    if (n === 11 || n === 26) push("ekadashi", "udaya", false, "vrat");
    if (n === 13 || n === 28) push("pradosh", "pradosh", false, "vrat");
    if (n === 19) push("sankashti", "moonrise", false, "vrat");
    if (n === 4) push("vinayaka-chaturthi", "madhyahna", false, "vrat");
    if (n === 6) push("skanda-shashti", "udaya", false, "vrat");
    if (n === 29) push("masik-shivaratri", "nishita", false, "vrat");
    if (n === 8) push("durgashtami", "udaya", false, "vrat");
    if (n === 23) push("kalashtami", "nishita", false, "vrat");
    if (n === 15) push("purnima", "udaya", false, "vrat");
    if (n === 30) push("amavasya", "udaya", false, "vrat");
    segStart = segEnd; t = segEnd; idx = (idx + 1) % 30;
  }

  // sankrantis (Sun enters a sidereal rashi)
  let s = startMs;
  for (let i = 0; i < 15; i++) {
    const r = (rashiOf(fnSun(s)) + 1) % 12;
    const at = crossing(fnSun, r * 30, s, 6 * 3600000, 35 * DAY);
    const date = todayIso(place.tz, at);
    if (inYear(date)) out.push({ id: "sankranti", date, major: r === 9 || r === 0, kind: "sankranti", at, rashi: r });
    s = at + DAY;
    if (s > endMs) break;
  }

  // Onam (Thiruvonam): the day's star is Shravana while the Sun is in Simha (Malayalam month Chingam).
  // Kerala convention: the day takes the nakshatra that is still running 6 nazhika (2 h 24 min) after sunrise.
  // If Thiruvonam comes twice in Chingam, the later one counts.
  let onam: string | null = null, prevHit = false;
  for (const c of ctx) {
    const hit = rashiOf(fnSun(c.sunrise)) === 4 && nakshatraAt(c.sunrise + 144 * 60000) === 21;
    if (hit && !prevHit && inYear(c.date)) onam = c.date;
    prevHit = hit;
  }
  if (onam) out.push({ id: "onam", date: onam, major: true, kind: "festival" });

  return out.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}

// ── ascendant (lagna) ─────────────────────────────────────────────────────────
/** Sidereal longitude of the ascendant (degrees) for an instant and place. */
export function ascendant(ms: number, place: Place): number {
  const T = (ms - Date.UTC(2000, 0, 1, 12)) / (DAY * 36525);
  const eps = ((23.4392911 - 0.0130042 * T) * Math.PI) / 180;
  const ramc = ((A.SiderealTime(t2d(ms)) * 15 + place.lon) * Math.PI) / 180;
  const phi = (place.lat * Math.PI) / 180;
  const lon = (Math.atan2(Math.cos(ramc), -(Math.sin(eps) * Math.tan(phi) + Math.cos(eps) * Math.sin(ramc))) * 180) / Math.PI;
  return norm(lon - ayanamsa(ms));
}

/** Rising sign (lagna) periods from sunrise to the next sunrise. */
export function lagnaTable(day: DayPanchang): Element[] {
  const fn = (ms: number) => ascendant(ms, day.place);
  const out: Element[] = [];
  let t = day.sunrise, idx = rashiOf(fn(t));
  for (let i = 0; i < 14 && t < day.nextSunrise; i++) {
    const end = crossing(fn, norm((idx + 1) * 30), t + 1000, 600000, 6 * 3600000);
    out.push({ index: idx, start: t, end: Math.min(end, day.nextSunrise) });
    t = end; idx = (idx + 1) % 12;
  }
  return out;
}

/** Panchaka: the Moon in Kumbha or Meena (Dhanishta third pada to the end of Revati). Window touching the day, or null. */
export function panchaka(day: DayPanchang): Span | null {
  const inP = (ms: number) => fnMoon(ms) >= 300;
  const a = inP(day.sunrise), b = inP(day.nextSunrise);
  if (!a && !b) return null;
  const H = 3600000;
  const start = a ? crossing(fnMoon, 300, day.sunrise - 6 * DAY, H, 6 * DAY) : crossing(fnMoon, 300, day.sunrise, H, 2 * DAY);
  const end = crossing(fnMoon, 0, Math.max(start, day.sunrise), H, 6 * DAY);
  return { start, end };
}

/** Tarabalam (1..9) and Chandrabalam (1..12) for a birth star / birth sign against the day's Moon. */
export const taraOf = (janmaNakshatra: number, dayNakshatra: number) => ((dayNakshatra - janmaNakshatra + 27) % 9) + 1;
export const chandraOf = (janmaRashi: number, moonRashi: number) => ((moonRashi - janmaRashi + 12) % 12) + 1;
export const TARA_GOOD = [2, 4, 6, 8, 9], TARA_BAD = [3, 5, 7];
export const CHANDRA_GOOD = [1, 3, 6, 7, 10, 11];

// ── transits and retrograde periods ──────────────────────────────────────────
export type Transit = { graha: number; kind: "ingress" | "retro" | "direct"; at: number; rashi: number };
const TRANSIT_BODIES: [number, A.Body][] = [[2, A.Body.Mars], [3, A.Body.Mercury], [4, A.Body.Jupiter], [5, A.Body.Venus], [6, A.Body.Saturn]];
export function transitsForYear(year: number, tz: string): Transit[] {
  const from = localToUtc(year, 1, 1, 0, tz), to = localToUtc(year + 1, 1, 1, 0, tz);
  const out: Transit[] = [];
  const refine = (f: (ms: number) => boolean, lo: number, hi: number) => { for (let i = 0; i < 20; i++) { const mid = (lo + hi) / 2; if (f(mid)) hi = mid; else lo = mid; } return hi; };
  for (const [g, body] of TRANSIT_BODIES) {
    const lon = (ms: number) => siderealLon(body, ms);
    const retro = (ms: number) => norm(lon(ms + 3600000) - lon(ms)) > 180;
    let pr = rashiOf(lon(from)), pv = retro(from);
    for (let t = from + DAY; t <= to; t += DAY) {
      const r = rashiOf(lon(t)), v = retro(t);
      if (r !== pr) out.push({ graha: g, kind: "ingress", at: refine((ms) => rashiOf(lon(ms)) === r, t - DAY, t), rashi: r });
      if (v !== pv) out.push({ graha: g, kind: v ? "retro" : "direct", at: refine((ms) => retro(ms) === v, t - DAY, t), rashi: r });
      pr = r; pv = v;
    }
  }
  // Rahu (mean node) moves backwards through the signs; Ketu is always opposite
  const node = (ms: number) => norm(meanNode(ms) - ayanamsa(ms));
  let pn = rashiOf(node(from));
  for (let t = from + DAY; t <= to; t += DAY) {
    const r = rashiOf(node(t));
    if (r !== pn) { const at = refine((ms) => rashiOf(node(ms)) === r, t - DAY, t); out.push({ graha: 7, kind: "ingress", at, rashi: r }, { graha: 8, kind: "ingress", at, rashi: (r + 6) % 12 }); }
    pn = r;
  }
  return out.sort((a, b) => a.at - b.at);
}

// ── birth chart (kundali) ─────────────────────────────────────────────────────
// Vimshottari dasha: lords in order from Ashwini (Ketu, Shukra, Surya, Chandra, Mangala, Rahu, Guru, Shani, Budha) and their years.
const DASHA_LORD = [8, 5, 0, 1, 2, 7, 4, 6, 3], DASHA_YEARS = [7, 20, 6, 10, 7, 18, 16, 19, 17];
export type Dasha = { lord: number; start: number; end: number };
export type BirthChart = { at: number; lagna: number; lagnaRashi: number; grahas: Graha[]; tithi: number; nakshatra: number; pada: number; moonRashi: number; yoga: number; karana: number; dashas: Dasha[] };
export function birthChart(ms: number, place: Place): BirthChart {
  const g = grahas(ms);
  const moon = g[1].lon;
  const span = 360 / 27, n = Math.floor(moon / span), frac = (moon % span) / span;
  const YEAR = 365.25 * DAY;
  const dashas: Dasha[] = [];
  let k = n % 9, start = ms - frac * DASHA_YEARS[k] * YEAR;
  for (let i = 0; i < 9; i++) { const end = start + DASHA_YEARS[k] * YEAR; dashas.push({ lord: DASHA_LORD[k], start, end }); start = end; k = (k + 1) % 9; }
  const lagna = ascendant(ms, place);
  return {
    at: ms, lagna, lagnaRashi: rashiOf(lagna), grahas: g, tithi: tithiAt(ms), nakshatra: n, pada: g[1].pada, moonRashi: g[1].rashi,
    yoga: Math.floor(fnYoga(ms) / span), karana: karanaName(Math.floor(moonPhase(ms) / 6)), dashas,
  };
}
