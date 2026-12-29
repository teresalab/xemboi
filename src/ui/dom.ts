/** Tiny DOM helpers. Strings always become text nodes, never HTML. */
import { type T, tr } from '../i18n';

export type Child = Node | string | T | null | undefined | false | readonly Child[];
type Props = Record<string, unknown>;

const isT = (c: unknown): c is T => Array.isArray(c) && c.length === 2 && typeof c[0] === 'string' && typeof c[1] === 'string';

function append(el: Element, children: readonly Child[]) {
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue;
    if (typeof c === 'string') el.append(c);
    else if (c instanceof Node) el.append(c);
    else if (isT(c)) el.append(tr(c));
    else append(el, c as readonly Child[]);
  }
}
function setProps(el: Element, props: Props) {
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v as EventListener);
    else if (k === 'value') (el as HTMLInputElement).value = String(v);
    else el.setAttribute(k, v === true ? '' : isT(v) ? tr(v) : String(v));
  }
}
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  append(el, children);
  setProps(el, props); // after children, so a select's value finds its options
  return el;
}
export function s(tag: string, props: Props = {}, ...children: Child[]): SVGElement {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  append(el, children);
  setProps(el, props);
  return el;
}

/* ---------- Shared blocks ---------- */
export type Tone = 'good' | 'mixed' | 'hard';
export const TONE: Record<Tone, T> = { good: ['Favourable', 'Tốt'], mixed: ['Mixed', 'Có hay có dở'], hard: ['Difficult', 'Khó'] };
export const badge = (tone: Tone, text: Child = TONE[tone]) => h('span', { class: `badge ${tone}` }, text);

export const section = (title: Child, ...body: Child[]) => h('section', { class: 'block' }, h('h2', {}, title), ...body);
/** The honest pair shown with every reading. */
export const goodBad = (good: Child, bad: Child) => h('dl', { class: 'gb' },
  h('div', {}, h('dt', { class: 'good' }, ['Good', 'Mặt tốt']), h('dd', {}, good)),
  h('div', {}, h('dt', { class: 'hard' }, ['Bad', 'Mặt xấu']), h('dd', {}, bad)));
/** The closing word of a reading: what it adds up to and one thing to do. */
export const finalWord = (c: { lines: readonly T[]; todo: T }) => h('div', { class: 'final' }, c.lines.map((x) => h('p', {}, x)), h('p', {}, h('strong', {}, ['Advice: ', 'Lời khuyên: ']), c.todo));
export const conclude = (c: { lines: readonly T[]; todo: T } | null) => c && section(['Conclusion', 'Kết luận'], finalWord(c));
export const list = (items: readonly Child[], cls = '') => h('ul', { class: cls }, items.map((i) => h('li', {}, i)));
export const note = (...c: Child[]) => h('p', { class: 'note' }, ...c);
export const pad = (n: number) => String(n).padStart(2, '0');
export const cap = (t: T): T => [t[0].charAt(0).toUpperCase() + t[0].slice(1), t[1].charAt(0).toUpperCase() + t[1].slice(1)];

let uid = 0;
export function field(label: Child, control: HTMLElement, hint?: Child): HTMLElement {
  control.id ||= `f${++uid}`;
  return h('div', { class: 'field' }, h('label', { for: control.id }, label), control, hint && h('small', {}, hint));
}
export function select(options: readonly (readonly [string, Child])[], value: string, onchange: (v: string) => void): HTMLSelectElement {
  const el = h('select', { onchange: () => onchange(el.value) }, options.map(([v, t]) => h('option', { value: v }, t)));
  el.value = value;
  return el;
}
export function chips<V extends string>(label: Child, options: readonly (readonly [V, Child])[], value: V, onchange: (v: V) => void): HTMLElement {
  const name = `c${++uid}`;
  return h('fieldset', { class: 'chips' }, h('legend', {}, label), options.map(([v, t]) =>
    h('label', {}, h('input', { type: 'radio', name, value: v, checked: v === value, onchange: () => onchange(v) }), h('span', {}, t))));
}
export const button = (text: Child, onclick: () => void, cls = '') => h('button', { type: 'button', class: cls, onclick }, text);

/** Show a result and bring it into view. */
export function reveal(out: HTMLElement, ...content: Child[]) {
  const body = h('div', {}, ...content);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Long results get a bar that stays on top and jumps between sections.
  const parts = [...body.querySelectorAll<HTMLElement>(':scope > .block')];
  if (parts.length > 5) body.prepend(h('div', { class: 'jumps', role: 'group', 'aria-label': ['Jump to', 'Tới phần'] }, parts.map((p) => button(p.querySelector('h2')!.textContent!, () => p.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }), 'ghost'))));
  out.replaceChildren(body);
  out.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
}
