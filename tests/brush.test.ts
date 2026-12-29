import { describe, expect, it } from 'vitest';
import { pace, strokes } from '../src/lib/brush';

const draw = (w: number, h: number, inked: (x: number, y: number) => boolean) => Uint8Array.from({ length: w * h }, (_, i) => (inked(i % w, Math.floor(i / w)) ? 1 : 0));
describe('Brush path', () => {
  it('follows a bar from left to right as one stroke of the right width', () => {
    const all = strokes(draw(60, 20, (x, y) => x > 5 && x < 54 && y > 5 && y < 13), 60, 20);
    expect(all).toHaveLength(1);
    expect(all[0]![0]!.x).toBeLessThan(all[0]!.at(-1)!.x);
    expect(Math.max(...all[0]!.map((d) => d.r))).toBe(4);
  });
  it('writes letters first and the mark above them last, and the top word before the bottom one', () => {
    const one = strokes(draw(60, 40, (x, y) => (y > 24 && y < 32 && x > 4 && x < 55) || (y > 4 && y < 9 && x > 10 && x < 20)), 60, 40);
    expect(one.map((s) => s[0]!.y > 20)).toEqual([true, false]);
    const two = strokes(draw(60, 60, (x, y) => (y > 8 && y < 16 && x > 20 && x < 56) || (y > 40 && y < 48 && x > 4 && x < 55)), 60, 60, 2);
    expect(two.map((s) => s[0]!.y > 30)).toEqual([false, true]);
  });
  it('spreads the time over all dots', () => {
    const all = strokes(draw(60, 20, (x, y) => x > 5 && x < 54 && y > 5 && y < 13), 60, 20);
    expect(pace(all).flat().reduce((a, b) => a + b, 0)).toBeCloseTo(1);
    expect(strokes(draw(10, 10, () => false), 10, 10)).toEqual([]);
  });
});
