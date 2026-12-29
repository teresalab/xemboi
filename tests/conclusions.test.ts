import { describe, expect, it } from 'vitest';
import { type Conclusion, STICK_END, chartConclusion, hexConclusion, matchConclusion, moleConclusion, numberConclusion, photoConclusion, skyConclusion, tarotConclusion } from '../src/data/conclusions';
import { FEATURES, type PhotoKind } from '../src/data/features';
import { HEXAGRAMS } from '../src/data/hexagrams';
import { MOLE_ZONES } from '../src/data/moles';
import { NUMBERS } from '../src/data/numerology';
import { PALACE_INFO, readPalace } from '../src/data/tuvi';
import { SIGNS } from '../src/lib/astro';
import { SPREADS, type SpreadId, draw, isHard } from '../src/lib/tarot';
import { PALACES, periods, tuVi } from '../src/lib/tuvi';

function sound(c: Conclusion | null) {
  expect(c).not.toBeNull();
  for (const t of [...c!.lines, c!.todo]) for (const s of t) {
    expect(s.length).toBeGreaterThan(10);
    expect(s).toMatch(/[.!]$/);
    expect(s).not.toMatch(/undefined|NaN|null|\.\.| {2}/);
  }
}
const TONES = ['good', 'mixed', 'hard'] as const;

describe('conclusions', () => {
  it.each(['palm', 'face'] as PhotoKind[])('%s: every option counts, in any mix', (kind) => {
    const fs = FEATURES[kind];
    // Every pair of options from two different features, so an option without traits would show up as null.
    for (const f of fs) for (const g of fs) if (f !== g) for (const a of f.options) for (const b of g.options) sound(photoConclusion(kind, { [f.id]: a.id, [g.id]: b.id }));
    for (let i = 0; i < 200; i++) sound(photoConclusion(kind, Object.fromEntries(fs.map((f, k) => [f.id, f.options[(i * (k + 3) + k) % f.options.length]!.id]))));
    expect(photoConclusion(kind, { [fs[0]!.id]: fs[0]!.options[0]!.id })).toBeNull();
  });
  it('names the features that repeat and those that disagree', () => {
    const c = photoConclusion('palm', { hand: 'water', heart: 'index', head: 'straight', life: 'wide', fate: 'clear' })!;
    const vi = c.lines.map((x) => x[1]).join(' ');
    expect(vi).toContain('đường tâm đạo');
    expect(vi).toMatch(/đường trí đạo.*dáng bàn tay/);
  });
  it('covers moles, matches, numbers, sticks and hexagrams', () => {
    for (const a of MOLE_ZONES) { sound(moleConclusion([a])); for (const b of MOLE_ZONES) sound(moleConclusion([a, b])); }
    for (const p of ['love', 'marriage', 'business'] as const) for (let n = 0; n <= 100; n += 5) for (const s of [-2, 0, 2]) sound(matchConclusion(p, n, [{ title: ['Signs', 'Cung'], score: s }]));
    const keys = Object.keys(NUMBERS).map(Number);
    for (const a of keys) for (const b of keys) for (let y = 1; y < 10; y++) { sound(numberConclusion([a, 1], NUMBERS, 2026, y)); sound(numberConclusion([a, 1, b, a, b], NUMBERS, 2026, y)); }
    for (const mood of ['serious', 'funny'] as const) for (const t of TONES) expect(STICK_END[mood][t][1]).toMatch(/[.]$/);
    for (const a of HEXAGRAMS) { sound(hexConclusion(a, null, 0)); for (const b of HEXAGRAMS) sound(hexConclusion(a, b, 3)); }
  });
  it('covers charts and cards', () => {
    for (let i = 0; i < 300; i++) {
      const c = tuVi({ y: 1940 + (i % 85), m: 1 + (i % 12), d: 1 + ((i * 5) % 28), h: (i * 2) % 24, mi: 0 }, 'Etc/GMT-7', i % 2 ? 'male' : 'female');
      const now = periods(c, 2026);
      sound(chartConclusion({ tones: c.palaces.map((p) => readPalace(c, p).tone), best: PALACES[i % 12]!, worst: PALACES[(i + 5) % 12]!, topics: PALACE_INFO, decade: now.decade && readPalace(c, now.decade).tone, year: readPalace(c, now.minor).tone, of: 2027 }));
    }
    for (let a = 0; a < 12; a++) for (let b = -1; b < 12; b++) sound(skyConclusion({ sun: a, moon: b < 0 ? null : b, signs: SIGNS, elements: [a % 4, 3, b + 1, 2], easy: a % 3, tense: (b + 1) % 3 }));
    for (const s of Object.keys(SPREADS) as SpreadId[]) for (let i = 0; i < 300; i++) sound(tarotConclusion(draw(s).map((c) => ({ suit: c.card.suit, name: c.card.name, hard: isHard(c) })), s));
  });
});
