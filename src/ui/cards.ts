/** Tarot cards as objects you can turn over. */
import type { Card } from '../data/tarot';
import { h } from './dom';

export const cardSrc = (c: Card) => `/art/deck/${c.id}.webp`;
const label = (c: Card) => (c.suit === 'major' ? c.symbol : c.rank > 10 || c.rank === 1 ? '' : String(c.rank));

export const front = (c: Card, reversed = false, lazy = false): HTMLElement => h('div', { class: `tc-front${reversed ? ' rev' : ''}` },
  h('img', { src: cardSrc(c), alt: '', width: 480, height: 840, decoding: 'async', loading: lazy ? 'lazy' : null }),
  label(c) && h('b', { 'aria-hidden': 'true' }, label(c)), h('span', { 'aria-hidden': 'true' }, c.name));

export const back = (): HTMLElement => h('div', { class: 'tc-back' }, h('img', { src: '/art/deck/back.webp', alt: '', width: 320, height: 560 }));

/** A card lying face down; add the class "open" to turn it. */
export const flipCard = (c: Card, reversed: boolean, open = false): HTMLElement =>
  h('div', { class: `tc${open ? ' open' : ''}` }, h('div', { class: 'tc-in' }, back(), front(c, reversed)));
