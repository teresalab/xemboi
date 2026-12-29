import { describe, expect, it } from 'vitest';
import { HEXAGRAMS } from '../src/data/hexagrams';
import { DECK } from '../src/data/tarot';
import { type Line, castLine, kingWen, read } from '../src/lib/iching';
import { cryptoRng, shuffle } from '../src/lib/random';
import { existsSync } from 'node:fs';
import { depth } from '../src/data/tarotdeep';
import { REVERSED } from '../src/data/tarotrev';
import { STICK_TOPICS } from '../src/data/stickdeep';
import { STICKS } from '../src/data/sticks';
import { SPREADS, type SpreadId, cardOfDay, draw, isHard, overview, quintessence, shuffled } from '../src/lib/tarot';

const bitsOf = (n: number) => Array.from({ length: 64 }, (_, b) => b).find((b) => kingWen(b) === n)!;

describe('I Ching', () => {
  it('uses each number once', () => expect(new Set(Array.from({ length: 64 }, (_, b) => kingWen(b))).size).toBe(64));
  it('agrees with the trigrams spelled out in the Vietnamese names', () => {
    // "Thủy Lôi Truân" is Water (upper) over Thunder (lower); "Thuần X" doubles one trigram.
    const image: Record<string, number> = { Địa: 0, Lôi: 1, Thủy: 2, Trạch: 3, Sơn: 4, Hỏa: 5, Phong: 6, Thiên: 7 };
    const pure: Record<string, number> = { Khôn: 0, Chấn: 1, Khảm: 2, Đoài: 3, Cấn: 4, Ly: 5, Tốn: 6, Càn: 7 };
    for (const x of HEXAGRAMS) {
      const [a, b] = x.name[1].split(' ') as [string, string];
      const [upper, lower] = a === 'Thuần' ? [pure[b]!, pure[b]!] : [image[a]!, image[b]!];
      expect(kingWen((upper << 3) | lower), x.name[1]).toBe(x.n);
    }
  });
  it('pairs hexagrams by inversion, or by opposition when symmetrical', () => {
    for (let n = 1; n < 64; n += 2) {
      const a = bitsOf(n);
      const flipped = [0, 1, 2, 3, 4, 5].reduce((s, i) => s | (((a >> i) & 1) << (5 - i)), 0);
      expect(bitsOf(n + 1)).toBe(flipped === a ? a ^ 63 : flipped);
    }
  });
  it('reads a cast with one moving line', () => {
    // All young yang except old yang at the bottom: Càn (1) changes to Cấu (44).
    const r = read([9, 7, 7, 7, 7, 7]);
    expect([r.primary.n, r.changed?.n, r.moving, r.nuclear.n]).toEqual([1, 44, [1], 1]);
    // Thủy Lôi Truân: nuclear hexagram is Bác (23).
    expect(read([7, 8, 8, 8, 7, 8]).primary.n).toBe(3);
    expect(read([7, 8, 8, 8, 7, 8]).nuclear.n).toBe(23);
    expect(read([7, 8, 8, 8, 7, 8]).changed).toBeNull();
    expect(read([6, 6, 6, 6, 6, 6]).changed?.n).toBe(1);
  });
  it('has the exact odds of three coins', () => {
    const count: Record<number, number> = {};
    for (let k = 0; k < 8; k++) { const bits = [k & 1, (k >> 1) & 1, k >> 2]; const l = castLine(() => bits.pop()!); count[l] = (count[l] ?? 0) + 1; }
    expect(count).toEqual({ 6: 1, 7: 3, 8: 3, 9: 1 });
  });
  it('explains any number of moving lines', () => {
    for (let n = 0; n <= 6; n++) expect(read(Array.from({ length: 6 }, (_, i): Line => (i < n ? 9 : 7))).focus[0].length).toBeGreaterThan(20);
  });
  it('is not all good news', () => {
    const c = (o: string) => HEXAGRAMS.filter((x) => x.omen === o).length;
    expect(HEXAGRAMS.map((x) => x.n)).toEqual(Array.from({ length: 64 }, (_, i) => i + 1));
    expect(c('hard')).toBeGreaterThanOrEqual(12);
    expect(c('good')).toBeLessThan(32);
    expect(HEXAGRAMS[0]!.symbol).toBe('䷀');
    expect(HEXAGRAMS[63]!.symbol).toBe('䷿');
  });
});

