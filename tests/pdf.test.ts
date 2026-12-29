import { describe, expect, it } from 'vitest';
import { imagePdf, pageBreak } from '../src/lib/pdf';

describe('PDF of a reading', () => {
  it('never cuts through a line, unless the block is taller than a page', () => {
    expect(pageBreak(0, 100, [[0, 20], [90, 110], [85, 95]])).toBe(85);
    expect(pageBreak(0, 100, [[0, 20], [90, 100]])).toBe(100);
    expect(pageBreak(0, 100, [[10, 400]])).toBe(100);
  });
  it('writes offsets that point at each object', () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
    const bytes = imagePdf([{ jpeg, width: 1240, height: 1754 }, { jpeg, width: 1240, height: 1754 }], 'Lá số');
    const text = new TextDecoder('latin1').decode(bytes);
    const start = Number(/startxref\n(\d+)/.exec(text)![1]);
    expect(text.slice(start, start + 4)).toBe('xref');
    const rows = [...text.slice(start).matchAll(/(\d{10}) 00000 n/g)].map((m) => Number(m[1]));
    expect(rows).toHaveLength(9);
    rows.forEach((o, i) => { expect(text.slice(o, o + 8)).toContain(`${i + 1} 0 obj`); });
    expect(text).toContain('/Count 2');
    expect(text).toContain('/MediaBox [0 0 595 842]');
  });
});
