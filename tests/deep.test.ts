import { describe, expect, it } from 'vitest';
import { ELEMENTS, HOUSE_LIFE, IN_HOUSE, IN_SIGN, TRANSIT, aspectText } from '../src/data/astrodeep';
import { DECADE, HOA, SEAT, patterns, seatTexts } from '../src/data/tuvideep';
import { MAIN_STARS } from '../src/data/tuvi';
import { POINTS, aspectBetween, longitude, natal } from '../src/lib/astro';
import { TRANSIT_ORB, balance, rulerOf, transits } from '../src/lib/transits';
import { PALACES, tuVi, yearlyHoa } from '../src/lib/tuvi';

const chart = (i: number) => tuVi({ y: 1950 + (i % 60), m: 1 + (i % 12), d: 1 + ((i * 5) % 28), h: (i * 2) % 24, mi: 0 }, 'Etc/GMT-7', i % 2 ? 'male' : 'female');
const natalOf = (timeKnown = true) => natal({ birth: { y: 1993, m: 5, d: 14, h: 8, mi: 30 }, zone: 'Asia/Ho_Chi_Minh', lat: 10.78, lon: 106.7, timeKnown, system: 'placidus' });
const unique = (rows: readonly (readonly [string, string])[]) => { expect(rows.every((r) => r[0].trim() && r[1].trim())).toBe(true); for (const k of [0, 1]) expect(new Set(rows.map((r) => r[k])).size).toBe(rows.length); };

describe('Deep Tử Vi texts', () => {
  it('has its own text for every star in every palace', () => {
    expect(Object.keys(SEAT).sort()).toEqual(Object.keys(MAIN_STARS).sort());
    expect(Object.keys(DECADE).sort()).toEqual(Object.keys(MAIN_STARS).sort());
    unique(Object.values(SEAT).flatMap((s) => PALACES.map((p) => s[p])));
  });
  it('has its own text for each transformation in each palace', () => {
    expect(Object.keys(HOA)).toHaveLength(4);
    unique(Object.values(HOA).flatMap((x) => PALACES.map((p) => x[p])));
  });
  it('gives every palace a text, borrowed when it is empty', () => {
    for (let i = 0; i < 240; i++) { const c = chart(i); for (const p of c.palaces) expect(seatTexts(c, p).length).toBeGreaterThan(0); }
  });
  it('names patterns only when the stars are there', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 720; i++) {
      const c = chart(i);
      const own = c.palaces[c.menh]!.main.map((x) => x.name);
      const found = patterns(c).map((x) => x.name[1]);
      found.forEach((x) => seen.add(x));
      expect(found.includes('Mệnh vô chính diệu')).toBe(own.length === 0);
      expect(found.includes('Sát Phá Tham')).toBe(own.some((x) => ['Thất sát', 'Phá quân', 'Tham lang'].includes(x)));
      expect(found.includes('Nhật Nguyệt tịnh minh') && found.includes('Nhật Nguyệt phản bối')).toBe(false);
    }
    expect(seen.size).toBe(13);
  });
  it('reads the transformations of a passing year', () => {
    // 2027 is Đinh Mùi: Nguyệt, Đồng, Cơ, Cự.
    expect(yearlyHoa(chart(7), 2027).map((x) => x.star)).toEqual(['Thái âm', 'Thiên đồng', 'Thiên cơ', 'Cự môn']);
    for (let i = 0; i < 60; i++) for (let y = 2020; y < 2030; y++) for (const x of yearlyHoa(chart(i), y)) expect([...x.palace.main, ...x.palace.minor].map((q) => q.name)).toContain(x.star);
  });
});

describe('Deep astrology texts', () => {
  it('has twelve different texts for each point, and one per house', () => {
    unique(Object.values(IN_SIGN).flat());
    expect(Object.values(IN_SIGN).every((x) => x.length === 12)).toBe(true);
    expect(HOUSE_LIFE).toHaveLength(12);
    expect(Object.keys(IN_HOUSE).sort()).toEqual([...POINTS].sort());
  });
  it('has a text for every pair of planets', () => {
    const planets = POINTS.filter((p) => p !== 'Node');
    for (const a of planets) for (const b of planets) if (a !== b) for (const k of ['conjunction', 'square', 'trine'] as const) expect(aspectText(a, b, k).length, `${a}-${b}`).toBeGreaterThan(0);
    // Every pair with a personal planet has its own two texts; none is reused.
    const personal = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars'] as const;
    unique(personal.flatMap((a, i) => planets.slice(i + 1).flatMap((b) => aspectText(a, b, 'conjunction'))));
  });
  it('finds transits by the stated orb and gives dates around today', () => {
    const c = natalOf();
    const lon = new Map<string, number>([...c.positions.map((p) => [p.point, p.lon] as [string, number]), ['Asc', c.angles!.asc], ['MC', c.angles!.mc]]);
    let n = 0;
    for (let k = 0; k < 12; k++) {
      const now = Date.UTC(2026, k * 3, 5);
      for (const t of transits(c, now)) {
        n++;
        expect(t.orb).toBeLessThanOrEqual(TRANSIT_ORB);
        expect(t.from <= now && t.to >= now).toBe(true);
        for (const at of [t.from, t.to]) expect(aspectBetween(longitude(t.planet, at), lon.get(t.target)!)!.kind).toBe(t.kind);
        expect(TRANSIT[t.planet]).toBeDefined();
      }
    }
    expect(n).toBeGreaterThan(5);
  });
  it('leaves out what a missing birth time makes unreliable', () => {
    const c = natalOf(false);
    for (let k = 0; k < 40; k++) for (const t of transits(c, Date.UTC(2020, k * 3, 5))) expect(['Moon', 'Asc', 'MC']).not.toContain(t.target);
  });
  it('balances elements and knows the rulers', () => {
    const b = balance(natalOf());
    expect(ELEMENTS).toHaveLength(4);
    expect(b.elements.reduce((x, y) => x + y)).toBe(11);
    expect(b.modes.reduce((x, y) => x + y)).toBe(11);
    // Sun and Mercury in Taurus: earth 3. Moon and Saturn in Aquarius, Jupiter in Libra: air 4. Cancer rising: water 2.
    expect(b.elements).toEqual([2, 3, 4, 2]);
    expect([0, 3, 4, 7, 11].map(rulerOf)).toEqual(['Mars', 'Moon', 'Sun', 'Mars', 'Jupiter']);
  });
});
