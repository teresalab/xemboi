import { describe, expect, it } from 'vitest';
import { COUPLETS, THEMES } from '../src/data/couplets';
import { check, isLevel, words } from '../src/lib/couplet';

describe('Couplets', () => {
  it('tells level tones from sharp ones', () => {
    expect(['xuân', 'về', 'Tết', 'đỏ', 'mỡ', 'lộc', 'được', 'người'].map(isLevel)).toEqual([true, true, false, false, false, false, false, true]);
    expect(words('Thịt mỡ, dưa hành!')).toEqual(['Thịt', 'mỡ', 'dưa', 'hành']);
  });
  it('every couplet follows the rules and has four words for the board', () => {
    const bad = COUPLETS.filter((c) => !check(c.top, c.bottom).ok || words(c.top).length !== 7 || words(c.board).length !== 4 || !c.english);
    expect(bad.map((c) => [c.top, c.bottom, c.board, JSON.stringify(check(c.top, c.bottom))])).toEqual([]);
    expect(new Set(COUPLETS.map((c) => c.top)).size).toBe(COUPLETS.length);
    for (const [t] of THEMES) if (t !== 'old') for (const m of ['serious', 'funny']) expect(COUPLETS.filter((c) => c.theme === t && c.mood === m)).toHaveLength(3);
  });
  it('points at what is wrong in a visitor’s own couplet', () => {
    expect(check('Tết đến nhà nhà vui đón tết', 'Xuân về ngõ ngõ rộn mừng xuân')).toMatchObject({ ok: true });
    expect(check('Một hai ba bốn', 'Năm sáu bảy')).toMatchObject({ ok: false, count: [4, 3] });
    expect(check('Tết đến người vui cười', 'Xuân đến lòng thương mến')).toMatchObject({ ok: false, endings: false, repeated: [1] });
  });
  it('marks the two pairs of the test script the right way', () => {
    expect(check('Xuân về trước ngõ hoa đua nở', 'Tết đến trong nhà tiếng nói vui').ok).toBe(true);
    expect(check('Xuân về trước ngõ hoa đua nở', 'Khách đến đầy sân tiếng cười vang')).toMatchObject({ ok: false, clash: [5], endings: true });
    expect(check('Xuân về trước ngõ hoa đua 🌸🌸🌸 nở', 'Tết đến trong nhà tiếng nói 🎉 vui thật').count).toEqual([7, 8]);
  });
});
