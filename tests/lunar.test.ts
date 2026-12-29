import { Solar } from 'lunar-javascript';
import { describe, expect, it } from 'vitest';
import { cycleIndex, dayPillar, hourBranch, hourPillar, monthPillar, napAm, pillarName, yearPillar } from '../src/lib/canchi';
import { lunarToSolar, lunarYearMonths, solarTerm, solarToLunar, termMonthBranch } from '../src/lib/lunar';
import { fromJdn, isValidDate, jdn, offsetAtUtc, toUtc, vietnameseChartTime } from '../src/lib/time';

const tet = (y: number, tz = 7) => { const r = lunarToSolar({ day: 1, month: 1, year: y, leap: false }, tz)!; return `${r.m}/${r.d}`; };

describe('Vietnamese lunar calendar', () => {
  it.each([[1968, '1/29'], [1975, '2/11'], [1985, '1/21'], [2000, '2/5'], [2007, '2/17'], [2020, '1/25'], [2023, '1/22'], [2024, '2/10'], [2025, '1/29'], [2026, '2/17'], [2027, '2/6'], [2030, '2/2']])(
    'Tết %i falls on %s', (y, d) => expect(tet(y)).toBe(d));
  it.each([[1968, '1/30'], [1985, '2/20'], [2007, '2/18'], [2030, '2/3']])('the same rules in UTC+8 give the Chinese date in %i', (y, d) => expect(tet(y, 8)).toBe(d));
  it.each([[1984, 0], [1985, 2], [1987, 7], [2017, 6], [2020, 4], [2023, 2], [2024, 0], [2025, 6], [2033, 11]])('leap month of %i is %i', (y, leap) =>
    expect(lunarYearMonths(y).find((m) => m.leap)?.month ?? 0).toBe(leap));
  it('round-trips and never yields day 0 or 31, 1900-2100', () => {
    let prev = solarToLunar(1900, 1, 31);
    for (let n = jdn(1900, 2, 1); n < jdn(2101, 1, 1); n++) {
      const s = fromJdn(n);
      const l = solarToLunar(s.y, s.m, s.d);
      if (!(l.day === prev.day + 1 || (l.day === 1 && prev.day >= 29)) || l.day > 30) throw new Error(`bad sequence at ${JSON.stringify(s)}`);
      const r = lunarToSolar(l)!;
      if (r.y !== s.y || r.m !== s.m || r.d !== s.d) throw new Error(`round trip failed at ${JSON.stringify(s)}`);
      prev = l;
    }
  });
  it('keeps new moons that fall close to midnight on the right day', () => {
    // Published low-precision code returns "day 0" for these two.
    expect(solarToLunar(2054, 5, 7).day).toBe(30);
    expect(solarToLunar(2062, 4, 9).day).toBe(30);
  });
  it('rejects dates that do not exist', () => {
    expect(lunarToSolar({ day: 1, month: 3, year: 2024, leap: true })).toBeNull();
    const short = lunarYearMonths(2024).find((m) => m.length === 29)!;
    expect(lunarToSolar({ day: 30, month: short.month, year: 2024, leap: false })).toBeNull();
    expect(isValidDate(2023, 2, 29)).toBe(false);
  });
  it('agrees with lunar-javascript in UTC+8, 1950-2050', () => {
    for (let n = jdn(1950, 1, 1); n < jdn(2051, 1, 1); n += 3) {
      const { y, m, d } = fromJdn(n);
      const a = solarToLunar(y, m, d, 8);
      const b = Solar.fromYmdHms(y, m, d, 12, 0, 0).getLunar();
      const p = dayPillar(y, m, d);
      const mine = [a.day, a.leap ? -a.month : a.month, a.year, p.stem, p.branch, termMonthBranch(solarTerm(y, m, d, 8))].join();
      const theirs = [b.getDay(), b.getMonth(), b.getYear(), b.getDayGanIndex(), b.getDayZhiIndex(), b.getMonthZhiIndex()].join();
      if (mine !== theirs) throw new Error(`${y}-${m}-${d}: ${mine} vs ${theirs}`);
    }
  });
});

describe('Can chi', () => {
  it('names known pillars', () => {
    expect(pillarName(yearPillar(2027))).toBe('Đinh Mùi');
    expect(pillarName(yearPillar(1984))).toBe('Giáp Tý');
    expect(pillarName(dayPillar(2000, 1, 1))).toBe('Mậu Ngọ');
    expect(pillarName(monthPillar({ day: 1, month: 1, year: 2024, leap: false }))).toBe('Bính Dần');
    expect(pillarName(hourPillar(0, 0))).toBe('Giáp Tý');
    expect(pillarName(hourPillar(4, 0))).toBe('Nhâm Tý');
  });
  it('maps clock hours to branches', () => expect([23, 0, 1, 12, 22].map(hourBranch)).toEqual([0, 0, 1, 6, 11]));
  it('covers the whole 60-cycle once', () => expect(new Set(Array.from({ length: 60 }, (_, i) => cycleIndex(yearPillar(1984 + i)))).size).toBe(60));
  it('gives known nạp âm', () => {
    expect(napAm(yearPillar(1984)).name[1]).toBe('Hải Trung Kim');
    expect(napAm(yearPillar(1990)).name[1]).toBe('Lộ Bàng Thổ');
    expect(napAm(yearPillar(2027)).name[1]).toBe('Thiên Hà Thủy');
  });
});

describe('Historical clocks', () => {
  const off = (zone: string, y: number, m: number) => offsetAtUtc(zone, Date.UTC(y, m - 1, 15));
  it('separates Hanoi and Saigon', () => {
    expect([off('VN/North', 1965, 1), off('Asia/Ho_Chi_Minh', 1965, 1)]).toEqual([7, 8]);
    expect([off('VN/North', 1955, 1), off('Asia/Ho_Chi_Minh', 1955, 1)]).toEqual([7, 8]);
    expect([off('VN/North', 1990, 1), off('Asia/Ho_Chi_Minh', 1990, 1)]).toEqual([7, 7]);
  });
  it('moves old Saigon births to UTC+7, across midnight too', () => {
    const r = vietnameseChartTime({ y: 1970, m: 5, d: 10, h: 0, mi: 30 }, 'Asia/Ho_Chi_Minh');
    expect(r).toEqual({ time: { y: 1970, m: 5, d: 9, h: 23, mi: 30 }, shiftedHours: -1 });
  });
  it('leaves modern and foreign births alone', () => {
    const c = { y: 1995, m: 5, d: 10, h: 8, mi: 0 };
    expect(vietnameseChartTime(c, 'Asia/Ho_Chi_Minh').time).toBe(c);
    expect(vietnameseChartTime(c, 'America/Los_Angeles').time).toBe(c);
  });
  it('applies daylight saving abroad', () => expect(toUtc({ y: 1995, m: 7, d: 1, h: 12, mi: 0 }, 'America/New_York').offset).toBe(-4));
});
