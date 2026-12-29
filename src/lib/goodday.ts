/**
 * Day selection by Vietnamese almanac rules. Every point given or taken is
 * returned with its reason, so nothing about the verdict is hidden.
 */
import type { T } from '../i18n';
import { ANIMALS, BRANCHES, type Pillar, dayPillar, hourPillar, mod, yearPillar } from './canchi';
import { type LunarDate, solarTerm, solarToLunar, termMonthBranch } from './lunar';
import { fromJdn, jdn } from './time';

export type Activity = 'wedding' | 'opening' | 'moving' | 'building' | 'contract' | 'travel';
export const ACTIVITIES: Record<Activity, T> = {
  wedding: ['Wedding', 'Cưới hỏi'], opening: ['Business opening', 'Khai trương'], moving: ['Moving house', 'Nhập trạch, chuyển nhà'],
  building: ['Groundbreaking', 'Động thổ, xây nhà'], contract: ['Signing a contract', 'Ký hợp đồng'], travel: ['Long trip', 'Xuất hành đi xa'],
};

/** Twelve day gods, starting at Thanh long. True = hoàng đạo (auspicious). */
export const DAY_GODS: readonly (readonly [string, boolean])[] = [
  ['Thanh long', true], ['Minh đường', true], ['Thiên hình', false], ['Chu tước', false], ['Kim quỹ', true], ['Kim đường', true],
  ['Bạch hổ', false], ['Ngọc đường', true], ['Thiên lao', false], ['Huyền vũ', false], ['Tư mệnh', true], ['Câu trận', false],
];
/** Thanh long starts at Thân for Tý/Ngọ, at Tuất for Sửu/Mùi, and so on, two steps per branch. */
export const godAt = (base: number, branch: number) => DAY_GODS[mod(branch - (8 + 2 * base), 12)]!;

export const TRUC = ['Kiến', 'Trừ', 'Mãn', 'Bình', 'Định', 'Chấp', 'Phá', 'Nguy', 'Thành', 'Thu', 'Khai', 'Bế'] as const;
const TRUC_FIT: Record<Activity, readonly number[]> = {
  //          Kiến Trừ Mãn Bình Định Chấp Phá Nguy Thành Thu Khai Bế
  wedding: /**/[0, -1, 1, 1, 2, 0, -3, -1, 2, 0, 1, -2],
  opening: /**/[1, 0, 2, 1, 1, -1, -3, -1, 2, 1, 2, -2],
  moving: /* */[0, 1, 1, 1, 1, -1, -3, -1, 2, 0, 2, -2],
  building: /**/[-2, 1, 0, 1, 2, 0, -3, -1, 2, -1, -1, -2],
  contract: /**/[0, -1, 1, 1, 2, 1, -3, -1, 2, 1, 1, -2],
  travel: /* */[2, 1, 1, 0, -1, -1, -3, -2, 2, -1, 2, -2],
};

/** The 28 mansions (nhị thập bát tú) from Giác. True = generally auspicious. */
export const MANSIONS: readonly (readonly [string, boolean])[] = [
  ['Giác', true], ['Cang', false], ['Đê', false], ['Phòng', true], ['Tâm', false], ['Vĩ', true], ['Cơ', true],
  ['Đẩu', true], ['Ngưu', false], ['Nữ', false], ['Hư', false], ['Nguy', false], ['Thất', true], ['Bích', true],
  ['Khuê', false], ['Lâu', true], ['Vị', true], ['Mão', false], ['Tất', true], ['Chủy', false], ['Sâm', true],
  ['Tỉnh', true], ['Quỷ', false], ['Liễu', false], ['Tinh', false], ['Trương', true], ['Dực', false], ['Chẩn', true],
];

const TAM_NUONG = [3, 7, 13, 18, 22, 27];
const NGUYET_KY = [5, 14, 23];
/** Dương công kỵ nhật as month/day of the lunar year. */
const DUONG_CONG = new Set(['1/13', '2/11', '3/9', '4/7', '5/5', '6/3', '7/8', '7/29', '8/27', '9/25', '10/23', '11/21', '12/19']);
/** Thọ tử day branch for lunar months 1-12. */
const THO_TU = [10, 4, 11, 5, 0, 6, 1, 7, 2, 8, 3, 9];

export interface DayInfo {
  y: number; m: number; d: number;
  weekday: number;
  lunar: LunarDate;
  day: Pillar;
  term: number;
  monthBranch: number;
  god: string;
  hoangDao: boolean;
  truc: number;
  mansion: number;
  tamNuong: boolean;
  nguyetKy: boolean;
  duongCong: boolean;
  thoTu: boolean;
}

