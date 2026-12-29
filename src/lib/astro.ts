/** Western tropical astrology. Positions come from Astronomy Engine (MIT). */
import { Body, Ecliptic, EclipticGeoMoon, GeoVector, MakeTime, SiderealTime, SunPosition, e_tilt } from 'astronomy-engine';
import type { T } from '../i18n';
import { mod } from './canchi';
import { type Civil, toUtc } from './time';

export const SIGNS: readonly T[] = [
  ['Aries', 'Bạch Dương'], ['Taurus', 'Kim Ngưu'], ['Gemini', 'Song Tử'], ['Cancer', 'Cự Giải'], ['Leo', 'Sư Tử'], ['Virgo', 'Xử Nữ'],
  ['Libra', 'Thiên Bình'], ['Scorpio', 'Bọ Cạp'], ['Sagittarius', 'Nhân Mã'], ['Capricorn', 'Ma Kết'], ['Aquarius', 'Bảo Bình'], ['Pisces', 'Song Ngư'],
];
export const POINTS = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Node'] as const;
export type Point = (typeof POINTS)[number];

export interface Position { point: Point; lon: number; sign: number; retro: boolean; house: number | null; dignity: Dignity | null }
export type Dignity = 'domicile' | 'exaltation' | 'detriment' | 'fall';
export type AspectKind = 'conjunction' | 'sextile' | 'square' | 'trine' | 'opposition';
export interface Aspect { a: Point; b: Point; kind: AspectKind; orb: number }
export type HouseSystem = 'placidus' | 'whole';

const rad = Math.PI / 180;
const norm = (x: number) => mod(x, 360);
/** Signed difference in (-180, 180]. */
const delta = (a: number, b: number) => 180 - mod(180 - (a - b), 360);

/** Apparent geocentric ecliptic longitude, true equinox of date, in degrees. */
export function longitude(p: Point, ms: number): number {
  const time = MakeTime(new Date(ms));
  if (p === 'Sun') return SunPosition(time).elon;
  if (p === 'Moon') return EclipticGeoMoon(time).lon;
  if (p === 'Node') { // mean lunar node (Meeus)
    const c = time.tt / 36525;
    return norm(125.0445479 - 1934.1362891 * c + 0.0020754 * c * c + (c * c * c) / 467441);
  }
  return Ecliptic(GeoVector(Body[p], time, true)).elon;
}

export const signOf = (lon: number) => Math.floor(norm(lon) / 30);

/** Sun sign for a birth instant, plus whether the Sun changes sign during that civil day. */
export function sunSignOfDay(y: number, m: number, d: number, zone: string): { sign: number; cusp: boolean } {
  const a = signOf(longitude('Sun', toUtc({ y, m, d, h: 0, mi: 0 }, zone).ms));
  const b = signOf(longitude('Sun', toUtc({ y, m, d, h: 23, mi: 59 }, zone).ms));
  return { sign: signOf(longitude('Sun', toUtc({ y, m, d, h: 12, mi: 0 }, zone).ms)), cusp: a !== b };
}

export interface Angles { asc: number; mc: number; armc: number; eps: number }
export function angles(ms: number, lat: number, lon: number): Angles {
  const time = MakeTime(new Date(ms));
  const armc = norm(SiderealTime(time) * 15 + lon);
  const eps = e_tilt(time).tobl;
  const [ra, e, phi] = [armc * rad, eps * rad, lat * rad];
  const mc = norm(Math.atan2(Math.sin(ra), Math.cos(ra) * Math.cos(e)) / rad);
  let asc = norm(Math.atan2(Math.cos(ra), -(Math.sin(ra) * Math.cos(e) + Math.tan(phi) * Math.sin(e))) / rad);
  // Inside the polar circles the formula can return the descendant.
  if (norm(asc - mc) > 180) asc = norm(asc + 180);
  return { asc, mc, armc, eps };
}

/** Placidus cusps, or null where the system is undefined (inside the polar circles). */
export function placidus({ asc, mc, armc, eps }: Angles, lat: number): number[] | null {
  if (Math.abs(lat) >= 90 - eps) return null;
  const e = eps * rad;
  const tanPhi = Math.tan(lat * rad);
  /** Right ascension offset from the MC is `frac` of the semi-arc: diurnal for 11/12, nocturnal for 2/3. */
  const cusp = (base: number, frac: number, night: boolean): number => {
    let ra = armc + base;
    for (let i = 0; i < 60; i++) {
      const decl = Math.atan(Math.sin(ra * rad) * Math.tan(e));
      const ad = Math.asin(Math.max(-1, Math.min(1, tanPhi * Math.tan(decl)))) / rad;
      const next = night ? armc + 180 - (90 - ad) * frac : armc + (90 + ad) * frac;
      if (Math.abs(next - ra) < 1e-9) break;
      ra = next;
    }
    return norm(Math.atan2(Math.sin(ra * rad), Math.cos(ra * rad) * Math.cos(e)) / rad);
  };
  const c11 = cusp(30, 1 / 3, false);
  const c12 = cusp(60, 2 / 3, false);
  const c2 = cusp(120, 2 / 3, true);
  const c3 = cusp(150, 1 / 3, true);
  const opp = (x: number) => norm(x + 180);
  return [asc, c2, c3, opp(mc), opp(c11), opp(c12), opp(asc), opp(c2), opp(c3), mc, c11, c12];
}

