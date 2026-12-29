/**
 * Vietnamese Tử Vi chart.
 *
 * Star placement is ported from lasotuvi by doanguyen (MIT, see THIRD_PARTY.md),
 * rewritten with 0-based branches (0 = Tý) and our own UTC+7 lunar calendar.
 * Several seats were corrected against other Vietnamese sources: docs/ACCURACY.md.
 * It follows Vietnamese conventions, which differ from Chinese software on
 * Khôi/Việt, Hỏa/Linh and some of the four transformations.
 */
import { type Element, type Pillar, dayPillar, hourBranch, hourPillar, mod, monthPillar, napAm, relate, type Relation, yearPillar } from './canchi';
import { type LunarDate, solarToLunar } from './lunar';
import { type Civil, fromJdn, jdn, vietnameseChartTime } from './time';

export type Gender = 'male' | 'female';

/** Miếu, Vượng, Đắc, Bình, Hãm: brightest to weakest. */
export type Brightness = 'M' | 'V' | 'D' | 'B' | 'H';
export type Tone = 'main' | 'good' | 'bad' | 'neutral';
export interface PlacedStar { name: string; tone: Tone; brightness?: Brightness }

export const PALACES = [
  'Mệnh', 'Phụ mẫu', 'Phúc đức', 'Điền trạch', 'Quan lộc', 'Nô bộc',
  'Thiên di', 'Tật ách', 'Tài bạch', 'Tử tức', 'Phu thê', 'Huynh đệ',
] as const;
export type PalaceName = (typeof PALACES)[number];

export const HOA_NAMES = ['Hóa lộc', 'Hóa quyền', 'Hóa khoa', 'Hóa kỵ'] as const;
/** Stars that turn into Lộc, Quyền, Khoa, Kỵ, by year stem. */
export const HOA_STARS: readonly (readonly [string, string, string, string])[] = [
  ['Liêm trinh', 'Phá quân', 'Vũ khúc', 'Thái dương'], ['Thiên cơ', 'Thiên lương', 'Tử vi', 'Thái âm'],
  ['Thiên đồng', 'Thiên cơ', 'Văn xương', 'Liêm trinh'], ['Thái âm', 'Thiên đồng', 'Thiên cơ', 'Cự môn'],
  ['Tham lang', 'Thái âm', 'Hữu bật', 'Thiên cơ'], ['Vũ khúc', 'Tham lang', 'Thiên lương', 'Văn khúc'],
  ['Thái dương', 'Vũ khúc', 'Thiên đồng', 'Thái âm'], ['Cự môn', 'Thái dương', 'Văn khúc', 'Văn xương'],
  ['Thiên lương', 'Tử vi', 'Tả phù', 'Vũ khúc'], ['Phá quân', 'Cự môn', 'Thái âm', 'Tham lang'],
];

export interface Palace {
  branch: number;
  name: PalaceName;
  isBody: boolean;
  main: PlacedStar[];
  minor: PlacedStar[];
  /** Life-stage star of the Tràng sinh ring. */
  stage: string;
  tuan: boolean;
  triet: boolean;
  /** First nominal age (tuổi mụ) of the ten-year period seated here. */
  decadeStart: number;
}

export interface TuViChart {
  lunar: LunarDate;
  /** Lunar month used for placement (differs from lunar.month in the second half of a leap month). */
  chartMonth: number;
  shiftedHours: number;
  /** True when the birth is after 23:00 (the chart then uses the next day unless told otherwise). */
  lateRat: boolean;
  time: Civil;
  pillars: { year: Pillar; month: Pillar; day: Pillar; hour: Pillar };
  gender: Gender;
  yangYear: boolean;
  /** Year polarity agrees with gender: yang man or yin woman. */
  forward: boolean;
  /** Palace polarity agrees with gender. */
  harmonious: boolean;
  menh: number;
  than: number;
  destiny: ReturnType<typeof napAm>;
  cuc: { element: Element; number: number };
  destinyVsCuc: Relation;
  menhChu: string;
  thanChu: string;
  /** Indexed by branch. */
  palaces: Palace[];
}

const CUC: Record<Element, number> = { water: 2, wood: 3, metal: 4, earth: 5, fire: 6 };
export const STAGES = ['Tràng sinh', 'Mộc dục', 'Quan đới', 'Lâm quan', 'Đế vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'];
const STAGE_START: Record<Element, number> = { fire: 2, metal: 5, water: 8, earth: 8, wood: 11 };

