/** Pictures for the lighter pages. They are cached on first view, not precached. */
import { type T, tr } from '../i18n';
import { h } from './dom';

export const ART = {
  goat: ['/art/goat.webp', ['Master Goat in round glasses, holding a tube of fortune sticks.', 'Thầy Dê đeo kính tròn, tay ôm ống xăm.']],
  thanh: ['/art/goat-thanh.webp', ['Master GPT, a black goat in an indigo robe, holding up three cards.', 'Thầy Thành là chú dê đen mặc áo dài màu chàm, tay xòe ba lá bài.']],
  laugh: ['/art/goat-laugh.webp', ['Master Goat laughing out loud, fortune sticks scattered on the table.', 'Thầy Dê cười ha hả, xăm đổ đầy bàn.']],
  sticks: ['/art/sticks.webp', ['A red tube of fortune sticks and two moon blocks on an altar.', 'Ống xăm đỏ và hai miếng keo trên bàn thờ.']],
  kitchen: ['/art/kitchen-god.webp', ['The Kitchen God riding a golden carp to heaven, waving his rolled report.', 'Ông Táo cưỡi cá chép về trời, tay giơ cuộn sớ.']],
} as const satisfies Record<string, readonly [string, T]>;
export type Art = keyof typeof ART;

export const picture = (a: Art): HTMLImageElement => h('img', { class: 'art', src: ART[a][0], alt: tr(ART[a][1]), width: 880, height: 880, decoding: 'async' });

/** Apricot petals drifting over the banner; hidden for people who prefer less motion. */
export const petals = (): HTMLElement => h('div', { class: 'petals', 'aria-hidden': 'true' }, Array.from({ length: 12 }, (_, i) =>
  h('i', { style: `left:${(i * 37) % 100}%;animation-duration:${9 + (i * 5) % 8}s;animation-delay:${-((i * 29) % 16)}s;scale:${0.6 + (i % 4) * 0.2}` })));

/** The small painting that stands for a module. */
const BORROWED: Record<string, string> = { 'hoi-thay': '/art/goat-laugh.webp', 'bat-bai': '/art/goat-thanh.webp' };
export const menuArt = (id: string): string => BORROWED[id] ?? (id === 'tarot' ? '/art/deck/17.webp' : `/art/menu/${id}.webp`);
