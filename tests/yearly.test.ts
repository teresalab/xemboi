import { describe, expect, it } from 'vitest';
import { readPalace } from '../src/data/tuvi';
import { MONTH_TEXT, THANH_SAYS, YEAR_NAME } from '../src/data/yearly';
import { BRANCHES, yearPillar } from '../src/lib/canchi';
import { PALACES, tuVi } from '../src/lib/tuvi';
import { readYear, travellers, yearInDecade } from '../src/lib/yearly';
import { yearInFocus } from '../src/lib/lunar';

const chart = (h: number, g: 'male' | 'female') => tuVi({ y: 1990, m: 5, d: 20, h, mi: 0 }, 'Etc/GMT-7', g);

describe('One year on the chart', () => {
  it('places the travelling stars of Bính Ngọ 2026 as printed charts do', () => {
    const at = Object.fromEntries(Object.entries(travellers(yearPillar(2026))).map(([k, b]) => [k, BRANCHES[b]]));
    expect(at).toEqual({ 'Lộc tồn': 'Tỵ', 'Kình dương': 'Ngọ', 'Đà la': 'Thìn', 'Thiên mã': 'Thân', 'Đào hoa': 'Mão', 'Hồng loan': 'Dậu', 'Thái tuế': 'Ngọ', 'Tang môn': 'Thân', 'Bạch hổ': 'Dần', 'Thiên khốc': 'Tý', 'Thiên hư': 'Tý' });
  });
  it('walks the decade from its palace to the opposite one, then onward in the chart’s direction', () => {
    for (const g of ['male', 'female'] as const) {
      const c = chart(8, g);
      const p = c.palaces.find((x) => x.decadeStart >= 30 && x.decadeStart < 40)!;
      const s = c.forward ? 1 : -1;
      const steps = Array.from({ length: 10 }, (_, i) => (yearInDecade(c, c.lunar.year + p.decadeStart + i - 1)!.branch - p.branch + 12) % 12);
      expect(steps).toEqual([0, 6, 6 - s, 6, 6 + s, 6 + 2 * s, 6 + 3 * s, 6 + 4 * s, 6 + 5 * s, 6 + 6 * s].map((x) => (x + 12) % 12));
    }
  });
  it('covers the whole lunar year, leap month included, without gaps', () => {
    const c = chart(8, 'female');
    for (const y of [2026, 2027, 2028]) {
      const r = readYear(c, y, (p) => readPalace(c, p).score);
      expect(r.months).toHaveLength(y === 2028 ? 13 : 12);
      expect(new Set(r.months.map((m) => m.palace.name)).size).toBe(12);
      expect(r.months.every((m) => Number.isFinite(m.score))).toBe(true);
    }
    expect(readYear(c, 2027, () => 0).months[0]!.from).toEqual({ y: 2027, m: 2, d: 6 });
  });
  it('has every text in both languages and turns to the coming year in the eleventh month', () => {
    for (const p of PALACES) for (const t of [MONTH_TEXT[p].good, MONTH_TEXT[p].mixed, MONTH_TEXT[p].hard, YEAR_NAME[p], THANH_SAYS[p]]) { expect(t[0]).toBeTruthy(); expect(t[1]).toBeTruthy(); }
    expect([yearInFocus({ y: 2026, m: 11, d: 1 }), yearInFocus({ y: 2026, m: 12, d: 27 }), yearInFocus({ y: 2027, m: 2, d: 6 })]).toEqual([2026, 2027, 2027]);
  });
});