export function houseOf(lon: number, cusps: readonly number[]): number {
  for (let i = 0; i < 12; i++) if (norm(lon - cusps[i]!) < norm(cusps[(i + 1) % 12]! - cusps[i]!)) return i + 1;
  return 12;
}

const RULES: Partial<Record<Point, { home: number[]; exalt: number }>> = {
  Sun: { home: [4], exalt: 0 }, Moon: { home: [3], exalt: 1 }, Mercury: { home: [2, 5], exalt: 5 }, Venus: { home: [1, 6], exalt: 11 },
  Mars: { home: [0, 7], exalt: 9 }, Jupiter: { home: [8, 11], exalt: 3 }, Saturn: { home: [9, 10], exalt: 6 },
};
export function dignity(p: Point, sign: number): Dignity | null {
  const r = RULES[p];
  if (!r) return null;
  if (r.home.includes(sign)) return 'domicile';
  if (r.exalt === sign) return 'exaltation';
  if (r.home.includes((sign + 6) % 12)) return 'detriment';
  if ((r.exalt + 6) % 12 === sign) return 'fall';
  return null;
}

const ASPECTS: readonly (readonly [AspectKind, number, number])[] = [
  ['conjunction', 0, 8], ['sextile', 60, 4], ['square', 90, 7], ['trine', 120, 7], ['opposition', 180, 8],
];
export function aspectBetween(a: number, b: number, extra = 0): { kind: AspectKind; orb: number } | null {
  const sep = Math.abs(delta(a, b));
  for (const [kind, angle, max] of ASPECTS) {
    const orb = Math.abs(sep - angle);
    if (orb <= max + extra) return { kind, orb };
  }
  return null;
}

export interface NatalInput { birth: Civil; zone: string; lat: number; lon: number; timeKnown: boolean; system: HouseSystem }
export interface NatalChart {
  offset: number;
  positions: Position[];
  angles: Angles | null;
  cusps: number[] | null;
  /** System really used; Placidus falls back to whole sign near the poles. */
  system: HouseSystem;
  aspects: Aspect[];
  /** Points whose sign changes during the birth day; only filled when the time is unknown. */
  uncertain: Point[];
}

export function natal(i: NatalInput): NatalChart {
  const birth = i.timeKnown ? i.birth : { ...i.birth, h: 12, mi: 0 };
  const { ms, offset } = toUtc(birth, i.zone);
  const ang = i.timeKnown ? angles(ms, i.lat, i.lon) : null;
  let system = i.system;
  let cusps: number[] | null = null;
  if (ang) {
    cusps = system === 'placidus' ? placidus(ang, i.lat) : null;
    if (!cusps) {
      system = 'whole';
      const first = signOf(ang.asc) * 30;
      cusps = Array.from({ length: 12 }, (_, k) => (first + 30 * k) % 360);
    }
  }
  const positions = POINTS.map((point): Position => {
    const lon = longitude(point, ms);
    const sign = signOf(lon);
    const speed = delta(longitude(point, ms + 3600000), longitude(point, ms - 3600000));
    return { point, lon, sign, retro: point !== 'Node' && speed < 0, house: cusps && houseOf(lon, cusps), dignity: dignity(point, sign) };
  });
  const aspects: Aspect[] = [];
  const bodies = positions.filter((p) => p.point !== 'Node');
  bodies.forEach((a, x) => bodies.slice(x + 1).forEach((b) => {
    const luminary = a.point === 'Sun' || a.point === 'Moon' ? 1 : 0;
    const hit = aspectBetween(a.lon, b.lon, luminary);
    if (hit) aspects.push({ a: a.point, b: b.point, ...hit });
  }));
  aspects.sort((a, b) => a.orb - b.orb);
  const uncertain = i.timeKnown ? [] : POINTS.filter((p) => {
    const day = (h: number, mi: number) => signOf(longitude(p, toUtc({ ...i.birth, h, mi }, i.zone).ms));
    return day(0, 0) !== day(23, 59);
  });
  return { offset, positions, angles: ang, cusps, system, aspects, uncertain };
}

export function formatDegree(lon: number): { deg: number; min: number; sign: number } {
  const total = Math.floor(norm(lon) * 60 + 1e-6) % 21600;
  return { sign: Math.floor(total / 1800), deg: Math.floor((total % 1800) / 60), min: total % 60 };
}
