/** Pythagorean numerology. */

/** Lowercase A-Z only: Vietnamese marks are removed and đ becomes d. */
export const plainLetters = (name: string) =>
  name.replace(/[đĐ]/g, 'd').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z\s]/g, '');

export const letterValue = (c: string) => ((c.charCodeAt(0) - 97) % 9) + 1;

const MASTERS = new Set([11, 22, 33]);
const digitSum = (n: number) => [...String(n)].reduce((s, c) => s + Number(c), 0);

/** Reduce to one digit, stopping at 11, 22 or 33 unless `masters` is false. */
export function reduce(n: number, masters = true): number {
  while (n > 9 && !(masters && MASTERS.has(n))) n = digitSum(n);
  return n;
}

/** Month, day and year are reduced separately, then added. */
export const lifePath = (y: number, m: number, d: number) => reduce(reduce(m) + reduce(d) + reduce(y));
export const birthday = (d: number) => reduce(d);

const isVietnamese = (name: string) => /[đĐ]/.test(name) || /\p{M}/u.test(name.normalize('NFD'));

/**
 * Y is always a vowel in Vietnamese. In other names it counts as a vowel only
 * when no other vowel touches it (Lynn, Mary), not in Maya or Yolanda.
 */
function isVowel(word: string, i: number, vietnamese: boolean): boolean {
  const c = word[i]!;
  if ('aeiou'.includes(c)) return true;
  if (c !== 'y') return false;
  const near = (x: string | undefined) => x !== undefined && 'aeiou'.includes(x);
  return vietnamese || !(near(word[i - 1]) || near(word[i + 1]));
}

export interface NameNumbers { expression: number; soul: number; personality: number }
/** Null when the name holds no Latin letters. Soul or personality is 0 when there are no such letters. */
export function nameNumbers(name: string): NameNumbers | null {
  const vn = isVietnamese(name);
  let vowels = 0;
  let consonants = 0;
  let expression = 0;
  for (const word of plainLetters(name).split(/\s+/).filter(Boolean)) {
    let sum = 0;
    [...word].forEach((c, i) => {
      const v = letterValue(c);
      sum += v;
      if (isVowel(word, i, vn)) vowels += v; else consonants += v;
    });
    expression += reduce(sum);
  }
  return expression ? { expression: reduce(expression), soul: reduce(vowels), personality: reduce(consonants) } : null;
}

export const personalYear = (m: number, d: number, year: number) => reduce(reduce(m, false) + reduce(d, false) + reduce(year, false), false);
/** Personal months of a calendar year, January first. */
export const personalMonths = (py: number) => Array.from({ length: 12 }, (_, i) => reduce(py + i + 1, false));
export const worldYear = (year: number) => reduce(year, false);

/**
 * Letters of the name at work from the birthday at `age` on. Each letter lasts as many years as its value and the
 * name then starts again. The first and the last word each run on their own; everything between runs as one.
 * The essence is their sum.
 */
export function essence(name: string, age: number): { letters: string[]; number: number } | null {
  const w = plainLetters(name).split(/\s+/).filter(Boolean);
  if (!w.length || age < 0) return null;
  const parts = w.length < 3 ? w : [w[0]!, w.slice(1, -1).join(''), w.at(-1)!];
  const letters = parts.map((p) => {
    let left = age % [...p].reduce((s, c) => s + letterValue(c), 0);
    return [...p].find((c) => (left -= letterValue(c)) < 0)!.toUpperCase();
  });
  return { letters, number: reduce(letters.reduce((s, c) => s + letterValue(c.toLowerCase()), 0), false) };
}

/** Four pinnacles and challenges with the age at which each period ends (null = lifelong). */
export function pinnacles(y: number, m: number, d: number) {
  const [M, D, Y] = [reduce(m, false), reduce(d, false), reduce(y, false)];
  const firstEnd = 36 - reduce(lifePath(y, m, d), false);
  const p1 = reduce(M + D);
  const p2 = reduce(D + Y);
  const c1 = Math.abs(M - D);
  const c2 = Math.abs(D - Y);
  return [
    { until: firstEnd, pinnacle: p1, challenge: c1 },
    { until: firstEnd + 9, pinnacle: p2, challenge: c2 },
    { until: firstEnd + 18, pinnacle: reduce(p1 + p2), challenge: Math.abs(c1 - c2) },
    { until: null, pinnacle: reduce(M + Y), challenge: Math.abs(M - Y) },
  ];
}

/** How often each digit 1-9 occurs in the birth date (index 0 is the digit 1). */
export function birthGrid(y: number, m: number, d: number): number[] {
  const digits = `${y}${m}${d}`;
  return Array.from({ length: 9 }, (_, i) => [...digits].filter((c) => Number(c) === i + 1).length);
}
const LINES = [[1, 2, 3], [4, 5, 6], [7, 8, 9], [1, 4, 7], [2, 5, 8], [3, 6, 9], [1, 5, 9], [3, 5, 7]] as const;
export type GridLine = (typeof LINES)[number];
/** Full and empty lines of the birth grid. */
export function gridLines(grid: readonly number[]) {
  return {
    full: LINES.filter((l) => l.every((n) => grid[n - 1]! > 0)),
    empty: LINES.filter((l) => l.every((n) => grid[n - 1] === 0)),
  };
}

export function ageOn(y: number, m: number, d: number, today: { y: number; m: number; d: number }): number {
  const had = today.m > m || (today.m === m && today.d >= d);
  return today.y - y - (had ? 0 : 1);
}
