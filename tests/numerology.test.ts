import { describe, expect, it } from 'vitest';
import { ESSENCE, NUMBER_DUC, NUMBER_MONTH, NUMBER_THANH, NUMBER_YEAR_NAME, WORLD_YEAR, YEAR_FOUR } from '../src/data/numberyear';
import { CHALLENGES, GRID_LINES, NUMBERS, PERSONAL_YEARS } from '../src/data/numerology';
import { ageOn, birthGrid, gridLines, lifePath, nameNumbers, personalYear, pinnacles, plainLetters, reduce, essence, personalMonths, worldYear } from '../src/lib/numerology';

describe('Numerology', () => {
  it('reduces and keeps master numbers', () => {
    expect([reduce(29), reduce(38), reduce(1999), reduce(33), reduce(29, false)]).toEqual([11, 11, 1, 33, 2]);
  });
  it('computes life paths worked out by hand', () => {
    expect(lifePath(1879, 3, 14)).toBe(6); // 3 + 5 + 7 = 15
    expect(lifePath(1990, 12, 25)).toBe(11); // 3 + 7 + 1
    expect(lifePath(2009, 11, 9)).toBe(4); // 11 + 9 + 11 = 31
    expect(lifePath(1989, 11, 2)).toBe(22); // 11 + 2 + 9
  });
  it('strips Vietnamese marks', () => {
    expect(plainLetters('Nguyễn Thị Đẹp')).toBe('nguyen thi dep');
    expect(plainLetters('ĐẶNG Ước')).toBe('dang uoc');
  });
  it('sums a name by hand', () => {
    // JOHN 1+6+8+5 = 20 -> 2; vowels O = 6; consonants J H N = 14 -> 5
    expect(nameNumbers('John')).toEqual({ expression: 2, soul: 6, personality: 5 });
    // An 1+5 = 6
    expect(nameNumbers('An')).toEqual({ expression: 6, soul: 1, personality: 5 });
    expect(nameNumbers('李')).toBeNull();
  });
  it('treats Y by language and position', () => {
    expect(nameNumbers('Lynn')!.soul).toBe(7); // Y is the only vowel
    expect(nameNumbers('Maya')!.soul).toBe(2); // A + A
    expect(nameNumbers('Thúy')!.soul).toBe(1); // U 3 + Y 7 = 10
  });
  it('gives the same result for composed and decomposed input', () => expect(nameNumbers('Trần Đức'.normalize('NFD'))).toEqual(nameNumbers('Trần Đức'.normalize('NFC'))));
  it('computes personal years', () => {
    expect(personalYear(3, 14, 2027)).toBe(1); // 3 + 5 + 2 = 10 -> 1
    expect(personalYear(12, 31, 2026)).toBe(8); // 3 + 4 + 1
  });
  it('builds pinnacles and challenges', () => {
    // 14 March 1879: month 3, day 5, year 7, life path 6
    expect(pinnacles(1879, 3, 14)).toEqual([
      { until: 30, pinnacle: 8, challenge: 2 }, { until: 39, pinnacle: 3, challenge: 2 }, { until: 48, pinnacle: 11, challenge: 0 }, { until: null, pinnacle: 1, challenge: 4 }]);
  });
  it('builds the birth grid', () => {
    const g = birthGrid(1995, 12, 23);
    expect(g).toEqual([2, 2, 1, 0, 1, 0, 0, 0, 2]);
    expect(gridLines(g).full.map((l) => l.join(''))).toEqual(['123', '159']);
    expect(gridLines(g).empty).toEqual([]);
  });
  it('counts age around the birthday', () => {
    expect(ageOn(2000, 6, 15, { y: 2026, m: 6, d: 14 })).toBe(25);
    expect(ageOn(2000, 6, 15, { y: 2026, m: 6, d: 15 })).toBe(26);
  });
  it('has a text for every number that can occur', () => {
    for (let y = 1900; y < 2030; y += 3) for (let m = 1; m <= 12; m++) for (const d of [1, 9, 11, 22, 28]) {
      expect(NUMBERS[lifePath(y, m, d)]).toBeDefined();
      expect(PERSONAL_YEARS[personalYear(m, d, y)]).toBeDefined();
      for (const p of pinnacles(y, m, d)) { expect(NUMBERS[p.pinnacle]).toBeDefined(); expect(CHALLENGES[p.challenge]).toBeDefined(); }
    }
    expect(Object.keys(GRID_LINES)).toHaveLength(8);
  });
  it('numbers the months of a personal year', () => {
    expect(personalMonths(7)).toEqual([8, 9, 1, 2, 3, 4, 5, 6, 7, 8, 9, 1]);
    expect(worldYear(2027)).toBe(2);
    for (let y = 1; y < 10; y++) for (let n = 1; n < 10; n++) expect(personalMonths(y)).toContain(n);
  });
  it('walks through the letters of the name', () => {
    // An = A(1) N(5), a round of six years: A in the first year, N for five, then A again.
    expect([0, 1, 5, 6, 7].map((a) => essence('An', a)!.letters[0])).toEqual(['A', 'N', 'N', 'A', 'N']);
    // Lê(L3 E5) Văn(V4 A1 N5) An at 4: E + A + N = 5 + 1 + 5 = 11, which is 2.
    expect(essence('Lê Văn An', 4)).toEqual({ letters: ['E', 'A', 'N'], number: 2 });
    expect(essence('Lê Thị Vân An', 0)!.letters).toEqual(['L', 'T', 'A']);
    expect(essence('李明', 20)).toBeNull();
  });
  it('has every text of the year reading in both languages', () => {
    for (let n = 1; n < 10; n++) {
      expect([YEAR_FOUR[n]!.length, NUMBER_MONTH[n]!.length]).toEqual([4, 2]);
      for (const t of [NUMBER_YEAR_NAME[n]!, ESSENCE[n]!, WORLD_YEAR[n]!, NUMBER_DUC[n]!, NUMBER_THANH[n]!, ...YEAR_FOUR[n]!, ...NUMBER_MONTH[n]!]) { expect(t[0].length).toBeGreaterThan(8); expect(t[1].length).toBeGreaterThan(8); }
    }
  });
});