describe('Tarot', () => {
  it('has 78 distinct, complete cards', () => {
    expect(DECK).toHaveLength(78);
    expect(new Set(DECK.map((c) => c.name[0])).size).toBe(78);
    expect(DECK.filter((c) => c.suit === 'major')).toHaveLength(22);
    for (const c of DECK) for (const t of [...c.name, ...c.upright, ...c.reversed]) expect(t?.length, c.name[0]).toBeGreaterThan(1);
    expect(DECK.find((c) => c.name[0] === 'Three of Swords')?.upright[0]).toContain('Heartbreak');
  });
  it('deals the right number without repeats', () => {
    for (const k of Object.keys(SPREADS) as SpreadId[]) for (let i = 0; i < 50; i++) {
      const cards = draw(k);
      expect(cards).toHaveLength(SPREADS[k].slots.length);
      expect(new Set(cards.map((c) => c.card.id)).size).toBe(cards.length);
      expect(overview(cards).length).toBeGreaterThan(0);
    }
  });
  it('has a picture and a full reading for every card', () => {
    for (const c of DECK) {
      expect(existsSync(`public/art/deck/${c.id}.webp`), c.name[0]).toBe(true);
      const d = depth(c);
      for (const t of [d.scene, d.love, d.work, d.ask]) for (const text of t) expect(text?.length, c.name[0]).toBeGreaterThan(10);
    }
    expect(new Set(DECK.map((c) => depth(c).ask[0])).size).toBe(78);
    expect(new Set(shuffled().map((c) => c.card.id)).size).toBe(78);
  });
  it('adds up the card underneath', () => {
    const by = (...names: string[]) => names.map((n) => ({ card: DECK.find((c) => c.name[0] === n)!, reversed: false }));
    expect(quintessence(by('The Sun', 'Two of Cups', 'King of Wands')).name[0]).toBe('The World'); // 19 + 2 + 0
    expect(quintessence(by('The World', 'The Sun', 'Ten of Cups')).name[0]).toBe('The Hierophant'); // 50 is over 21, so 5 + 0
    expect(quintessence(by('Page of Cups', 'King of Wands')).name[0]).toBe('The Fool');
    expect(overview(by('The Tower', 'The Star', 'The Fool')).some((t) => t[0].startsWith('The Tower with The Star'))).toBe(true);
  });
  it('spreads the card of the day over the deck', () => {
    const seen = new Set<number>();
    for (let y = 2026; y < 2030; y++) for (let m = 1; m <= 12; m++) for (let d = 1; d <= 28; d++) seen.add(cardOfDay(y, m, d).id);
    expect(seen.size).toBeGreaterThan(74);
    expect(cardOfDay(2027, 2, 6)).toBe(cardOfDay(2027, 2, 6));
  });
  it('turns a hard card softer when reversed', () => {
    const tower = DECK.find((c) => c.name[0] === 'The Tower')!;
    const sun = DECK.find((c) => c.name[0] === 'The Sun')!;
    expect([isHard({ card: tower, reversed: false }), isHard({ card: tower, reversed: true }), isHard({ card: sun, reversed: false }), isHard({ card: sun, reversed: true })]).toEqual([true, false, false, true]);
  });
  it('shuffles evenly', () => {
    const N = 24000;
    const first = [0, 0, 0, 0, 0, 0];
    for (let i = 0; i < N; i++) first[shuffle([0, 1, 2, 3, 4, 5])[0]!]!++;
    // 5 degrees of freedom: a fair shuffle exceeds 35 about once in 700,000 runs.
    expect(first.reduce((s, c) => s + (c - N / 6) ** 2 / (N / 6), 0)).toBeLessThan(35);
    for (let i = 0; i < 500; i++) expect(cryptoRng(3)).toBeLessThan(3);
  });
});

describe('Fortune stick topics', () => {
  it('covers love, work and money for every serious stick', () => {
    expect(STICK_TOPICS).toHaveLength(STICKS.serious.length);
    for (const s of STICK_TOPICS) for (const t of [s.love, s.work, s.money]) for (const x of t) expect(x?.length).toBeGreaterThan(5);
    expect(STICKS.serious.map((s) => s.n)).toEqual(STICKS.serious.map((_, i) => i + 1));
  });
});

describe('reversed cards', () => {
  it('have their own love and work lines, all different from the upright ones', () => {
    expect(REVERSED).toHaveLength(78);
    const all = REVERSED.flatMap((r) => [...r.love, ...r.work]);
    expect(new Set(all).size).toBe(312);
    for (const x of all) expect(x).toMatch(/^\S.{25,}[.?!]$/);
    DECK.forEach((c, i) => { expect(REVERSED[i]!.love[0]).not.toBe(depth(c).love[0]); });
  });
});
