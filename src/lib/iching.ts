/** Three-coin I Ching casting. */
import type { T } from '../i18n';
import { HEXAGRAMS, type Hexagram } from '../data/hexagrams';
import { type Rng, cryptoRng } from './random';

/** 6 = old yin (changes), 7 = young yang, 8 = young yin, 9 = old yang (changes). */
export type Line = 6 | 7 | 8 | 9;

/** Heads count 3 and tails 2, so 6 and 9 have a 1/8 chance each and 7 and 8 have 3/8 each. */
export const castLine = (rng: Rng = cryptoRng): Line => (6 + rng(2) + rng(2) + rng(2)) as Line;
export const cast = (rng: Rng = cryptoRng): Line[] => Array.from({ length: 6 }, () => castLine(rng));

/** Trigrams by their three lines, bit 0 = bottom, 1 = yang. */
export const TRIGRAMS: readonly { symbol: string; name: T; image: T }[] = [
  { symbol: '☷', name: ['Kun', 'Khôn'], image: ['Earth', 'Đất'] }, { symbol: '☳', name: ['Zhen', 'Chấn'], image: ['Thunder', 'Sấm'] },
  { symbol: '☵', name: ['Kan', 'Khảm'], image: ['Water', 'Nước'] }, { symbol: '☱', name: ['Dui', 'Đoài'], image: ['Lake', 'Đầm'] },
  { symbol: '☶', name: ['Gen', 'Cấn'], image: ['Mountain', 'Núi'] }, { symbol: '☲', name: ['Li', 'Ly'], image: ['Fire', 'Lửa'] },
  { symbol: '☴', name: ['Xun', 'Tốn'], image: ['Wind', 'Gió'] }, { symbol: '☰', name: ['Qian', 'Càn'], image: ['Heaven', 'Trời'] },
];

/** King Wen number by [upper][lower] trigram, in the bit order of TRIGRAMS. */
const KING_WEN: readonly (readonly number[])[] = [
  [2, 24, 7, 19, 15, 36, 46, 11], [16, 51, 40, 54, 62, 55, 32, 34], [8, 3, 29, 60, 39, 63, 48, 5], [45, 17, 47, 58, 31, 49, 28, 43],
  [23, 27, 4, 41, 52, 22, 18, 26], [35, 21, 64, 38, 56, 30, 50, 14], [20, 42, 59, 61, 53, 37, 57, 9], [12, 25, 6, 10, 33, 13, 44, 1],
];
/** Hexagram number from six lines, bit 0 = bottom. */
export const kingWen = (bits: number) => KING_WEN[bits >> 3]![bits & 7]!;

export interface Reading { lines: Line[]; bits: number; primary: Hexagram; changed: Hexagram | null; changedBits: number; nuclear: Hexagram; moving: number[]; focus: T }

export function read(lines: Line[]): Reading {
  const bits = lines.reduce((b, l, i) => b | ((l % 2) << i), 0);
  const moving = lines.flatMap((l, i) => (l === 6 || l === 9 ? [i + 1] : []));
  const changedBits = moving.reduce((b, n) => b ^ (1 << (n - 1)), bits);
  // Nuclear hexagram: lines 2-3-4 below, 3-4-5 above.
  const nuclearBits = ((bits >> 1) & 7) | (((bits >> 2) & 7) << 3);
  const hex = (b: number) => HEXAGRAMS[kingWen(b) - 1]!;
  return { lines, bits, primary: hex(bits), changed: moving.length ? hex(changedBits) : null, changedBits, nuclear: hex(nuclearBits), moving, focus: focus(moving, kingWen(bits)) };
}

/** Which text to weigh most, after Zhu Xi's rules. */
function focus(moving: number[], n: number): T {
  const still = [1, 2, 3, 4, 5, 6].filter((x) => !moving.includes(x));
  switch (moving.length) {
    case 0: return ['No moving lines: the situation is stable. Read the primary hexagram.', 'Không có hào động: tình thế đang ổn định. Bạn xem quẻ chủ nhé.'];
    case 1: return [`Line ${moving[0]} moves: it is the heart of the answer, read with the primary hexagram.`, `Hào ${moving[0]} động: đó là điểm mấu chốt, đọc cùng quẻ chủ.`];
    case 2: return [`Lines ${moving.join(' and ')} move: weigh both, the upper one (${moving[1]}) more.`, `Hào ${moving.join(' và ')} động: xét cả hai, hào trên (${moving[1]}) nặng hơn.`];
    case 3: return ['Three lines move: you are midway. Weigh the primary and the changed hexagram equally.', 'Ba hào động, bạn đang ở giữa chặng đường. Quẻ chủ và quẻ biến quan trọng ngang nhau.'];
    case 4: return [`Four lines move: the changed hexagram leads, with its still lines ${still.join(' and ')}.`, `Bốn hào động: quẻ biến là chính, xét hai hào tĩnh ${still.join(' và ')} của nó.`];
    case 5: return [`Five lines move: the changed hexagram leads, with its one still line ${still[0]}.`, `Năm hào động: quẻ biến là chính, xét hào tĩnh duy nhất là hào ${still[0]}.`];
    default: return n <= 2
      ? ['All six lines move: Heaven and Earth turn into each other, a complete reversal of roles.', 'Cả sáu hào động: Càn Khôn đổi chỗ, vai trò đảo ngược hoàn toàn.']
      : ['All six lines move: the old situation is over. Read the changed hexagram.', 'Cả sáu hào động: tình thế cũ đã hết. Bạn xem quẻ biến nhé.'];
  }
}

/** Traditional meaning of each line position. */
export const LINE_MEANING: readonly T[] = [
  ['The beginning: too early to act boldly, small moves decide much.', 'Lúc mới bắt đầu, còn quá sớm để mạnh tay. Mỗi bước nhỏ đều có ý nghĩa lớn.'],
  ['The inner centre: do your own part well and keep balance.', 'Giữa quẻ dưới: làm tròn phần mình, giữ chừng mực.'],
  ['The threshold: an exposed, risky spot; overreaching hurts here.', 'Ngay ngưỡng cửa là thế hiểm, cố quá dễ hỏng việc.'],
  ['Next to power: be careful, support rather than compete.', 'Ở gần người có quyền, nên dè dặt, lo phò trợ hơn là tranh giành.'],
  ['The ruling place: responsibility and the best chance to lead.', 'Ở ngôi chủ, bạn gánh trách nhiệm và có cơ hội tốt nhất để dẫn dắt.'],
  ['The end: the matter has peaked; know when to stop.', 'Cuối quẻ: việc đã tới đỉnh, biết dừng đúng lúc.'],
];