/** Brightness by branch, from Tý to Hợi. "-" means not rated. */
const BRIGHT: Record<string, string> = {
  'Tử vi': 'BDMBVMMDMBVB', 'Liêm trinh': 'VDVHMHVDVHMH', 'Thiên đồng': 'VHMDHDHHMHHD', 'Vũ khúc': 'VMVDMHVMVDMH',
  'Thái dương': 'HDVVVMMDHHHH', 'Thiên cơ': 'DDHMMVDDVMMH', 'Thái âm': 'VDHHHHHDVMMM', 'Tham lang': 'HMDHVHHMDHVH',
  'Cự môn': 'VHVMHHVHDMHD', 'Thiên tướng': 'VDMHVDVDMHVD', 'Thiên lương': 'VDVVMHMDVHMH', 'Thất sát': 'MDMHHVMDMHHV',
  'Phá quân': 'MVHHDHMVHHDH', 'Thiên phủ': 'MBMBVDMDMBVD', 'Đà la': 'HDHHDHHDHHDH', 'Kình dương': 'HDHHDHHDHHDH', 'Linh tinh': 'HHDDDDDHHHHH',
  'Hỏa tinh': 'HHDDDDDHHHHH', 'Văn xương': 'HDHDHDHDHHDD', 'Văn khúc': 'HDHDHDHDHHDD', 'Địa không': 'HHDHHDHHDHHD',
  'Địa kiếp': 'HHDHHDHHDHHD', 'Hóa kỵ': '-D--D--D--D-', 'Đại hao': '--DD----DD--', 'Tiểu hao': '--DD----DD--',
  'Thiên khốc': 'DD-D--DD-D--', 'Thiên hư': 'DD-D--DD-D--', 'Thiên mã': '--D--D------', 'Thiên hình': '--DD----DD--',
  'Thiên riêu': '--DD-----DD-',
};

const GOOD = new Set([
  'Lộc tồn', 'Tả phù', 'Hữu bật', 'Văn xương', 'Văn khúc', 'Thiên khôi', 'Thiên việt', 'Hóa lộc', 'Hóa quyền', 'Hóa khoa',
  'Long trì', 'Phượng các', 'Giải thần', 'Tam thai', 'Bát tọa', 'Ân quang', 'Thiên quý', 'Thiên hỷ', 'Hồng loan', 'Đào hoa',
  'Thiên quan', 'Thiên phúc', 'Thiên thọ', 'Thiên y', 'Thiên giải', 'Địa giải', 'Nguyệt đức', 'Thiên đức', 'Long đức',
  'Phúc đức', 'Quốc ấn', 'Đường phù', 'Thai phụ', 'Phong cáo', 'Thiên trù', 'Văn tinh', 'Thanh long', 'Hỷ thần', 'Bác sỹ',
]);
const BAD = new Set([
  'Kình dương', 'Đà la', 'Hỏa tinh', 'Linh tinh', 'Địa không', 'Địa kiếp', 'Hóa kỵ', 'Thiên không', 'Tang môn', 'Bạch hổ',
  'Điếu khách', 'Quan phù', 'Tử phù', 'Trực phù', 'Tuế phá', 'Thiên khốc', 'Thiên hư', 'Thiên hình', 'Thiên riêu', 'Cô thần', 'Quả tú',
  'Kiếp sát', 'Phá toái', 'Đại hao', 'Tiểu hao', 'Bệnh phù', 'Phục binh', 'Quan phủ', 'Lưu hà', 'Thiên thương', 'Thiên sứ',
  'Thiên la', 'Địa võng', 'Phi liêm',
]);

const at = (list: readonly number[], i: number) => list[i]!;

/** Two calendar customs on which Vietnamese sources disagree. */
export interface TuViRules {
  /** Keep the calendar date for births after 23:00 instead of moving to the next day. */
  keepLateDay?: boolean;
  /** Read a whole leap month as the month it repeats instead of splitting it at day 15. */
  wholeLeap?: boolean;
}