export function dayInfo(y: number, m: number, d: number): DayInfo {
  const n = jdn(y, m, d);
  const lunar = solarToLunar(y, m, d);
  const day = dayPillar(y, m, d);
  const term = solarTerm(y, m, d);
  const monthBranch = termMonthBranch(term);
  const [god, hoangDao] = godAt((lunar.month + 1) % 12, day.branch);
  return {
    y, m, d, weekday: (n + 1) % 7, lunar, day, term, monthBranch, god, hoangDao,
    truc: mod(day.branch - monthBranch, 12),
    mansion: mod(n + 11, 28),
    tamNuong: TAM_NUONG.includes(lunar.day),
    nguyetKy: NGUYET_KY.includes(lunar.day),
    duongCong: DUONG_CONG.has(`${lunar.month}/${lunar.day}`),
    thoTu: THO_TU[lunar.month - 1] === day.branch,
  };
}

export interface HourInfo { pillar: Pillar; from: number; to: number; god: string; good: boolean }
export function hours(day: Pillar): HourInfo[] {
  return BRANCHES.map((_, b) => {
    const [god, good] = godAt(day.branch, b);
    return { pillar: hourPillar(day.stem, b), from: (b * 2 + 23) % 24, to: (b * 2 + 1) % 24, god, good };
  });
}

/* ---------- Age taboos (nominal age, tuổi mụ) ---------- */

export const nominalAge = (birthLunarYear: number, lunarYear: number) => lunarYear - birthLunarYear + 1;
/** Kim lâu: remainder 1, 3, 6 or 8 when the nominal age is divided by 9. */
export const kimLau = (age: number) => [1, 3, 6, 8].includes(age % 9);
/** Hoang ốc: counted 10, 20, 30... then year by year over six houses; the 3rd, 5th and 6th are bad. */
export const hoangOc = (age: number) => age >= 10 && [2, 4, 5].includes((Math.floor(age / 10) - 1 + (age % 10)) % 6);
/** Tam tai: three years running, shared by each trine of animal signs. */
export function tamTai(birthBranch: number, yearBranch: number): boolean {
  const start = [2, 11, 8, 5][birthBranch % 4]!;
  return mod(yearBranch - start, 12) < 3;
}

export interface Person { label: T; lunarYear: number; gender: 'male' | 'female' }
export interface Factor { points: number; text: T }
export type Verdict = 'good' | 'fair' | 'avoid';
export interface Assessment { info: DayInfo; score: number; verdict: Verdict; factors: Factor[]; blocked: boolean; goodHours: HourInfo[] }

export function assess(info: DayInfo, activity: Activity, people: readonly Person[] = []): Assessment {
  const f: Factor[] = [];
  let blocked = false;
  const add = (points: number, en: string, vi: string) => { f.push({ points, text: [en, vi] }); };
  const block = (en: string, vi: string) => { blocked = true; add(-5, en, vi); };

  if (info.hoangDao) add(2, `Auspicious day god: ${info.god}`, `Ngày hoàng đạo: ${info.god}`);
  else add(-2, `Inauspicious day god: ${info.god}`, `Ngày hắc đạo: ${info.god}`);

  const truc = TRUC[info.truc]!;
  if (truc === 'Phá') block('Day officer Phá: the day clashes with the month (nguyệt phá)', 'Trực Phá: ngày xung với tháng (nguyệt phá)');
  else {
    const fit = TRUC_FIT[activity][info.truc]!;
    const [en, vi] = ACTIVITIES[activity];
    if (fit > 0) add(fit, `Day officer ${truc} suits: ${en.toLowerCase()}`, `Trực ${truc} hợp việc ${vi.toLowerCase()}`);
    if (fit < 0) add(fit, `Day officer ${truc} does not suit: ${en.toLowerCase()}`, `Trực ${truc} không hợp việc ${vi.toLowerCase()}`);
  }

  const [name, lucky] = MANSIONS[info.mansion]!;
  // Sâm is good for building and business but traditionally avoided for weddings.
  const mansionGood = lucky && !(name === 'Sâm' && activity === 'wedding');
  add(mansionGood ? 1 : -1, `Mansion ${name} (${mansionGood ? 'good' : 'bad'})`, `Sao ${name} (${mansionGood ? 'tốt' : 'xấu'})`);

  if (info.thoTu) block('Thọ tử day, avoided for all major events', 'Ngày Thọ tử, kiêng mọi việc lớn');
  if (info.duongCong) add(-3, 'One of the 13 Dương công taboo days', 'Một trong 13 ngày Dương công kỵ nhật');
  if (info.tamNuong) add(-2, 'Tam nương day (lunar 3, 7, 13, 18, 22, 27)', 'Ngày Tam nương (mùng 3, 7, 13, 18, 22, 27 âm)');
  if (info.nguyetKy) add(-2, 'Nguyệt kỵ day (lunar 5, 14, 23)', 'Ngày Nguyệt kỵ (mùng 5, 14, 23 âm)');

  // The first days of Tết: everybody is at home or visiting, so nobody holds an event then.
  if (info.lunar.month === 1 && !info.lunar.leap && activity !== 'travel' && info.lunar.day <= (activity === 'opening' ? 1 : 3)) add(-4, `Day ${info.lunar.day} of Tết, when families stay in or go visiting`, `Mùng ${info.lunar.day} Tết, nhà nào cũng lo đón khách, đi chúc Tết`);
  for (const t of yearTaboos(activity, people, info.lunar.year)) f.push({ points: t.points, text: t.short });

  for (const p of people) {
    const b = yearPillar(p.lunarYear).branch;
    const [en, vi] = p.label;
    const gap = mod(info.day.branch - b, 12);
    if (gap === 6) block(`Day clashes with ${en} (born in a ${ANIMALS[b]![0]} year)`, `Ngày xung tuổi ${BRANCHES[b]} của ${vi}`);
    else if (gap === 4 || gap === 8) add(1, `Day is in trine with ${en}'s sign`, `Ngày tam hợp với tuổi ${vi}`);
    else if (mod(info.day.branch + b, 12) === 1) add(1, `Day pairs with ${en}'s sign (lục hợp)`, `Ngày lục hợp với tuổi ${vi}`);
  }

  const score = f.reduce((s, x) => s + x.points, 0);
  const verdict: Verdict = blocked || score <= -2 ? 'avoid' : score >= 3 ? 'good' : 'fair';
  const goodHours = hours(info.day).filter((h) => h.good && !people.some((p) => mod(h.pillar.branch - yearPillar(p.lunarYear).branch, 12) === 6));
  return { info, score, verdict, factors: f.sort((a, b) => b.points - a.points), blocked, goodHours };
}

