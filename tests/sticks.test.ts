import { describe, expect, it } from 'vitest';
import { QUESTIONS, REPORT, VERDICTS, verdict } from '../src/data/goat';
import { STICKS, type StickMood } from '../src/data/sticks';
import { drawStick, tossKeo } from '../src/lib/sticks';

const MOODS: StickMood[] = ['serious', 'funny'];
const words = (l: string) => l.toLowerCase().normalize('NFC').replace(/[^\p{L}\s]/gu, '').trim().split(/\s+/);
const mark = (w: string) => /[\u0300\u0301\u0309\u0303\u0323]/.exec(w.normalize('NFD'))?.[0] ?? '';
/** Bằng (level) tones: no mark or huyền. */
const level = (w: string) => mark(w) === '' || mark(w) === '\u0300';
const rime = (w: string) => w.normalize('NFD').replace(/[\u0300\u0301\u0309\u0303\u0323]/g, '').normalize('NFC')
  .replace(/^(ngh|ng|nh|ch|gh|gi(?=[aăâeêoôơuưy])|kh|ph|th|tr|qu|[bcdđghklmnprstvx])/, '');
/** Rhymes accepted in lục bát beyond identical ones (vần thông). */
const NEAR = [['ong', 'ông'], ['ân', 'uân', 'ăn'], ['a', 'oa'], ['ua', 'ưa'], ['ương', 'ường'], ['au', 'âu'], ['ơi', 'ôi', 'ươi'], ['ay', 'ây'], ['ung', 'ưng'], ['iên', 'iêng'], ['uôn', 'uông'],
  ['ăm', 'âm'], ['an', 'ang', 'ăng', 'oan'], ['on', 'ôn'], ['em', 'êm'], ['ai', 'oai'], ['ên', 'êm'], ['i', 'y']];
const rhymes = (a: string, b: string) => rime(a) === rime(b) || NEAR.some((g) => g.includes(rime(a)) && g.includes(rime(b)));

describe('Fortune sticks', () => {
  it('keeps the lục bát metre: 6-8-6-8 syllables, tones and rhymes', () => {
    const faults: string[] = [];
    for (const m of MOODS) for (const x of STICKS[m]) {
      const v = x.verse.map(words);
      const bad = (why: string) => faults.push(`${m} ${x.n}: ${why}`);
      if (v.map((l) => l.length).join() !== '6,8,6,8') { bad(`syllables ${v.map((l) => l.length)}`); continue; }
      v.forEach((l, i) => {
        if (!level(l[1]!) || level(l[3]!) || !level(l[5]!) || (i % 2 && !level(l[7]!))) bad(`tones in "${x.verse[i]}"`);
        if (i % 2 && mark(l[5]!) === mark(l[7]!)) bad(`syllables 6 and 8 share a tone in "${x.verse[i]}"`);
      });
      for (const [a, b] of [[v[0]![5], v[1]![5]], [v[1]![7], v[2]![5]], [v[2]![5], v[3]![5]]] as [string, string][]) if (!rhymes(a, b)) bad(`${a} / ${b}`);
    }
    expect(faults).toEqual([]);
  });
  it('is complete, bilingual and not all good news', () => {
    for (const m of MOODS) {
      const all = STICKS[m];
      for (const x of all) {
        for (const t of [x.name, x.meaning, x.todo, x.avoid]) expect(t.every((s) => s?.length > 1), `${m} ${x.n}`).toBe(true);
        expect(['good', 'mixed', 'hard']).toContain(x.rank);
      }
      expect(all.filter((x) => x.rank === 'hard').length / all.length).toBeGreaterThanOrEqual(0.25);
      expect(new Set(all.map((x) => x.name[1])).size).toBe(all.length);
    }
    expect([STICKS.serious.length, STICKS.funny.length]).toEqual([24, 20]);
  });
  it('can draw every stick', () => {
    for (const m of MOODS) expect(STICKS[m].map((_, i) => drawStick(m, () => i).n)).toEqual(STICKS[m].map((x) => x.n));
  });
  it('gives moon blocks their real odds', () => {
    const got = [[0, 0], [0, 1], [1, 0], [1, 1]].map((p) => { const q = [...p]; return tossKeo(() => q.shift()!).answer; });
    expect(got).toEqual(['no', 'yes', 'yes', 'laugh']);
  });
});

describe('Master Goat', () => {
  it('has three replies per question and a verdict for any report', () => {
    for (const q of QUESTIONS) expect(new Set(q.answers.map((a) => a[1])).size).toBe(3);
    const worst = REPORT.reduce((s, r) => s + Math.max(...r.options.map((o) => o.sin)), 0);
    expect(VERDICTS.at(-1)!.max).toBe(worst);
    for (let i = 0; i <= worst; i++) expect(verdict(i)[0]).toContain('Verdict');
  });
});
