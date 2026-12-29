import { describe, expect, it } from 'vitest';
import { BONE, boneReading, weigh } from '../src/data/bone';
import { boneWeight, lighterThan } from '../src/lib/bone';
import { solarToLunar } from '../src/lib/lunar';
import { yearPillar } from '../src/lib/canchi';
import { yearStar } from '../src/lib/yearstar';

const at = (y: number, m: number, d: number, hourBranch: number) => { const l = solarToLunar(y, m, d); return boneWeight({ year: yearPillar(l.year), month: l.month, day: l.day, hourBranch }); };

describe('Sao hạn', () => {
  it('matches the published 2027 table for people born 1985 to 1995', () => {
    const table = `1985 Kế Đô/Địa Võng Thái Dương/Địa Võng
1986 Vân Hớn/Thiên La La Hầu/Diêm Vương
1987 Thái Dương/Toán Tận Thổ Tú/Huỳnh Tuyền
1988 Thái Bạch/Thiên Tinh Thái Âm/Tam Kheo
1989 Thủy Diệu/Thiên Tinh Mộc Đức/Tam Kheo
1990 Thổ Tú/Ngũ Mộ Vân Hớn/Ngũ Mộ
1991 La Hầu/Tam Kheo Kế Đô/Thiên Tinh
1992 Mộc Đức/Huỳnh Tuyền Thủy Diệu/Toán Tận
1993 Thái Âm/Diêm Vương Thái Bạch/Thiên La
1994 Kế Đô/Địa Võng Thái Dương/Địa Võng
1995 Vân Hớn/Thiên La La Hầu/Diêm Vương`;
    for (const row of table.split('\n')) {
      const y = Number(row.slice(0, 4));
      const say = (g: 'male' | 'female') => { const s = yearStar(2028 - y, g)!; return `${s.star}/${s.trial}`; };
      expect(`${y} ${say('male')} ${say('female')}`).toBe(row);
    }
  });
  it('starts at ten and covers every later age', () => {
    expect(yearStar(9, 'male')).toBeNull();
    expect(yearStar(10, 'male')).toEqual({ star: 'La Hầu', trial: 'Huỳnh Tuyền' });
    expect(yearStar(10, 'female')).toEqual({ star: 'Kế Đô', trial: 'Toán Tận' });
    for (let a = 10; a <= 120; a++) for (const g of ['male', 'female'] as const) { const s = yearStar(a, g)!; expect(s.star && s.trial).toBeTruthy(); }
  });
});

describe('Cân lượng', () => {
  it('adds up year, month, day and hour', () => {
    // 24/9/2000 = 27/8 Canh Thìn, giờ Tý.
    expect(at(2000, 9, 24, 0)).toEqual({ year: 12, month: 15, day: 7, hour: 16, total: 50, chinese: 50 });
    // Giáp Tý, first month, first day, giờ Tý: 3 lượng 9.
    expect(at(1984, 2, 2, 0).total).toBe(39);
  });
  it('changes year at Tết and shows where the Chinese table differs', () => {
    expect(at(1984, 2, 1, 0).year).toBe(7); // still Quý Hợi
    expect(at(1973, 6, 1, 0)).toMatchObject({ year: 5 });
    expect(at(1973, 6, 1, 0).chinese - at(1973, 6, 1, 0).total).toBe(2);
  });
  it('has a reading for every weight that can happen', () => {
    expect(BONE).toHaveLength(51);
    for (let b = 0; b < 60; b++) for (let m = 1; m <= 12; m++) for (let d = 1; d <= 30; d++) for (const h of [0, 1]) {
      const r = boneReading(boneWeight({ year: yearPillar(1984 + b), month: m, day: d, hourBranch: h }).total);
      if (!r?.text[0] || !r.text[1] || !r.tone) throw new Error(`${b} ${m} ${d}`);
    }
    expect([lighterThan(21), lighterThan(71)]).toEqual([0, 100]);
    expect([weigh(50)[1], weigh(39)[1], weigh(5)[1]]).toEqual(['5 lượng', '3 lượng 9 chỉ', '5 chỉ']);
  });
});
