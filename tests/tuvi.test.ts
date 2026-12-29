import iztro from 'iztro';
import { describe, expect, it } from 'vitest';
import { KEY_MINOR, MAIN_STARS, readPalace } from '../src/data/tuvi';
import { solarToLunar } from '../src/lib/lunar';
import { PALACES, STAGES, periods, tuVi, tuViPosition } from '../src/lib/tuvi';
import { ZONE_NORTH_VN, ZONE_SOUTH_VN, vietnameseChartTime } from '../src/lib/time';

const ZHI = '子丑寅卯辰巳午未申酉戌亥';
const STAGE_ZH = ['长生', '沐浴', '冠带', '临官', '帝旺', '衰', '病', '死', '墓', '绝', '胎', '养'];
/** Stars placed the same way in the Vietnamese and Chinese traditions. */
const SHARED: Record<string, string> = {
  紫微: 'Tử vi', 天机: 'Thiên cơ', 太阳: 'Thái dương', 武曲: 'Vũ khúc', 天同: 'Thiên đồng', 廉贞: 'Liêm trinh', 天府: 'Thiên phủ', 太阴: 'Thái âm',
  贪狼: 'Tham lang', 巨门: 'Cự môn', 天相: 'Thiên tướng', 天梁: 'Thiên lương', 七杀: 'Thất sát', 破军: 'Phá quân', 左辅: 'Tả phù', 右弼: 'Hữu bật',
  文昌: 'Văn xương', 文曲: 'Văn khúc', 禄存: 'Lộc tồn', 擎羊: 'Kình dương', 陀罗: 'Đà la', 地空: 'Địa không', 地劫: 'Địa kiếp', 天马: 'Thiên mã',
  红鸾: 'Hồng loan', 天喜: 'Thiên hỷ', 龙池: 'Long trì', 凤阁: 'Phượng các', 孤辰: 'Cô thần', 寡宿: 'Quả tú', 天刑: 'Thiên hình', 天姚: 'Thiên riêu',
  三台: 'Tam thai', 八座: 'Bát tọa', 恩光: 'Ân quang', 天哭: 'Thiên khốc', 天虚: 'Thiên hư', 台辅: 'Thai phụ', 封诰: 'Phong cáo', 破碎: 'Phá toái', 华盖: 'Hoa cái',
};
const UTC7 = 'Etc/GMT-7';

describe('Birthplace', () => {
  it('cannot change a chart from 1976 on, so the form only asks before that', () => {
    for (const zone of [ZONE_NORTH_VN, ZONE_SOUTH_VN, 'America/New_York', 'Europe/Paris']) for (let y = 1976; y <= 2030; y++) for (const m of [1, 4, 7, 10]) {
      const c = { y, m, d: 15, h: 7, mi: 30 };
      expect(vietnameseChartTime(c, zone)).toEqual({ time: c, shiftedHours: 0 });
    }
    expect(vietnameseChartTime({ y: 1970, m: 5, d: 10, h: 7, mi: 30 }, ZONE_SOUTH_VN).time.h).toBe(6);
  });
});

