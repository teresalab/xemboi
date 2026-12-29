import { describe, expect, it } from 'vitest';
import { BRANCHES, STEMS } from '../src/lib/canchi';
import { type CompatPerson, type Purpose, branchRelations, compatibility, eightMansions, kua, lifeScore, stemScore } from '../src/lib/compat';

const rel = (a: string, b: string) => branchRelations(BRANCHES.indexOf(a as never), BRANCHES.indexOf(b as never));
const person = (y: number, m: number, d: number, gender: 'male' | 'female'): CompatPerson => ({ y, m, d, gender, zone: 'Asia/Ho_Chi_Minh' });
const PURPOSES: Purpose[] = ['love', 'marriage', 'business'];

describe('Compatibility', () => {
  it('knows the classic branch relations', () => {
    for (const p of ['Thân Tý', 'Tỵ Dậu', 'Dần Ngọ', 'Hợi Mão']) expect(rel(...(p.split(' ') as [string, string]))).toContain('tamHop');
    for (const p of ['Tý Sửu', 'Dần Hợi', 'Mão Tuất', 'Thìn Dậu', 'Tỵ Thân', 'Ngọ Mùi']) expect(rel(...(p.split(' ') as [string, string]))).toContain('lucHop');
    for (const p of ['Tý Ngọ', 'Sửu Mùi', 'Dần Thân', 'Mão Dậu', 'Thìn Tuất', 'Tỵ Hợi']) expect(rel(...(p.split(' ') as [string, string]))).toContain('xung');
    for (const p of ['Tý Mùi', 'Sửu Ngọ', 'Dần Tỵ', 'Mão Thìn', 'Thân Hợi', 'Dậu Tuất']) expect(rel(...(p.split(' ') as [string, string]))).toContain('hai');
    expect(rel('Tý', 'Mão')).toEqual(['hinh', 'tuHanhXung']);
    expect(rel('Tý', 'Dần')).toEqual(['neutral']);
  });
  it('is symmetrical for branches, stems and life paths', () => {
    for (let a = 0; a < 12; a++) for (let b = 0; b < 12; b++) expect(branchRelations(a, b)).toEqual(branchRelations(b, a));
    for (let a = 0; a < 10; a++) for (let b = 0; b < 10; b++) expect(stemScore(a, b).score).toBe(stemScore(b, a).score);
    for (let a = 1; a < 10; a++) for (let b = 1; b < 10; b++) expect(lifeScore(a, b)).toEqual(lifeScore(b, a));
  });
  it('knows combining and clashing stems', () => {
    const st = (a: string, b: string) => stemScore(STEMS.indexOf(a as never), STEMS.indexOf(b as never)).score;
    for (const p of ['Giáp Kỷ', 'Ất Canh', 'Bính Tân', 'Đinh Nhâm', 'Mậu Quý']) expect(st(...(p.split(' ') as [string, string]))).toBe(2);
    for (const p of ['Giáp Canh', 'Ất Tân', 'Bính Nhâm', 'Đinh Quý', 'Giáp Mậu']) expect(st(...(p.split(' ') as [string, string]))).toBe(-2);
  });
  it('computes cung phi from the standard table', () => {
    expect([kua(1990, 'male'), kua(1990, 'female'), kua(1988, 'male'), kua(1988, 'female'), kua(1995, 'male'), kua(1995, 'female'), kua(2000, 'male'), kua(2000, 'female')]).toEqual([1, 8, 3, 3, 2, 1, 9, 6]);
  });
  it('matches the Eight Mansions table for Khảm and Càn', () => {
    expect([4, 9, 3, 1, 7, 6, 8, 2].map((k) => eightMansions(1, k).name)).toEqual(['Sinh khí', 'Diên niên', 'Thiên y', 'Phục vị', 'Họa hại', 'Lục sát', 'Ngũ quỷ', 'Tuyệt mệnh']);
    expect([7, 2, 8, 6, 4, 1, 3, 9].map((k) => eightMansions(6, k).name)).toEqual(['Sinh khí', 'Diên niên', 'Thiên y', 'Phục vị', 'Họa hại', 'Lục sát', 'Ngũ quỷ', 'Tuyệt mệnh']);
  });
  it('uses the lunar year for people born before Tết', () => {
    // 20 January 1990 is still Kỷ Tỵ.
    const r = compatibility(person(1990, 1, 20, 'male'), person(1990, 6, 1, 'female'), 'marriage');
    expect(r.factors.find((f) => f.key === 'branch')!.detail[1]).toContain('Tỵ – Ngọ');
  });
  it('gives the same score in either order and stays within 0-100', () => {
    const seen: number[] = [];
    for (let i = 0; i < 150; i++) {
      const a = person(1960 + (i % 45), 1 + (i % 12), 1 + (i % 28), i % 2 ? 'male' : 'female');
      const b = person(1962 + ((i * 7) % 43), 1 + ((i * 5) % 12), 1 + ((i * 3) % 28), i % 2 ? 'female' : 'male');
      for (const p of PURPOSES) {
        const x = compatibility(a, b, p);
        expect(compatibility(b, a, p).percent).toBe(x.percent);
        expect(x.percent).toBeGreaterThanOrEqual(0);
        expect(x.percent).toBeLessThanOrEqual(100);
        expect(x.advice.length).toBeGreaterThan(0);
        seen.push(x.percent);
      }
    }
    // Honest spread: the average is near neutral and bad matches do occur.
    const mean = seen.reduce((s, x) => s + x, 0) / seen.length;
    expect(mean).toBeGreaterThan(40);
    expect(mean).toBeLessThan(62);
    expect(Math.min(...seen)).toBeLessThan(30);
  });
  it('counts cung phi for marriage only', () => {
    const keys = (p: Purpose) => compatibility(person(1990, 5, 5, 'male'), person(1992, 5, 5, 'female'), p).factors.map((f) => f.key);
    expect(PURPOSES.map((p) => keys(p).includes('kua'))).toEqual([false, true, false]);
  });
});
