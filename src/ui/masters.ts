/** The two masters talking, one speech bubble at a time. */
import type { T } from '../i18n';
import { type Child, h } from './dom';

export type Who = 'thanh' | 'duc';
export const MASTER: Record<Who, T> = { duc: ['Master Claude', 'Thầy Cao Lỗ Đức'], thanh: ['Master GPT', 'Thầy Gia Phú Thành'] };
export const says = (who: Who, ...text: Child[]) => h('div', { class: `say ${who}` }, h('span', { class: 'face', 'aria-hidden': 'true' }), h('blockquote', {}, h('b', {}, MASTER[who]), h('p', {}, ...text)));
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Adds the lines one after another, slow enough to read, then calls `end`. Stops when the visitor has left. */
export function perform(box: HTMLElement, turns: readonly (readonly [Who, Child])[], end: () => void): void {
  let i = 0;
  const next = () => {
    if (i && !box.isConnected) return;
    if (i === turns.length) { end(); return; }
    const [who, text] = turns[i++]!;
    const el = says(who, text);
    box.append(el);
    if (calm()) { next(); return; }
    const low = el.getBoundingClientRect().bottom - innerHeight + 24;
    if (low > 0 && low < innerHeight) scrollBy({ top: low, behavior: 'smooth' });
    setTimeout(next, Math.min(2600, 700 + el.textContent!.length * 14));
  };
  next();
}
