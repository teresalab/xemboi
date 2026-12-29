import type { Gender } from './tuvi';

export type YearStar = 'La Hầu' | 'Thổ Tú' | 'Thủy Diệu' | 'Thái Bạch' | 'Thái Dương' | 'Vân Hớn' | 'Kế Đô' | 'Thái Âm' | 'Mộc Đức';
export type YearTrial = 'Huỳnh Tuyền' | 'Tam Kheo' | 'Ngũ Mộ' | 'Thiên Tinh' | 'Toán Tận' | 'Thiên La' | 'Địa Võng' | 'Diêm Vương';
/** Indexed by nominal age modulo nine. */
const STARS: Record<Gender, readonly YearStar[]> = {
  male: ['Mộc Đức', 'La Hầu', 'Thổ Tú', 'Thủy Diệu', 'Thái Bạch', 'Thái Dương', 'Vân Hớn', 'Kế Đô', 'Thái Âm'],
  female: ['Thủy Diệu', 'Kế Đô', 'Vân Hớn', 'Mộc Đức', 'Thái Âm', 'Thổ Tú', 'La Hầu', 'Thái Dương', 'Thái Bạch'],
};
const TRIALS: readonly YearTrial[] = ['Huỳnh Tuyền', 'Tam Kheo', 'Ngũ Mộ', 'Thiên Tinh', 'Toán Tận', 'Thiên La', 'Địa Võng', 'Diêm Vương'];

/** Sao hạn of a nominal age. The tables start at ten; the trial stays put for one extra year at 20, 30, 40... */
export function yearStar(age: number, gender: Gender): { star: YearStar; trial: YearTrial } | null {
  if (age < 10) return null;
  const step = age - 9 - Math.floor(age / 10);
  return { star: STARS[gender][age % 9]!, trial: TRIALS[(gender === 'male' ? step : 4 - step + 8 * age) % 8]! };
}
