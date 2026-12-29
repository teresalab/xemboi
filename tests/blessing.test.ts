import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BLESSINGS } from '../src/data/blessings';
import { READY } from '../src/data/words';

describe('Xin chữ', () => {
  it('has a painting for every word on offer, and words in both languages', () => {
    for (const id of READY) { expect(BLESSINGS.some((b) => id === `${b.id}-duc` || id === `${b.id}-thanh`), id).toBe(true); expect(existsSync(`public/art/chu/${id}.webp`), id).toBe(true); }
    expect(new Set(BLESSINGS.map((b) => b.id)).size).toBe(BLESSINGS.length);
    for (const b of BLESSINGS) for (const t of [b.meaning, b.says.duc, b.says.thanh]) { expect(t[0].length).toBeGreaterThan(15); expect(t[1].length).toBeGreaterThan(15); }
  });
});
