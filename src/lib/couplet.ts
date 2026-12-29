/** Rules of a Vietnamese parallel couplet (câu đối): equal length, opposite tones, no word used on both sides in the same place. */
export const words = (s: string): string[] => s.normalize('NFC').replace(/[^\p{L}\p{M}\s-]/gu, ' ').split(/[\s-]+/).filter(Boolean);
/** Level tones (bằng) are the unmarked one and huyền; the other four are sharp (trắc). */
export const isLevel = (w: string): boolean => !/[\u0301\u0303\u0309\u0323]/.test(w.normalize('NFD'));

export interface Verdict { ok: boolean; count: [number, number]; /** Zero-based places where the tones should be opposite but are not. */ clash: number[]; endings: boolean; repeated: number[]; tones: [boolean[], boolean[]] }
/** Seven-word lines are checked at the 2nd, 4th, 6th and last word; other lengths at every even word and the last. */
export function check(top: string, bottom: string): Verdict {
  const [a, b] = [words(top), words(bottom)];
  const n = Math.min(a.length, b.length);
  const tones: [boolean[], boolean[]] = [a.map(isLevel), b.map(isLevel)];
  const places = a.length === b.length ? Array.from({ length: n }, (_, i) => i).filter((i) => i % 2 === 1 || i === n - 1) : [];
  const clash = places.filter((i) => tones[0][i] === tones[1][i]);
  const repeated = Array.from({ length: n }, (_, i) => i).filter((i) => a[i]!.toLowerCase() === b[i]!.toLowerCase());
  const endings = n > 0 && !tones[0].at(-1)! && tones[1].at(-1)!;
  return { ok: a.length === b.length && n >= 3 && !clash.length && !repeated.length && endings, count: [a.length, b.length], clash, endings, repeated, tones };
}