describe('Tử Vi chart', () => {
  it('agrees with iztro wherever the two traditions agree', () => {
    let charts = 0;
    for (let i = 0; i < 130; i++) {
      const [y, m, d, t] = [1931 + ((i * 7) % 97), 1 + (i % 12), 1 + ((i * 5) % 28), i % 13];
      if (JSON.stringify(solarToLunar(y, m, d)) !== JSON.stringify(solarToLunar(y, m, d, 8))) continue;
      charts++;
      const male = i % 2 === 0;
      const a = tuVi({ y, m, d, h: t === 12 ? 23 : t * 2, mi: 0 }, UTC7, male ? 'male' : 'female');
      const b = iztro.astro.bySolar(`${y}-${m}-${d}`, t, male ? '男' : '女', true, 'zh-CN');
      expect(a.cuc.number).toBe('二三四五六'.indexOf(b.fiveElementsClass[1]!) + 2);
      expect([a.menh, a.than]).toEqual([ZHI.indexOf(b.earthlyBranchOfSoulPalace), ZHI.indexOf(b.earthlyBranchOfBodyPalace)]);
      for (const p of b.palaces) {
        const branch = ZHI.indexOf(p.earthlyBranch);
        const mine = a.palaces[branch]!;
        expect(mine.decadeStart).toBe(p.decadal.range[0]);
        expect(mine.stage).toBe(STAGES[STAGE_ZH.indexOf(p.changsheng12)]);
        expect(periods(a, a.lunar.year + p.ages[2]! - 1).minor.branch).toBe(branch);
        const names = [...mine.main, ...mine.minor].map((s) => s.name);
        for (const s of [...p.majorStars, ...p.minorStars, ...p.adjectiveStars]) if (SHARED[s.name]) expect(names).toContain(SHARED[s.name]);
      }
    }
    expect(charts).toBeGreaterThan(110);
  });
  it('seats Tử vi by the classic table', () => {
    // Day 1 of each cục: Thủy 2 Sửu, Mộc 3 Thìn, Kim 4 Hợi, Thổ 5 Ngọ, Hỏa 6 Dậu.
    expect([2, 3, 4, 5, 6].map((c) => tuViPosition(c, 1))).toEqual([1, 4, 11, 6, 9]);
  });
  const c = tuVi({ y: 1990, m: 3, d: 15, h: 8, mi: 0 }, 'Asia/Ho_Chi_Minh', 'male');
  const seat = (n: string) => c.palaces.findIndex((p) => [...p.main, ...p.minor].some((s) => s.name === n));
  it('uses the Vietnamese rules for a Canh year', () => {
    expect([seat('Thiên khôi'), seat('Thiên việt')]).toEqual([6, 2]);
    // Nhật Vũ Đồng Âm
    expect([seat('Hóa lộc'), seat('Hóa quyền'), seat('Hóa khoa'), seat('Hóa kỵ')]).toEqual([seat('Thái dương'), seat('Vũ khúc'), seat('Thiên đồng'), seat('Thái âm')]);
    expect(c.palaces.flatMap((p) => (p.triet ? [p.branch] : []))).toEqual([6, 7]);
    // Canh Ngọ belongs to the Giáp Tý group, which leaves out Tuất and Hợi.
    expect(c.palaces.flatMap((p) => (p.tuan ? [p.branch] : []))).toEqual([10, 11]);
  });
  it('places fourteen main stars and all twelve palaces', () => {
    expect(c.palaces.flatMap((p) => p.main)).toHaveLength(14);
    expect(new Set(c.palaces.map((p) => p.name))).toEqual(new Set(PALACES));
    expect(new Set(c.palaces.map((p) => p.decadeStart)).size).toBe(12);
  });
  it('moves late births to the next day and old Saigon clocks to UTC+7', () => {
    const late = tuVi({ y: 1990, m: 3, d: 14, h: 23, mi: 30 }, UTC7, 'male');
    expect(late.lateRat).toBe(true);
    expect(late.lunar).toEqual(solarToLunar(1990, 3, 15));
    const old = tuVi({ y: 1970, m: 5, d: 10, h: 7, mi: 30 }, 'Asia/Ho_Chi_Minh', 'male');
    expect([old.shiftedHours, old.pillars.hour.branch]).toEqual([-1, 3]);
  });
  it('splits a leap month at day 15', () => {
    // 2023 had a leap second month from 22 March.
    expect(tuVi({ y: 2023, m: 4, d: 5, h: 8, mi: 0 }, UTC7, 'male').chartMonth).toBe(2);
    expect(tuVi({ y: 2023, m: 4, d: 6, h: 8, mi: 0 }, UTC7, 'male').chartMonth).toBe(3);
  });
  it('can follow the other custom for late births and leap months', () => {
    const b = { y: 1990, m: 3, d: 14, h: 23, mi: 30 };
    const [next, same] = [tuVi(b, UTC7, 'male'), tuVi(b, UTC7, 'male', { keepLateDay: true })];
    expect(same.lunar).toEqual(solarToLunar(1990, 3, 14));
    expect(same.pillars.hour).toEqual(next.pillars.hour);
    expect(tuVi({ y: 2023, m: 4, d: 6, h: 8, mi: 0 }, UTC7, 'male', { wholeLeap: true }).chartMonth).toBe(2);
  });
  it('seats the stars that were corrected against Vietnamese sources', () => {
    const seat = (c: ReturnType<typeof tuVi>, n: string) => c.palaces.findIndex((p) => p.minor.some((x) => x.name === n));
    // Ất Sửu 1985, man, so Hỏa runs backward from Mão and Linh forward from Tuất.
    const ox = tuVi({ y: 1985, m: 6, d: 10, h: 8, mi: 0 }, UTC7, 'male');
    const k = ox.pillars.hour.branch;
    expect([seat(ox, 'Hỏa tinh'), seat(ox, 'Linh tinh')]).toEqual([(3 - k + 12) % 12, (10 + k) % 12]);
    expect(seat(ox, 'Thiên giải')).toBe((8 + ox.chartMonth - 1) % 12);
    const nham = tuVi({ y: 1992, m: 6, d: 10, h: 8, mi: 0 }, UTC7, 'female');
    expect(seat(nham, 'Hóa khoa')).toBe(seat(nham, 'Tả phù'));
  });
  it('always states a bad side and is not flattering overall', () => {
    const tones = { good: 0, mixed: 0, hard: 0 };
    for (let i = 0; i < 200; i++) {
      const x = tuVi({ y: 1950 + (i % 60), m: 1 + (i % 12), d: 1 + (i % 28), h: (i * 2) % 24, mi: 0 }, UTC7, i % 2 ? 'male' : 'female');
      for (const p of x.palaces) {
        const r = readPalace(x, p);
        expect(r.bad.length).toBeGreaterThan(0);
        tones[r.tone]++;
      }
    }
    const share = (n: number) => n / 2400;
    expect(share(tones.good)).toBeLessThan(0.6);
    expect(share(tones.hard)).toBeGreaterThan(0.15);
  });
  it('has text for each scored star, and the names exist on the chart', () => {
    const all = new Set(c.palaces.flatMap((p) => [...p.main, ...p.minor].map((s) => s.name)));
    for (const n of [...Object.keys(MAIN_STARS), ...Object.keys(KEY_MINOR)]) expect(all).toContain(n);
  });
});