interface Taboo { points: number; short: T; text: T }
/** Taboos of the year itself. Every day of that year carries them, so days in a better year come first. */
function yearTaboos(activity: Activity, people: readonly Person[], lunarYear: number): Taboo[] {
  const out: Taboo[] = [];
  for (const p of people) {
    const age = nominalAge(p.lunarYear, lunarYear);
    const [en, vi] = p.label;
    // Weddings check the bride for Kim lâu; building checks the owner.
    if (kimLau(age) && ((activity === 'wedding' && p.gender === 'female') || activity === 'building')) {
      out.push({ points: -3, short: [`Kim lâu year for ${en}`, `Năm Kim lâu của ${vi}`], text: [`Lunar year ${lunarYear}: ${en} is ${age} (nominal age), a Kim lâu year, which tradition avoids for this.`,
        `Năm âm ${lunarYear}: ${vi} được ${age} tuổi mụ, phạm Kim lâu, dân gian kiêng việc này.`] });
    }
    if (activity === 'building' && hoangOc(age)) {
      out.push({ points: -2, short: [`Hoang ốc year for ${en}`, `Năm Hoang ốc của ${vi}`], text: [`Lunar year ${lunarYear}: ${en} is ${age} (nominal age), a Hoang ốc year, avoided for building.`,
        `Năm âm ${lunarYear}: ${vi} được ${age} tuổi mụ, phạm Hoang ốc, kiêng xây nhà.`] });
    }
    if (tamTai(yearPillar(p.lunarYear).branch, yearPillar(lunarYear).branch)) {
      out.push({ points: -1, short: [`Tam tai year for ${en}`, `Năm Tam tai của ${vi}`], text: [`Lunar year ${lunarYear}: ${en} is in the three-year Tam tai period; start big things with care.`,
        `Năm âm lịch ${lunarYear}, ${vi} đang trong ba năm Tam tai, nên thận trọng khi khởi sự việc lớn.`] });
    }
  }
  return out;
}

export const yearWarnings = (activity: Activity, people: readonly Person[], lunarYear: number): T[] => yearTaboos(activity, people, lunarYear).map((t) => t.text);

export function findDays(from: { y: number; m: number; d: number }, count: number, activity: Activity, people: readonly Person[]): Assessment[] {
  const start = jdn(from.y, from.m, from.d);
  return Array.from({ length: count }, (_, i) => {
    const { y, m, d } = fromJdn(start + i);
    return assess(dayInfo(y, m, d), activity, people);
  });
}

/** Lunar holidays, keyed month/day. */
const FESTIVALS: Record<string, T> = {
  '1/1': ['Lunar New Year (Tết)', 'Tết Nguyên Đán'], '1/2': ['Tết, day 2', 'Mùng 2 Tết'], '1/3': ['Tết, day 3', 'Mùng 3 Tết'],
  '1/15': ['First Full Moon', 'Rằm tháng Giêng'], '3/3': ['Cold Food Festival', 'Tết Hàn thực'], '3/10': ["Hùng Kings' Day", 'Giỗ Tổ Hùng Vương'],
  '4/15': ["Buddha's Birthday", 'Phật Đản'], '5/5': ['Đoan Ngọ', 'Tết Đoan Ngọ'], '7/7': ['Thất Tịch', 'Thất Tịch'], '7/15': ['Vu Lan', 'Vu Lan, Rằm tháng Bảy'],
  '8/15': ['Mid-Autumn Festival', 'Tết Trung thu'], '12/23': ['Kitchen Gods Day', 'Ông Công Ông Táo'],
};
export const festival = (l: LunarDate): T | null => (l.leap ? null : FESTIVALS[`${l.month}/${l.day}`] ?? null);
