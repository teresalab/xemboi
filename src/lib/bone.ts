import { type Pillar } from './canchi';

/** Cân lượng, in chỉ (ten to a lượng). Numbers follow the tables printed in Vietnam. */
const YEAR = [12, 9, 6, 7, 12, 5, 9, 8, 7, 8, 5, 9, 16, 8, 8, 19, 12, 6, 8, 7, 5, 15, 6, 16, 15, 8, 9, 12, 10, 7,
  15, 6, 5, 14, 14, 9, 7, 7, 9, 12, 8, 7, 13, 5, 14, 5, 9, 17, 5, 5, 12, 8, 8, 6, 19, 6, 8, 16, 10, 7];
const MONTH = [6, 7, 18, 9, 5, 16, 9, 15, 18, 18, 9, 5];
const DAY = [5, 10, 8, 15, 16, 15, 8, 16, 8, 16, 9, 17, 8, 17, 10, 8, 9, 18, 5, 15, 10, 9, 8, 9, 15, 18, 7, 8, 16, 6];
const HOUR = [16, 6, 7, 10, 9, 16, 10, 8, 8, 9, 6, 6];
/** Entries where the Chinese tables print another number: Giáp Tuất, Kỷ Sửu, Quý Sửu; the tenth month. */
const CHINESE_YEAR: Record<number, number> = { 10: 15, 25: 7, 49: 7 };
const CHINESE_MONTH: Record<number, number> = { 10: 8 };

/** Position of a year in the cycle of sixty, 0 = Giáp Tý. */
const cycle = (p: Pillar) => (((6 * p.stem - 5 * p.branch) % 60) + 60) % 60;

export interface Bone { year: number; month: number; day: number; hour: number; total: number; chinese: number }
export function boneWeight(o: { year: Pillar; month: number; day: number; hourBranch: number }): Bone {
  const i = cycle(o.year);
  const [year, month, day, hour] = [YEAR[i]!, MONTH[o.month - 1]!, DAY[o.day - 1]!, HOUR[o.hourBranch]!];
  return { year, month, day, hour, total: year + month + day + hour, chinese: (CHINESE_YEAR[i] ?? year) + (CHINESE_MONTH[o.month] ?? month) + day + hour };
}

/** Percentage of all year, month, day and hour combinations that weigh less than this. */
export function lighterThan(total: number): number {
  let dist = new Map([[0, 1]]);
  for (const part of [YEAR, MONTH, DAY, HOUR]) {
    const next = new Map<number, number>();
    for (const [w, n] of dist) for (const x of part) next.set(w + x, (next.get(w + x) ?? 0) + n / part.length);
    dist = next;
  }
  let sum = 0;
  for (const [w, n] of dist) if (w < total) sum += n;
  return Math.round(sum * 100);
}
