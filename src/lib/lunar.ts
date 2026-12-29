/**
 * Vietnamese lunisolar calendar (UTC+7).
 *
 * The traditional rules: a month starts on the local day
 * of the new moon; month 11 contains the winter solstice; if 13 months fall
 * between two months 11, the first one without a major solar term is a leap month.
 *
 * This is an independent implementation; the astronomy comes from Astronomy
 * Engine (MIT).
 */
import { SearchMoonPhase, SearchSunLongitude, SunPosition } from 'astronomy-engine';
import { VN_OFFSET, fromJdn, jdn } from './time';

export interface LunarDate { day: number; month: number; year: number; leap: boolean }
interface Month { start: number; month: number; leap: boolean; year: number }
interface Sui { months: Month[]; end: number }

export const MIN_YEAR = 1800;
export const MAX_YEAR = 2199;

/** Local day number of an instant given in days since J2000 (UT). */
const localDay = (ut: number, tz: number) => Math.floor(ut + 2451545.5 + tz / 24);
/** Local midnight that starts a day, in days since J2000 (UT). */
const dayStart = (n: number, tz: number) => n - 2451545.5 - tz / 24;

const suis = new Map<string, Sui>();

function newMoonFrom(ut: number): number {
  const t = SearchMoonPhase(0, ut, 40);
  if (!t) throw new Error('new moon not found');
  return t.ut;
}

function solsticeDay(y: number, tz: number): number {
  const t = SearchSunLongitude(270, new Date(Date.UTC(y, 11, 10)), 25);
  if (!t) throw new Error('solstice not found');
  return localDay(t.ut, tz);
}

/** First day of lunar month 11 of `y`: the last new moon on or before the solstice day. */
function month11(y: number, tz: number): number {
  const solstice = solsticeDay(y, tz);
  let day = localDay(newMoonFrom(dayStart(solstice - 31, tz)), tz);
  for (;;) {
    const next = localDay(newMoonFrom(dayStart(day + 27, tz)), tz);
    if (next > solstice) return day;
    day = next;
  }
}

/** Months from month 11 of y-1 up to, not including, month 11 of y. */
function sui(y: number, tz: number): Sui {
  const key = `${y}/${tz}`;
  const hit = suis.get(key);
  if (hit) return hit;
  const first = month11(y - 1, tz);
  const end = month11(y, tz);
  const starts = [first];
  while (starts.at(-1)! < end) starts.push(localDay(newMoonFrom(dayStart(starts.at(-1)! + 27, tz)), tz));
  starts.pop();

  let leapAt = -1;
  if (starts.length === 13) {
    const bound = [...starts, end];
    leapAt = starts.findIndex((s, i) => i > 0 && majorIndex(s, tz) === majorIndex(bound[i + 1]!, tz));
  }
  const months = starts.map((start, i): Month => {
    const leap = i === leapAt;
    const n = leapAt >= 0 && i >= leapAt ? i - 1 : i;
    return { start, leap, month: ((n + 10) % 12) + 1, year: n < 2 ? y - 1 : y };
  });
  const out = { months, end };
  suis.set(key, out);
  return out;
}

/** Index (0-11) of the 30-degree solar sector at the midnight that starts a day. */
const majorIndex = (day: number, tz: number) => Math.floor(SunPosition(dayStart(day, tz)).elon / 30);

export function solarToLunar(y: number, m: number, d: number, tz = VN_OFFSET): LunarDate {
  const n = jdn(y, m, d);
  let s = sui(y, tz);
  if (n >= s.end) s = sui(y + 1, tz);
  const mo = s.months.findLast((x) => x.start <= n)!;
  return { day: n - mo.start + 1, month: mo.month, year: mo.year, leap: mo.leap };
}

/** Months of a lunar year in order, with their first solar day and length. */
export function lunarYearMonths(year: number, tz = VN_OFFSET): { month: number; leap: boolean; start: number; length: number }[] {
  const a = sui(year, tz);
  const b = sui(year + 1, tz);
  const all = [...a.months, ...b.months];
  return all.flatMap((x, i) =>
    x.year === year ? [{ month: x.month, leap: x.leap, start: x.start, length: (all[i + 1]?.start ?? b.end) - x.start }] : []);
}

/** Returns null when that lunar date does not exist (no such leap month, or a 29-day month). */
export function lunarToSolar(l: LunarDate, tz = VN_OFFSET): { y: number; m: number; d: number } | null {
  const mo = lunarYearMonths(l.year, tz).find((x) => x.month === l.month && x.leap === l.leap);
  if (!mo || l.day < 1 || l.day > mo.length) return null;
  return fromJdn(mo.start + l.day - 1);
}

/**
 * Solar term in force on a day (0 = Xuân phân ... 21 = Lập xuân ... 23 = Kinh trập).
 * A term counts from the calendar day on which it begins, so the Sun is read at day's end.
 */
export function solarTerm(y: number, m: number, d: number, tz = VN_OFFSET): number {
  return Math.floor(SunPosition(dayStart(jdn(y, m, d) + 1, tz)).elon / 15) % 24;
}

/** Branch (0 = Tý) of the solar-term month: it turns to Dần at Lập xuân (315 degrees). */
export const termMonthBranch = (term: number) => (Math.floor(((term + 3) % 24) / 2) + 2) % 12;

/** The lunar year people ask about: the coming one from the eleventh month on. */
export function yearInFocus(t: { y: number; m: number; d: number }): number { const l = solarToLunar(t.y, t.m, t.d); return l.month >= 11 ? l.year + 1 : l.year; }
