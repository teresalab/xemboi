import type { Hexagram } from '../../data/hexagrams';
import { LINE_MEANING, type Line, TRIGRAMS, castLine, read } from '../../lib/iching';
import { type T, tr } from '../../i18n';
import { hexConclusion } from '../../data/conclusions';
import { badge, button, conclude, h, note, reveal, s, section } from '../dom';
import { FOOT, shareButton } from '../share';

let lines: Line[] = [];
const KIND: Record<Line, T> = { 6: ['old yin, changes', 'lão âm, động'], 7: ['young yang', 'thiếu dương'], 8: ['young yin', 'thiếu âm'], 9: ['old yang, changes', 'lão dương, động'] };
const bar = (l: Line) => h('div', { class: `yao ${l % 2 ? 'yang' : 'yin'}${l === 6 || l === 9 ? ' moving' : ''}` }, h('i', {}), l % 2 ? '' : h('i', {}));
/** The three coins of one toss: a head counts 3, a tail 2. */
const coins = (l: Line) => h('div', { class: 'coins', 'aria-hidden': 'true' }, [0, 1, 2].map((i) => { const head = i < l - 6; return s('svg', { viewBox: '0 0 60 60', class: `coin${head ? ' head' : ''}`, style: `--i:${i}` },
  s('circle', { cx: 30, cy: 30, r: 27 }), s('circle', { cx: 30, cy: 30, r: 22, class: 'rim' }), s('rect', { x: 23, y: 23, width: 14, height: 14 }),
  head && [['乾', 30, 16], ['隆', 30, 45], ['通', 45, 31], ['寶', 15, 31]].map(([c, x, y]) => s('text', { x, y }, String(c)))); }));
const hex = (label: T, x: Hexagram, bits: number, body = true) => h('article', { class: 'hex' }, h('div', { class: 'hex-sym', 'aria-hidden': 'true' }, [5, 4, 3, 2, 1, 0].map((i) => bar((bits >> i) & 1 ? 7 : 8))), h('div', {}, h('p', { class: 'note' }, label),
  h('h3', {}, `${x.n}. `, x.name, ' ', badge(x.omen)), h('p', { class: 'note' }, [`${TRIGRAMS[bits >> 3]!.image[0]} over ${TRIGRAMS[bits & 7]!.image[0]}`, `${TRIGRAMS[bits >> 3]!.image[1]} trên, ${TRIGRAMS[bits & 7]!.image[1]} dưới`]),
  h('p', {}, x.gist), body && h('p', {}, h('strong', {}, ['Advice: ', 'Lời khuyên: ']), x.advice)));

export default function page(): Node {
  const stack = h('div', { class: 'stack', 'aria-live': 'polite' });
  const out = h('div', { 'aria-live': 'polite' });
  const act = h('div', { class: 'actions' });
  const tray = h('div', { class: 'tray' });
  const draw = () => {
    stack.replaceChildren(...[5, 4, 3, 2, 1, 0].map((i) => lines[i] ? h('div', { class: 'yao-row' }, h('small', {}, String(i + 1)), bar(lines[i]!), h('small', {}, KIND[lines[i]!])) : h('div', { class: 'yao-row empty' }, h('small', {}, String(i + 1)), h('div', { class: 'yao' }), h('small', {}))));
    act.replaceChildren(lines.length < 6 ? button([`Toss for line ${lines.length + 1} of 6`, `Gieo hào ${lines.length + 1}/6`], () => { lines.push(castLine()); step(); }) : button(['Ask something else', 'Hỏi việc khác'], () => { lines = []; step(); }, 'ghost'),
      lines.length < 6 ? button(['Toss the rest at once', 'Gieo hết luôn'], () => { while (lines.length < 6) lines.push(castLine()); step(); }, 'ghost') : '');
  };
  const step = () => { draw(); tray.replaceChildren(lines.length ? coins(lines.at(-1)!) : ''); if (lines.length === 6) result(); else out.replaceChildren(); };
  const result = () => {
    const r = read(lines);
    const nb = ((r.bits >> 1) & 7) | (((r.bits >> 2) & 7) << 3);
    reveal(out, section(['Your answer', 'Quẻ vừa gieo'], h('p', { class: 'lead' }, r.focus), hex(['Primary: where things stand', 'Quẻ chủ: tình thế hiện tại'], r.primary, r.bits),
      r.moving.length ? h('ul', { class: 'steps' }, r.moving.map((n) => h('li', {}, h('strong', {}, [`Line ${n}`, `Hào ${n}`]), h('span', {}, LINE_MEANING[n - 1]!)))) : '',
      r.changed && hex(['Changed: where it is heading', 'Quẻ biến: hướng diễn tiến'], r.changed, r.changedBits), hex(['Nuclear: what is hidden inside', 'Quẻ hỗ: điều ẩn bên trong'], r.nuclear, nb, false)),
      conclude(hexConclusion(r.primary, r.changed, r.moving.length)));
    out.querySelector('.block')!.append(shareButton(`que-${r.primary.n}`, () => ({ top: ['I Ching', 'Kinh Dịch'], title: r.primary.name, art: null, emblem: 'i-ching', foot: FOOT,
      lines: [tr(r.primary.gist), `${tr(['Advice', 'Lời khuyên'])}: ${tr(r.primary.advice)}`, ...(r.changed ? [`${tr(['Heading to', 'Đang chuyển sang'])} ${tr(r.changed.name)}: ${tr(r.changed.gist)}`] : [])] })));
  };
  draw();
  if (lines.length === 6) queueMicrotask(result);
  return h('div', {}, section(['Hold one question, then toss', 'Bạn nghĩ tới điều muốn hỏi rồi gieo quẻ'], stack, tray, act, note(['Lines build from the bottom up.', 'Các hào được xếp từ dưới lên.'])), out);
}