export function tuVi(birth: Civil, zone: string, gender: Gender, rules: TuViRules = {}): TuViChart {
  const { time, shiftedHours } = vietnameseChartTime(birth, zone);
  const lateRat = time.h >= 23;
  // By default the Tý hour opens a new day, so 23:00 onward is read with the next date.
  const date = lateRat && !rules.keepLateDay ? fromJdn(jdn(time.y, time.m, time.d) + 1) : time;
  const lunar = solarToLunar(date.y, date.m, date.d);
  const chartMonth = lunar.leap && lunar.day > 15 && !rules.wholeLeap ? (lunar.month % 12) + 1 : lunar.month;

  const year = yearPillar(lunar.year);
  const day = dayPillar(date.y, date.m, date.d);
  // Late in the evening the Tý hour already takes the stem of the next day.
  const hour = hourPillar(lateRat && rules.keepLateDay ? (day.stem + 1) % 10 : day.stem, hourBranch(time.h));
  const s = year.stem;
  const b = year.branch;
  const h = hour.branch;
  const m = chartMonth - 1;
  const d = lunar.day;

  const yangYear = s % 2 === 0;
  const forward = yangYear === (gender === 'male');
  const dir = forward ? 1 : -1;

  const menh = mod(2 + m - h, 12);
  const than = mod(2 + m + h, 12);
  const menhStem = ((s * 2 + 2) % 10 + mod(menh - 2, 12)) % 10;
  const cucElement = napAm({ stem: menhStem, branch: menh }).element;
  const cuc = { element: cucElement, number: CUC[cucElement] };

  const palaces: Palace[] = Array.from({ length: 12 }, (_, branch) => ({
    branch, name: PALACES[mod(branch - menh, 12)]!, isBody: branch === than, main: [], minor: [],
    stage: STAGES[mod(dir * (branch - STAGE_START[cucElement]), 12)]!, tuan: false, triet: false,
    decadeStart: cuc.number + 10 * mod(dir * (branch - menh), 12),
  }));

  const pos: Record<string, number> = {};
  const rate = (name: string, p: number) => {
    const c = BRIGHT[name]?.[p];
    return c && c !== '-' ? { brightness: c as Brightness } : {};
  };
  const put = (name: string, where: number) => {
    const p = mod(where, 12);
    pos[name] = p;
    palaces[p]!.minor.push({ name, tone: GOOD.has(name) ? 'good' : BAD.has(name) ? 'bad' : 'neutral', ...rate(name, p) });
  };
  const putMain = (name: string, where: number) => {
    const p = mod(where, 12);
    pos[name] = p;
    palaces[p]!.main.push({ name, tone: 'main', ...rate(name, p) });
  };

  // The fourteen main stars
  const tv = tuViPosition(cuc.number, d);
  putMain('Tử vi', tv);
  putMain('Thiên cơ', tv - 1);
  putMain('Thái dương', tv - 3);
  putMain('Vũ khúc', tv - 4);
  putMain('Thiên đồng', tv - 5);
  putMain('Liêm trinh', tv - 8);
  const tp = mod(4 - tv, 12); // mirror of Tử vi across the Dần-Thân axis
  (['Thiên phủ', 'Thái âm', 'Tham lang', 'Cự môn', 'Thiên tướng', 'Thiên lương', 'Thất sát'] as const)
    .forEach((n, i) => putMain(n, tp + i));
  putMain('Phá quân', tp + 10);

  // Lộc tồn ring (year stem)
  const loc = at([2, 3, 5, 6, 5, 6, 8, 9, 11, 0], s);
  put('Lộc tồn', loc);
  ['Bác sỹ', 'Lực sĩ', 'Thanh long', 'Tiểu hao', 'Tướng quân', 'Tấu thư', 'Phi liêm', 'Hỷ thần', 'Bệnh phù', 'Đại hao', 'Phục binh', 'Quan phủ']
    .forEach((n, i) => put(n, loc + dir * i));
  put('Kình dương', loc + 1);
  put('Đà la', loc - 1);
  put('Văn tinh', loc + 3);
  put('Đường phù', loc + 5);
  put('Quốc ấn', loc + 8);

  // Thái tuế ring (year branch)
  ['Thái tuế', 'Thiếu dương', 'Tang môn', 'Thiếu âm', 'Quan phù', 'Tử phù', 'Tuế phá', 'Long đức', 'Bạch hổ', 'Phúc đức', 'Điếu khách', 'Trực phù']
    .forEach((n, i) => put(n, b + i));
  put('Thiên không', b + 1);
  put('Nguyệt đức', b + 5);
  put('Thiên đức', b + 9);

  // Hour stars
  put('Địa kiếp', 11 + h);
  put('Địa không', 11 - h);
  const fire = at([2, 3, 1, 9], b % 4); // groups Thân-Tý-Thìn, Tỵ-Dậu-Sửu, Dần-Ngọ-Tuất, Hợi-Mão-Mùi
  const bell = at([10, 10, 3, 10], b % 4);
  put('Hỏa tinh', fire + dir * h);
  put('Linh tinh', bell - dir * h);
  const khuc = 4 + h;
  const xuong = 10 - h;
  put('Văn khúc', khuc);
  put('Văn xương', xuong);
  put('Thai phụ', khuc + 2);
  put('Phong cáo', khuc - 2);

  // Month and day stars
  put('Tả phù', 4 + m);
  put('Hữu bật', 10 - m);
  put('Tam thai', 4 + m + d - 1);
  put('Bát tọa', 10 - m - d + 1);
  put('Ân quang', xuong + d - 2);
  put('Thiên quý', 2 - (xuong + d - 2));
  put('Thiên hình', 9 + m);
  put('Thiên riêu', 1 + m);
  put('Thiên y', 1 + m);
  put('Thiên giải', 8 + m);
  put('Địa giải', 7 + m);

  // Stem and branch stars
  // Khôi and Việt follow the Vietnamese verse "Canh Tân phùng Mã Hổ"; lasotuvi
  // and Chinese software seat them elsewhere for some stems (see docs/ACCURACY.md).
  const khoi = at([1, 0, 11, 11, 1, 0, 6, 6, 3, 3], s);
  put('Thiên khôi', khoi);
  put('Thiên việt', 8 - khoi);
  put('Thiên quan', at([7, 4, 5, 2, 3, 9, 11, 9, 10, 6], s));
  put('Thiên phúc', at([9, 8, 0, 11, 3, 2, 6, 5, 6, 5], s));
  put('Lưu hà', at([9, 10, 7, 4, 5, 6, 8, 3, 11, 2], s));
  put('Thiên trù', at([5, 6, 0, 5, 6, 8, 2, 6, 9, 10], s));
  put('Long trì', 4 + b);
  put('Phượng các', 10 - b);
  put('Giải thần', 10 - b);
  put('Thiên hư', 6 + b);
  put('Thiên khốc', 6 - b);
  put('Thiên tài', menh + b);
  put('Thiên thọ', than + b);
  put('Hồng loan', 3 - b);
  put('Thiên hỷ', 9 - b);
  const coThan = at([2, 2, 5, 5, 5, 8, 8, 8, 11, 11, 11, 2], b);
  put('Cô thần', coThan);
  put('Quả tú', coThan - 4);
  const ma = at([2, 11, 8, 5], b % 4);
  put('Thiên mã', ma);
  put('Hoa cái', ma + 2);
  put('Kiếp sát', ma + 3);
  put('Đào hoa', ma + 7);
  put('Phá toái', at([5, 1, 9], b % 3));
  put('Đẩu quân', b - m + h);
  put('Thiên la', 4);
  put('Địa võng', 10);
  put('Thiên thương', menh + 5);
  put('Thiên sứ', menh + 7);

  // Four transformations: Lộc, Quyền, Khoa, Kỵ by year stem
  const hoa = HOA_STARS[s]!;
  HOA_NAMES.forEach((n, i) => put(n, pos[hoa[i]!]!));

  // Tuần: the two branches missing from the birth year's ten-day group. Triệt: by year stem.
  const tuan = mod(b - s + 10, 12);
  palaces[tuan]!.tuan = palaces[(tuan + 1) % 12]!.tuan = true;
  const triet = at([8, 6, 4, 2, 0], s % 5);
  palaces[triet]!.triet = palaces[triet + 1]!.triet = true;

  const destiny = napAm(year);
  return {
    lunar, chartMonth, shiftedHours, lateRat, time, gender, yangYear, forward, menh, than, destiny, cuc, palaces,
    pillars: { year, month: monthPillar({ ...lunar, month: chartMonth }), day, hour },
    harmonious: (menh % 2 === 0) === (gender === 'male'),
    destinyVsCuc: relate(destiny.element, cucElement),
    menhChu: ['Tham lang', 'Cự môn', 'Lộc tồn', 'Văn khúc', 'Liêm trinh', 'Vũ khúc', 'Phá quân', 'Vũ khúc', 'Liêm trinh', 'Văn khúc', 'Lộc tồn', 'Cự môn'][menh]!,
    thanChu: ['Linh tinh', 'Thiên tướng', 'Thiên lương', 'Thiên đồng', 'Văn xương', 'Thiên cơ', 'Hỏa tinh', 'Thiên tướng', 'Thiên lương', 'Thiên đồng', 'Văn xương', 'Thiên cơ'][b]!,
  };
}

