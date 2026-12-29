import { describe, expect, it } from 'vitest';
import { POINTS, SIGNS, angles, aspectBetween, dignity, formatDegree, houseOf, longitude, natal, placidus, signOf, sunSignOfDay } from '../src/lib/astro';
import { PLACES } from '../src/data/places';

const at = (lon: number) => { const f = formatDegree(lon); return `${f.deg} ${SIGNS[f.sign]![0]} ${f.min}`; };
const near = (a: number, b: number, tol: number) => expect(Math.abs(((a - b + 540) % 360) - 180)).toBeLessThan(tol);

describe('Astrology', () => {
  it('reproduces the published chart of Albert Einstein', () => {
    // 14 March 1879, 11:30 local mean time (10:50 UT), Ulm 48N24 10E00.
    const c = natal({ birth: { y: 1879, m: 3, d: 14, h: 10, mi: 50 }, zone: 'Etc/GMT', lat: 48.4, lon: 10, timeKnown: true, system: 'placidus' });
    const p = Object.fromEntries(c.positions.map((x) => [x.point, x]));
    expect(at(p.Sun!.lon)).toBe('23 Pisces 30');
    expect(at(p.Moon!.lon)).toBe('14 Sagittarius 31');
    expect(at(p.Mercury!.lon)).toBe('3 Aries 8');
    expect(at(c.angles!.asc)).toBe('11 Cancer 38');
    expect(at(c.angles!.mc)).toBe('12 Pisces 50');
    expect(p.Uranus!.retro).toBe(true);
    expect(p.Sun!.house).toBe(10);
  });
  it('matches PyEphem positions for 1 Jan 2000 12:00 UT', () => {
    const ms = Date.UTC(2000, 0, 1, 12);
    const ref = REF_2000;
    for (const [k, v] of Object.entries(ref)) near(longitude(k as (typeof POINTS)[number], ms), v, 0.01);
  });
  it('puts equinoxes and solstices at 0, 90, 180, 270 degrees', () => {
    // UTC times published by the USNO for 2024.
    near(longitude('Sun', Date.UTC(2024, 2, 20, 3, 6)), 0, 0.002);
    near(longitude('Sun', Date.UTC(2024, 5, 20, 20, 51)), 90, 0.002);
    near(longitude('Sun', Date.UTC(2024, 8, 22, 12, 44)), 180, 0.002);
    near(longitude('Sun', Date.UTC(2024, 11, 21, 9, 20)), 270, 0.002);
  });
  it('knows a retrograde Mercury (April 2024) and a direct one', () => {
    const merc = (m: number) => natal({ birth: { y: 2024, m, d: 12, h: 0, mi: 0 }, zone: 'Etc/GMT', lat: 0, lon: 0, timeKnown: true, system: 'whole' }).positions[2]!.retro;
    expect([merc(4), merc(6)]).toEqual([true, false]);
  });
  it('trisects semi-arcs in Placidus and orders cusps', () => {
    for (const lat of [-45, -10, 0.001, 21, 52, 65]) for (let h = 0; h < 24; h += 3) {
      const a = angles(Date.UTC(1995, 4, 4, h), lat, 105);
      const c = placidus(a, lat)!;
      const total = c.reduce((s, x, i) => s + (((c[(i + 1) % 12]! - x) % 360) + 360) % 360, 0);
      expect(total).toBeCloseTo(360, 6);
      // Cusp 11: hour angle east of the meridian is one third of its diurnal semi-arc.
      const [lon, e, phi] = [c[10]!, a.eps, lat].map((x) => (x * Math.PI) / 180) as [number, number, number];
      const ra = Math.atan2(Math.sin(lon) * Math.cos(e), Math.cos(lon)) * 180 / Math.PI;
      const dec = Math.asin(Math.sin(lon) * Math.sin(e));
      const semi = Math.acos(-Math.tan(phi) * Math.tan(dec)) * 180 / Math.PI;
      near(ra - a.armc, semi / 3, 1e-4);
    }
  });
  it('falls back to whole signs near the poles', () => {
    const c = natal({ birth: { y: 2000, m: 6, d: 1, h: 12, mi: 0 }, zone: 'Etc/GMT', lat: 70, lon: 25, timeKnown: true, system: 'placidus' });
    expect(c.system).toBe('whole');
    expect(c.positions.every((p) => p.house! >= 1 && p.house! <= 12)).toBe(true);
  });
  it('omits houses without a birth time and flags a Moon that changes sign', () => {
    let flagged = 0;
    for (let d = 1; d <= 28; d++) {
      const c = natal({ birth: { y: 1999, m: 2, d, h: 0, mi: 0 }, zone: 'Asia/Bangkok', lat: 10, lon: 106, timeKnown: false, system: 'placidus' });
      expect([c.angles, c.cusps, c.positions[0]!.house]).toEqual([null, null, null]);
      if (c.uncertain.includes('Moon')) flagged++;
    }
    expect(flagged).toBeGreaterThanOrEqual(11);
    expect(flagged).toBeLessThanOrEqual(13);
  });
  it('detects cusp days', () => {
    expect(sunSignOfDay(2024, 3, 20, 'Asia/Ho_Chi_Minh')).toEqual({ sign: 0, cusp: true });
    expect(sunSignOfDay(2024, 4, 1, 'Asia/Ho_Chi_Minh')).toEqual({ sign: 0, cusp: false });
  });
  it('rates dignities and aspects', () => {
    expect([dignity('Sun', 4), dignity('Sun', 0), dignity('Sun', 10), dignity('Sun', 6), dignity('Sun', 2)]).toEqual(['domicile', 'exaltation', 'detriment', 'fall', null]);
    expect(aspectBetween(359, 2)?.kind).toBe('conjunction');
    expect(aspectBetween(10, 188)?.kind).toBe('opposition');
    expect(aspectBetween(350, 82)?.kind).toBe('square');
    expect(aspectBetween(0, 45)).toBeNull();
  });
  it('handles wrap-around in small helpers', () => {
    expect(signOf(-1)).toBe(11);
    expect(formatDegree(359.99999)).toEqual({ sign: 11, deg: 29, min: 59 });
    expect(houseOf(5, [350, 20, 50, 80, 110, 140, 170, 200, 230, 260, 290, 320])).toBe(1);
  });
  it('lists only valid places', () => {
    for (const p of PLACES) {
      expect(Math.abs(p.lat)).toBeLessThan(90);
      expect(Math.abs(p.lon)).toBeLessThan(180);
      expect(() => sunSignOfDay(2000, 1, 1, p.zone)).not.toThrow();
    }
  });
});

/** Apparent longitudes computed once with PyEphem 4 (independent of Astronomy Engine). */
const REF_2000 = { Sun: 280.3690, Moon: 223.3237, Mercury: 271.8894, Venus: 241.5659, Mars: 327.9634, Jupiter: 25.2531, Saturn: 40.3956, Uranus: 314.8093, Neptune: 303.1933, Pluto: 251.4538 };
