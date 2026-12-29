/** Stems (can), branches (chi), sexagenary pillars and nạp âm elements. */
import type { T } from '../i18n';
import { jdn } from './time';
import type { LunarDate } from './lunar';

export const STEMS = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'] as const;
export const BRANCHES = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'] as const;
/** Vietnamese zodiac: Water Buffalo and Cat, not Ox and Rabbit. */
export const ANIMALS: readonly T[] = [
  ['Rat', 'Chuột'], ['Buffalo', 'Trâu'], ['Tiger', 'Hổ'], ['Cat', 'Mèo'], ['Dragon', 'Rồng'], ['Snake', 'Rắn'],
  ['Horse', 'Ngựa'], ['Goat', 'Dê'], ['Monkey', 'Khỉ'], ['Rooster', 'Gà'], ['Dog', 'Chó'], ['Pig', 'Heo'],
];

export type Element = 'wood' | 'fire' | 'earth' | 'metal' | 'water';
export const ELEMENTS: readonly Element[] = ['wood', 'fire', 'earth', 'metal', 'water'];
export const ELEMENT_NAMES: Record<Element, T> = {
  wood: ['Wood', 'Mộc'], fire: ['Fire', 'Hỏa'], earth: ['Earth', 'Thổ'], metal: ['Metal', 'Kim'], water: ['Water', 'Thủy'],
};
export const BRANCH_ELEMENTS: readonly Element[] =
  ['water', 'earth', 'wood', 'wood', 'earth', 'fire', 'fire', 'earth', 'metal', 'metal', 'earth', 'water'];
export const stemElement = (stem: number): Element => ELEMENTS[Math.floor(stem / 2)]!;

/** How a relates to b in the five-element cycle. */
export type Relation = 'same' | 'feeds' | 'fedBy' | 'controls' | 'controlledBy';
export function relate(a: Element, b: Element): Relation {
  const d = (ELEMENTS.indexOf(b) - ELEMENTS.indexOf(a) + 5) % 5;
  return (['same', 'feeds', 'controls', 'controlledBy', 'fedBy'] as const)[d]!;
}

export interface Pillar { stem: number; branch: number }
export const pillarName = (p: Pillar) => `${STEMS[p.stem]} ${BRANCHES[p.branch]}`;
/** Position 0-59 in the sexagenary cycle (0 = Giáp Tý). */
export const cycleIndex = (p: Pillar) => (6 * p.stem - 5 * p.branch + 60) % 60;

export const yearPillar = (lunarYear: number): Pillar => ({ stem: mod(lunarYear + 6, 10), branch: mod(lunarYear + 8, 12) });
export const monthPillar = (l: LunarDate): Pillar => ({ stem: mod(l.year * 12 + l.month + 3, 10), branch: (l.month + 1) % 12 });
export function dayPillar(y: number, m: number, d: number): Pillar {
  const n = jdn(y, m, d);
  return { stem: (n + 9) % 10, branch: (n + 1) % 12 };
}
export const hourPillar = (dayStem: number, branch: number): Pillar => ({ stem: ((dayStem % 5) * 2 + branch) % 10, branch });
/** 23:00-00:59 is Tý, 01:00-02:59 Sửu, and so on. */
export const hourBranch = (h: number) => Math.floor((h + 1) / 2) % 12;

export const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Nạp âm of each consecutive pair in the 60-cycle. */
const NAP_AM: readonly (readonly [Element, string, string])[] = [
  ['metal', 'Gold in the sea', 'Hải Trung Kim'], ['fire', 'Fire in the furnace', 'Lư Trung Hỏa'],
  ['wood', 'Great forest wood', 'Đại Lâm Mộc'], ['earth', 'Roadside earth', 'Lộ Bàng Thổ'],
  ['metal', 'Sword-edge metal', 'Kiếm Phong Kim'], ['fire', 'Hilltop fire', 'Sơn Đầu Hỏa'],
  ['water', 'Stream water', 'Giản Hạ Thủy'], ['earth', 'Rampart earth', 'Thành Đầu Thổ'],
  ['metal', 'White wax metal', 'Bạch Lạp Kim'], ['wood', 'Willow wood', 'Dương Liễu Mộc'],
  ['water', 'Spring water', 'Tuyền Trung Thủy'], ['earth', 'Rooftop earth', 'Ốc Thượng Thổ'],
  ['fire', 'Thunderbolt fire', 'Tích Lịch Hỏa'], ['wood', 'Pine and cypress wood', 'Tùng Bách Mộc'],
  ['water', 'Long-flowing water', 'Trường Lưu Thủy'], ['metal', 'Gold in the sand', 'Sa Trung Kim'],
  ['fire', 'Foothill fire', 'Sơn Hạ Hỏa'], ['wood', 'Wood of the plains', 'Bình Địa Mộc'],
  ['earth', 'Earth on the wall', 'Bích Thượng Thổ'], ['metal', 'Gold leaf metal', 'Kim Bạch Kim'],
  ['fire', 'Lamp fire', 'Phú Đăng Hỏa'], ['water', 'Water of the Milky Way', 'Thiên Hà Thủy'],
  ['earth', 'Post-road earth', 'Đại Trạch Thổ'], ['metal', 'Hairpin metal', 'Thoa Xuyến Kim'],
  ['wood', 'Mulberry wood', 'Tang Đố Mộc'], ['water', 'Great creek water', 'Đại Khê Thủy'],
  ['earth', 'Earth in the sand', 'Sa Trung Thổ'], ['fire', 'Fire in the sky', 'Thiên Thượng Hỏa'],
  ['wood', 'Pomegranate wood', 'Thạch Lựu Mộc'], ['water', 'Ocean water', 'Đại Hải Thủy'],
];
export function napAm(p: Pillar): { element: Element; name: T } {
  const [element, en, vi] = NAP_AM[Math.floor(cycleIndex(p) / 2)]!;
  return { element, name: [en, vi] };
}

/** Solar terms, starting at the March equinox. */
export const SOLAR_TERMS: readonly T[] = [
  ['March equinox', 'Xuân phân'], ['Clear and bright', 'Thanh minh'], ['Grain rain', 'Cốc vũ'], ['Start of summer', 'Lập hạ'],
  ['Grain buds', 'Tiểu mãn'], ['Grain in ear', 'Mang chủng'], ['June solstice', 'Hạ chí'], ['Minor heat', 'Tiểu thử'],
  ['Major heat', 'Đại thử'], ['Start of autumn', 'Lập thu'], ['End of heat', 'Xử thử'], ['White dew', 'Bạch lộ'],
  ['September equinox', 'Thu phân'], ['Cold dew', 'Hàn lộ'], ['Frost descent', 'Sương giáng'], ['Start of winter', 'Lập đông'],
  ['Minor snow', 'Tiểu tuyết'], ['Major snow', 'Đại tuyết'], ['December solstice', 'Đông chí'], ['Minor cold', 'Tiểu hàn'],
  ['Major cold', 'Đại hàn'], ['Start of spring', 'Lập xuân'], ['Rain water', 'Vũ thủy'], ['Insects awaken', 'Kinh trập'],
];
