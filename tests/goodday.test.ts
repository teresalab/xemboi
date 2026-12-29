import { Solar } from 'lunar-javascript';
import { describe, expect, it } from 'vitest';
import { BRANCHES } from '../src/lib/canchi';
import { DAY_GODS, MANSIONS, TRUC, assess, dayInfo, findDays, hoangOc, hours, kimLau, nominalAge, tamTai, yearWarnings } from '../src/lib/goodday';
import { fromJdn, jdn } from '../src/lib/time';

const good = (branch: number) => hours({ stem: branch % 2, branch }).flatMap((h) => (h.good ? [BRANCHES[h.pillar.branch]] : [])).join(' ');

describe('Good days', () => {
  it('matches the traditional table of giờ hoàng đạo', () => {
    expect(good(2)).toBe('Tý Sửu Thìn Tỵ Mùi Tuất');
    expect(good(3)).toBe('Tý Dần Mão Ngọ Mùi Dậu');
    expect(good(4)).toBe('Dần Thìn Tỵ Thân Dậu Hợi');
    expect(good(5)).toBe('Sửu Thìn Ngọ Mùi Tuất Hợi');
    expect(good(6)).toBe('Tý Sửu Mão Ngọ Thân Dậu');
    expect(good(7)).toBe('Dần Mão Tỵ Thân Tuất Hợi');
  });
  it('agrees with lunar-javascript on officers, mansions, day and hour gods', () => {
    const zx = '建除满平定执破危成收开闭';
    const gods = ['青龙', '明堂', '天刑', '朱雀', '金匮', '天德', '白虎', '玉堂', '天牢', '玄武', '司命', '勾陈'];
    const xiu = '角亢氐房心尾箕斗牛女虚危室壁奎娄胃昴毕觜参井鬼柳星张翼轸';
    let termEdge = 0;
    for (let n = jdn(2020, 1, 1); n < jdn(2030, 1, 1); n++) {
      const { y, m, d } = fromJdn(n);
      const i = dayInfo(y, m, d);
      const l = Solar.fromYmdHms(y, m, d, 12, 0, 0).getLunar();
      expect(i.weekday).toBe(new Date(Date.UTC(y, m - 1, d)).getUTCDay());
      expect(i.mansion).toBe(xiu.indexOf(l.getXiu()));
      expect(MANSIONS[i.mansion]![1]).toBe(l.getXiuLuck() === '吉');
      if (zx.indexOf(l.getZhiXing()) !== i.truc) termEdge++;
      // The library uses solar-term months for day gods; compare where both months coincide.
      if (l.getMonthZhiIndex() === (i.lunar.month + 1) % 12) expect(i.god).toBe(DAY_GODS[gods.indexOf(l.getDayTianShen())]![0]);
    }
    // Only days on which a solar term starts between 23:00 and midnight in Hanoi may differ.
    expect(termEdge).toBeLessThanOrEqual(4);
  });
  it('changes the officer with the UTC+7 term day', () => {
    // Đại tuyết began 7 Dec 2020 00:09 in Beijing, 6 Dec 23:09 in Hanoi.
    expect(dayInfo(2020, 12, 6).monthBranch).toBe(0);
    expect(dayInfo(2020, 12, 5).monthBranch).toBe(11);
  });
  it('flags taboo days', () => {
    const i = dayInfo(2027, 2, 6); // first day of Tết 2027
    expect([i.lunar.day, i.lunar.month, i.tamNuong, i.nguyetKy]).toEqual([1, 1, false, false]);
    expect(dayInfo(2027, 2, 8).tamNuong).toBe(true);
    expect(dayInfo(2027, 2, 10).nguyetKy).toBe(true);
    expect(dayInfo(2027, 2, 18).duongCong).toBe(true);
  });
  it('checks age taboos', () => {
    expect([19, 21, 24, 26, 28].map(kimLau)).toEqual([true, true, true, true, true]);
    expect([18, 20, 22, 23, 25, 27].map(kimLau)).toEqual([false, false, false, false, false, false]);
    expect([30, 31, 32, 33, 35, 36, 34].map(hoangOc)).toEqual([true, false, true, true, false, true, false]);
    expect(nominalAge(1996, 2027)).toBe(32);
    // Thân-Tý-Thìn meet Tam tai in Dần, Mão, Thìn years.
    expect([1, 2, 3, 4, 5].map((y) => tamTai(0, y))).toEqual([false, true, true, true, false]);
    expect([4, 5, 6, 7, 8].map((y) => tamTai(3, y))).toEqual([false, true, true, true, false]);
  });
  it('never calls a clashing or Phá day good, whatever the score', () => {
    const person = { label: ['you', 'bạn'] as const, lunarYear: 1990, gender: 'male' as const }; // Ngọ, clashes with Tý
    for (const a of findDays({ y: 2027, m: 1, d: 1 }, 365, 'opening', [person])) {
      const clash = a.info.day.branch === 0;
      if (clash || TRUC[a.info.truc] === 'Phá' || a.info.thoTu) expect(a.verdict).toBe('avoid');
      expect(a.score).toBe(a.factors.reduce((s, f) => s + f.points, 0));
      if (clash) expect(a.blocked).toBe(true);
      expect(a.goodHours.some((h) => h.pillar.branch === 0)).toBe(false);
    }
  });
  it('gives both good and bad days in any season', () => {
    const v = findDays({ y: 2027, m: 1, d: 1 }, 365, 'wedding', []).map((a) => a.verdict);
    for (const k of ['good', 'fair', 'avoid']) expect(v.filter((x) => x === k).length).toBeGreaterThan(30);
  });
  it('warns about Kim lâu for the bride only', () => {
    const p = (gender: 'male' | 'female') => [{ label: ['x', 'x'] as const, lunarYear: 2004, gender }]; // nominal age 24 in 2027
    expect(yearWarnings('wedding', p('female'), 2027).some((w) => w[1].includes('Kim lâu'))).toBe(true);
    expect(yearWarnings('wedding', p('male'), 2027).some((w) => w[1].includes('Kim lâu'))).toBe(false);
  });
  it('treats Sâm as bad for weddings but good for openings', () => {
    let n = jdn(2027, 1, 1);
    while (MANSIONS[dayInfo(...(Object.values(fromJdn(n)) as [number, number, number])).mansion]![0] !== 'Sâm') n++;
    const { y, m, d } = fromJdn(n);
    const pts = (a: 'wedding' | 'opening') => assess(dayInfo(y, m, d), a).factors.find((f) => f.text[1].startsWith('Sao Sâm'))!.points;
    expect([pts('wedding'), pts('opening')]).toEqual([-1, 1]);
  });
});

describe('taboos of the year reach the days', () => {
  it('marks a day down when its year is a taboo year for the bride', () => {
    const day = dayInfo(2027, 5, 10);
    const bride = (lunarYear: number) => [{ label: ['x', 'x'] as const, lunarYear, gender: 'female' as const }] as never;
    const born = 1995; // 33 nominal in 2027: 33 % 9 = 6
    const a = assess(day, 'wedding', bride(born));
    expect(a.factors.some((f) => f.points === -3 && f.text[1].includes('Kim lâu'))).toBe(true);
  });
  it('never calls the first days of Tết good for a wedding', () => {
    for (const d of [6, 7, 8]) expect(assess(dayInfo(2027, 2, d), 'wedding').verdict).not.toBe('good');
  });
});