/** The same four transformations read from the stem of a passing year (lưu niên tứ hóa). */
export function yearlyHoa(c: TuViChart, lunarYear: number) {
  return HOA_STARS[yearPillar(lunarYear).stem]!.map((star, i) => ({ hoa: HOA_NAMES[i]!, star, palace: c.palaces.find((p) => [...p.main, ...p.minor].some((x) => x.name === star))! }));
}

/** Branch of Tử vi from the cục number and lunar day. */
export function tuViPosition(cuc: number, day: number): number {
  const q = Math.ceil(day / cuc);
  const gap = q * cuc - day;
  return mod(1 + q + (gap % 2 === 0 ? gap : -gap), 12);
}

/** Periods in force in a given lunar year. Ages are nominal (tuổi mụ). */
export function periods(c: TuViChart, lunarYear: number) {
  const age = lunarYear - c.lunar.year + 1;
  const decade = c.palaces.find((p) => age >= p.decadeStart && age < p.decadeStart + 10) ?? null;
  const b = c.pillars.year.branch;
  const start = mod(10 - 3 * b, 12);
  const step = lunarYear - c.lunar.year;
  const minor = c.palaces[mod(start + (c.gender === 'male' ? step : -step), 12)]!;
  return { age, decade, minor, yearPalace: c.palaces[yearPillar(lunarYear).branch]! };
}
