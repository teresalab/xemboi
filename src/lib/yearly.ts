/** Reading of one lunar year on a Tử Vi chart: leading palaces, travelling stars and the twelve months. */
import { type Pillar, monthPillar, yearPillar } from './canchi';
import { lunarYearMonths } from './lunar';
import { fromJdn } from './time';
import { HOA_STARS, type Palace, type TuViChart, periods, yearlyHoa } from './tuvi';

const mod = (a: number, n: number) => ((a % n) + n) % n;
export const TRAVELLERS = ['Lộc tồn', 'Thiên mã', 'Hồng loan', 'Đào hoa', 'Thái tuế', 'Kình dương', 'Đà la', 'Tang môn', 'Bạch hổ', 'Thiên khốc', 'Thiên hư'] as const;
export type Traveller = (typeof TRAVELLERS)[number];
const WEIGHT: Record<Traveller, number> = { 'Lộc tồn': 1.5, 'Thiên mã': .5, 'Hồng loan': .75, 'Đào hoa': .5, 'Thái tuế': -.5, 'Kình dương': -1, 'Đà la': -1, 'Tang môn': -1, 'Bạch hổ': -1, 'Thiên khốc': -.5, 'Thiên hư': -.5 };
const HOA_WEIGHT = [1.5, 1, .75, -1.75];
/** Branch of Lộc tồn for each year stem. */
const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];

/** Branch where each travelling star (sao lưu) stands in a given year. */
export function travellers(y: Pillar): Record<Traveller, number> {
  const [b, loc] = [y.branch, LOC_TON[y.stem]!];
  return {
    'Lộc tồn': loc, 'Kình dương': mod(loc + 1, 12), 'Đà la': mod(loc - 1, 12), 'Thiên mã': [2, 11, 8, 5][b % 4]!, 'Đào hoa': [9, 6, 3, 0][b % 4]!,
    'Hồng loan': mod(3 - b, 12), 'Thái tuế': b, 'Tang môn': mod(b + 2, 12), 'Bạch hổ': mod(b + 8, 12), 'Thiên khốc': mod(6 - b, 12), 'Thiên hư': mod(6 + b, 12),
  };
}

/** Palace that leads one year inside its ten-year period (lưu niên đại hạn): own seat, opposite, one step, back, then onward. */
export function yearInDecade(c: TuViChart, lunarYear: number): Palace | null {
  const { age, decade } = periods(c, lunarYear);
  if (!decade) return null;
  const n = age - decade.decadeStart;
  const steps = n === 0 ? 0 : n === 1 ? 6 : 6 + (c.forward ? 1 : -1) * (n - 3);
  return c.palaces[mod(decade.branch + steps, 12)]!;
}

export interface YearMonth { month: number; palace: Palace; score: number; stars: Traveller[]; hoa: string[]; from: { y: number; m: number; d: number }; to: { y: number; m: number; d: number }; leap: boolean }
export interface YearReading { year: number; age: number; minor: Palace; inDecade: Palace | null; decade: Palace | null; stars: Record<Traveller, number>; months: YearMonth[]; /** The whole year: leading palaces and the average month. */ score: number; at: (p: Palace) => number }

/** `base` gives the birth score of a palace; the year adds its own stars on top. */
export function readYear(c: TuViChart, lunarYear: number, base: (p: Palace) => number): YearReading {
  const { age, minor, decade } = periods(c, lunarYear);
  const stars = travellers(yearPillar(lunarYear));
  const hoa = yearlyHoa(c, lunarYear);
  const on = (branch: number) => TRAVELLERS.filter((k) => stars[k] === branch);
  // Birth stars are softened, or one weak palace would colour every year the same way.
  const at = (p: Palace) => Math.max(-3, Math.min(4, base(p) * .6)) + on(p.branch).reduce((s, k) => s + WEIGHT[k], 0) + hoa.reduce((s, x, i) => s + (x.palace === p ? HOA_WEIGHT[i]! : 0), 0);
  // Month one: from the year's palace back to the birth month, then forward to the birth hour.
  const first = minor.branch - (c.chartMonth - 1) + c.pillars.hour.branch;
  const months = lunarYearMonths(lunarYear).map(({ month, leap, start, length }) => {
    const palace = c.palaces[mod(first + month - 1, 12)]!;
    const stem = monthPillar({ year: lunarYear, month, day: 1, leap }).stem;
    const here = HOA_STARS[stem]!.map((star, i) => ({ i, hit: [...palace.main, ...palace.minor].some((x) => x.name === star) })).filter((x) => x.hit);
    return { month, leap, palace, stars: on(palace.branch), hoa: hoa.filter((x) => x.palace === palace).map((x) => x.hoa as string), score: at(palace) + here.reduce((s, x) => s + HOA_WEIGHT[x.i]!, 0), from: fromJdn(start), to: fromJdn(start + length - 1) };
  });
  const inDecade = yearInDecade(c, lunarYear);
  const score = at(minor) * .3 + at(inDecade ?? minor) * .2 + months.reduce((s, m) => s + m.score, 0) / months.length * .5;
  return { year: lunarYear, score, age, minor, decade, inDecade, stars, months, at };
}
