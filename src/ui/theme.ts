/** Paper by day, night sky by night. Follows the device until someone picks the other one. */
import { h, s } from './dom';

const KEY = 'xemboi.theme';
const system = matchMedia('(prefers-color-scheme: dark)');
const root = document.documentElement;
export const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : system.matches);

/** A <source> cannot see the switch, only the device, so its media is rewritten here. */
export const nightMedia = (base = '') => (isDark() ? base || 'all' : 'not all');
let label = () => {};
function refresh() {
  for (const m of document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]')) m.content = isDark() ? '#0b1730' : '#f8f4ea';
  for (const x of document.querySelectorAll<HTMLSourceElement>('source[data-night]')) x.media = nightMedia(x.dataset.night);
  label();
}
system.addEventListener('change', refresh);
refresh();

export function themeButton(vi: boolean): HTMLElement {
  const b = h('button', { type: 'button', class: 'sky', onclick: () => {
    const next = isDark() ? 'light' : 'dark';
    // Back to what the device shows: forget the choice, so day and night follow the device again.
    const same = (next === 'dark') === system.matches;
    if (same) delete root.dataset.theme; else root.dataset.theme = next;
    try { if (same) localStorage.removeItem(KEY); else localStorage.setItem(KEY, next); } catch { /* private mode: until the page closes */ }
    refresh();
  } }, s('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
    s('g', { class: 'sun' }, s('circle', { cx: 12, cy: 12, r: 4.6 }), s('path', { d: 'M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.9 1.9M17.2 17.2l1.9 1.9M4.9 19.1l1.9-1.9M17.2 6.8l1.9-1.9' })),
    s('path', { class: 'moon', d: 'M19.5 14.6A8.2 8.2 0 0 1 9.4 4.5a8.2 8.2 0 1 0 10.1 10.1z' })));
  label = () => { const t = isDark() ? (vi ? 'Đổi sang nền sáng' : 'Switch to the light background') : vi ? 'Đổi sang nền trời đêm' : 'Switch to the night sky'; b.setAttribute('aria-label', t); b.title = t; };
  label();
  return b;
}
