/** Civil-time helpers: Julian day numbers and historical UTC offsets. */
export interface Civil { y: number; m: number; d: number; h: number; mi: number }

/** Vietnam standard time. All lunar-calendar work is pinned to this offset. */
export const VN_OFFSET = 7;

/** Julian day number of a proleptic Gregorian date (JDN of 2000-01-01 is 2451545). */
export function jdn(y: number, m: number, d: number): number {
  return Math.round(utcMs(y, m, d) / 86400000) + 2440588;
}

export function fromJdn(n: number): { y: number; m: number; d: number } {
  const t = new Date((n - 2440588) * 86400000);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}

export function isValidDate(y: number, m: number, d: number): boolean {
  if (![y, m, d].every(Number.isInteger)) return false;
  const r = fromJdn(jdn(y, m, d));
  return r.y === y && r.m === m && r.d === d;
}

function utcMs(y: number, m: number, d: number, h = 0, mi = 0): number {
  const t = new Date(0);
  t.setUTCFullYear(y, m - 1, d); // not Date.UTC: that maps years 0-99 to 19xx
  t.setUTCHours(h, mi, 0, 0);
  return t.getTime();
}

/**
 * Hanoi and Saigon kept different clocks for years. Browsers only ship
 * Asia/Ho_Chi_Minh, so the northern history (tz database "backzone" file,
 * Asia/Hanoi) is listed here: [first UTC instant, offset in hours].
 */
export const ZONE_NORTH_VN = 'VN/North';
export const ZONE_SOUTH_VN = 'Asia/Ho_Chi_Minh';
const NORTH: readonly (readonly [number, number])[] = [
  [Date.UTC(1954, 8, 30, 16), 7],
  [Date.UTC(1947, 2, 31, 17), 8],
  [Date.UTC(1945, 8, 1, 15), 7],
  [Date.UTC(1945, 2, 14, 15), 9],
  [Date.UTC(1942, 11, 31, 16), 8],
];

const fmts = new Map<string, Intl.DateTimeFormat>();

/** UTC offset in hours of `zone` at a UTC instant. */
export function offsetAtUtc(zone: string, ms: number): number {
  if (zone === ZONE_NORTH_VN) {
    for (const [from, off] of NORTH) if (ms >= from) return off;
    zone = ZONE_SOUTH_VN; // identical before 1943
  }
  let f = fmts.get(zone);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: zone, hourCycle: 'h23', era: 'short', year: 'numeric', month: 'numeric',
      day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
    });
    fmts.set(zone, f);
  }
  const p: Record<string, number> = {};
  for (const { type, value } of f.formatToParts(ms)) p[type] = Number(value);
  const local = utcMs(p.year!, p.month!, p.day!, p.hour!, p.minute!) + p.second! * 1000;
  return (local - Math.floor(ms / 1000) * 1000) / 3600000;
}

/** Convert a wall-clock time in `zone` to a UTC instant plus the offset used. */
export function toUtc(c: Civil, zone: string): { ms: number; offset: number } {
  const wall = utcMs(c.y, c.m, c.d, c.h, c.mi);
  let offset = offsetAtUtc(zone, wall);
  // Second pass settles times close to an offset change.
  offset = offsetAtUtc(zone, wall - offset * 3600000);
  return { ms: wall - offset * 3600000, offset };
}

export function toCivil(ms: number, offset: number): Civil {
  const t = new Date(ms + offset * 3600000);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), h: t.getUTCHours(), mi: t.getUTCMinutes() };
}

export const isVietnamZone = (zone: string) => zone === ZONE_NORTH_VN || zone === ZONE_SOUTH_VN;

/**
 * Clock time to use for Vietnamese (lunar) charts. Births in Vietnam while the
 * clock was not on UTC+7 are moved to UTC+7; births abroad keep the local clock,
 * which is the usual practice for overseas Vietnamese charts.
 */
export function vietnameseChartTime(c: Civil, zone: string): { time: Civil; shiftedHours: number } {
  if (!isVietnamZone(zone)) return { time: c, shiftedHours: 0 };
  const { ms, offset } = toUtc(c, zone);
  // The pre-1911 local mean time differs by about 6 minutes; that is not a clock reform.
  if (Math.abs(offset - VN_OFFSET) < 0.5) return { time: c, shiftedHours: 0 };
  return { time: toCivil(ms, VN_OFFSET), shiftedHours: VN_OFFSET - offset };
}

/** Today's date in Vietnam. */
export const todayVN = (now = Date.now()) => toCivil(now, VN_OFFSET);
