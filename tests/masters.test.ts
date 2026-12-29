import { describe, expect, it } from 'vitest';
import { ASKS, TOPICS } from '../src/data/asks';
import { AREAS, BANTER, DONE, TROUBLES } from '../src/data/troubles';
import { FINALES, PATTER, TEASES, fill } from '../src/data/trickshow';
import { TRICK_SIZE, deal, fresh, gather, possible } from '../src/lib/trick';

describe('Card trick', () => {
  it('finds every one of the 21 cards after three honest answers, eleventh in the pack', () => {
    for (let secret = 0; secret < TRICK_SIZE; secret++) {
      let pack = Array.from({ length: TRICK_SIZE }, (_, i) => i);
      const chosen: number[][] = [];
      for (let k = 0; k < 3; k++) { const piles = deal(pack); const p = piles.findIndex((x) => x.includes(secret)); chosen.push(piles[p]!); pack = gather(piles, p); }
      expect(possible(chosen)).toEqual([secret]);
      expect(pack[10]).toBe(secret);
    }
  });
  it('never names two cards, and names none for 6 of the 27 ways to answer', () => {
    let none = 0;
    for (let a = 0; a < 27; a++) {
      let pack = Array.from({ length: TRICK_SIZE }, (_, i) => i);
      const chosen = [a % 3, Math.floor(a / 3) % 3, Math.floor(a / 9)].map((p) => { const piles = deal(pack); pack = gather(piles, p); return piles[p]!; });
      expect(possible(chosen).length).toBeLessThanOrEqual(1);
      if (!possible(chosen).length) none++;
    }
    expect(none).toBe(6);
  });
});

describe('Card trick patter', () => {
  it('is complete, lets both masters lose, and always names the right card', () => {
    expect([PATTER.length, FINALES.length, TEASES.length]).toEqual([4, 12, 22]);
    expect(new Set(FINALES.map((f) => f.loser)).size).toBe(2);
    for (const f of FINALES) {
      for (const t of [...f.setup, f.excuse, f.reveal, f.last]) { expect(t?.length, f.setup[0][1]).toBe(2); expect(t.every((s) => s.length > 5)).toBe(true); }
      expect(fill(f.reveal, ['The Sun', 'Mặt Trời'])).toEqual([expect.stringContaining('The Sun'), expect.stringContaining('Mặt Trời')]);
    }
    for (const t of TEASES) expect(t).toHaveLength(2);
  });
});

describe('Ask the two masters', () => {
  it('has five complete troubles per subject in both languages', () => {
    for (const [a] of AREAS) expect(TROUBLES.filter((x) => x.area === a).length, a).toBe(5);
    for (const x of TROUBLES) for (const t of [x.name, x.weight, x.thanh, x.offer, x.duc]) { expect(t.length, x.name[1]).toBe(2); expect(t.every((s) => s.length > 5)).toBe(true); }
    for (const [a, b] of [...BANTER, ...DONE]) expect([...a, ...b].every((s) => s.length > 5)).toBe(true);
    expect(new Set(TROUBLES.map((x) => x.name[1])).size).toBe(TROUBLES.length);
  });
  it('goes round all the troubles before repeating one', () => {
    const [all, seen] = [[0, 1, 2, 3, 4], [] as number[]];
    for (let i = 0; i < 5; i++) seen.push(fresh(all, seen));
    expect([...seen].sort()).toEqual(all);
    expect(fresh(all, seen)).not.toBe(seen.at(-1));
  });
  it('has five questions per topic, each a full exchange in both languages', () => {
    for (const [t] of TOPICS) expect(ASKS.filter((x) => x.topic === t).length, t).toBe(5);
    for (const x of ASKS) for (const t of [x.q, ...x.turns, x.title, x.answer]) { expect(t?.length, x.q[1]).toBe(2); expect(t.every((s) => s.length > 3), x.q[1]).toBe(true); }
    for (const pick of [(x: typeof ASKS[number]) => x.q[1], (x: typeof ASKS[number]) => x.title[1], (x: typeof ASKS[number]) => x.title[0]]) expect(new Set(ASKS.map(pick)).size).toBe(ASKS.length);
  });
});
