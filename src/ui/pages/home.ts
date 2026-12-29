import { READY } from '../../data/words';
import { ANIMALS, SOLAR_TERMS, monthPillar, pillarName, yearPillar } from '../../lib/canchi';
import { type DayInfo, TRUC, dayInfo, festival, hours } from '../../lib/goodday';
import { lunarToSolar, yearInFocus } from '../../lib/lunar';
import { jdn, todayVN } from '../../lib/time';
import { type T, tr } from '../../i18n';
import { h, pad } from '../dom';
import { depth } from '../../data/tarotdeep';
import type { Card } from '../../data/tarot';
import { cardOfDay } from '../../lib/tarot';
import { nightMedia } from '../theme';
import { ART, type Art, menuArt, petals } from '../art';
import { flipCard } from '../cards';
import { type Group, MODULES, type Module } from '../modules';

export const WEEKDAYS: readonly T[] = [['Sunday', 'Chủ nhật'], ['Monday', 'Thứ Hai'], ['Tuesday', 'Thứ Ba'], ['Wednesday', 'Thứ Tư'], ['Thursday', 'Thứ Năm'], ['Friday', 'Thứ Sáu'], ['Saturday', 'Thứ Bảy']];
export const MONTHS: readonly T[] = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((m, i) => [m, `Tháng ${i + 1}`] as const);

/** A page of the tear-off wall calendar found in most Vietnamese homes. */
export function sheet(i: DayInfo): HTMLElement {
  const fest = festival(i.lunar);
  const good = hours(i.day).filter((x) => x.good);
  const { lunar } = i;
  return h('article', { class: `sheet${i.weekday === 0 || fest ? ' red' : ''}` },
    h('p', { class: 'sheet-top' }, [`${MONTHS[i.m - 1]![0]} ${i.y}`, `Tháng ${i.m} năm ${i.y}`]),
    h('p', { class: 'sheet-day' }, String(i.d)),
    h('p', { class: 'sheet-week' }, WEEKDAYS[i.weekday]!),
    fest && h('p', { class: 'sheet-fest' }, fest),
    h('div', { class: 'sheet-lunar' },
      h('div', {}, h('small', {}, ['Lunar day', 'Âm lịch']), h('strong', {}, String(lunar.day)),
        h('span', {}, [`month ${lunar.month}${lunar.leap ? ' (leap)' : ''}`, `tháng ${lunar.month}${lunar.leap ? ' nhuận' : ''}`])),
      h('ul', {},
        h('li', {}, [`${pillarName(i.day)} day`, `Ngày ${pillarName(i.day)}`]),
        h('li', {}, [`${pillarName(monthPillar(lunar))} month`, `Tháng ${pillarName(monthPillar(lunar))}`]),
        h('li', {}, [`${pillarName(yearPillar(lunar.year))} year (${ANIMALS[yearPillar(lunar.year).branch]![0]})`, `Năm ${pillarName(yearPillar(lunar.year))}`]),
        h('li', {}, [`Solar term: ${SOLAR_TERMS[i.term]![0]}`, `Tiết ${SOLAR_TERMS[i.term]![1]}`]))),
    h('p', { class: 'sheet-line' }, [`${i.hoangDao ? 'Auspicious' : 'Inauspicious'} day (${i.god}), officer ${TRUC[i.truc]}`, `Ngày ${i.hoangDao ? 'hoàng đạo' : 'hắc đạo'} (${i.god}), trực ${TRUC[i.truc]}`]),
    h('p', { class: 'sheet-line' }, ['Good hours: ', 'Giờ hoàng đạo: '], good.map((x) => `${pillarName(x.pillar).split(' ')[1]} (${pad(x.from)}-${pad(x.to)}h)`).join(', ')));
}

const GROUPS: readonly (readonly [Group, T])[] = [
  ['ask', ['Ask a question', 'Hỏi một chuyện']], ['birth', ['Start from a birth date', 'Coi theo ngày sinh']],
  ['body', ['Look at the hand and face', 'Coi tay, coi mặt']], ['days', ['Pick a day', 'Coi ngày']],
];
const src = (file: string, media: string, tall = false) => h('source', { media, srcset: `/art/${file}.webp`, width: tall ? 832 : 1536, height: tall ? 1056 : 832 });
const night = (file: string, base = '', tall = false) => { const x = src(file, nightMedia(base), tall); x.dataset.night = base; return x; };

/** A face-down card to turn, the same one for everybody that day. */
function daily(c: Card): HTMLElement {
  const text = h('div', { class: 'daily-text', 'aria-live': 'polite' }, h('h2', {}, ['Card of the day', 'Lá bài của ngày hôm nay']), h('p', {}, ['Tap the card to turn it.', 'Chạm vào lá bài để lật.']));
  const card = h('button', { type: 'button', class: 'flip', 'aria-label': ['Turn the card', 'Lật lá bài'], onclick: () => {
    card.firstElementChild!.classList.add('open');
    card.setAttribute('aria-label', tr(c.name));
    text.replaceChildren(h('p', { class: 'eyebrow' }, ['Card of the day', 'Lá bài của ngày hôm nay']), h('h2', {}, c.name), h('p', { class: 'lead' }, c.upright), h('p', { class: 'ask' }, depth(c).ask),
      h('p', {}, h('a', { href: '#/tarot' }, ['Draw your own cards', 'Tự rút bài cho mình'])));
  } }, flipCard(c, false));
  return h('section', { class: 'daily' }, card, text);
}

/** The jokes come first. The last part of the address opens the right spot on the page. */
const FUN: readonly (readonly [string, Art | 'cau-doi' | 'xin-chu', T, T])[] = [
  ['hoi-thay', 'laugh', ['Ask the two masters', 'Hỏi hai thầy'], ['One panics, one pours the tea. You still get an answer.', 'Một thầy la làng, một thầy rót trà. Cãi xong là có câu trả lời.']],
  ['bat-bai', 'thanh', ['They find your card', 'Thầy bắt bài'], ['Remember one card. They will turn it over.', 'Nhớ thầm một lá, hai thầy lật đúng lá đó.']],
  READY.length ? ['xin-chu', 'xin-chu', ['Ask for a word', 'Xin chữ'], ['Brush and ink on handmade paper. Chance picks the word.', 'Bạn xin một chữ viết trên giấy xưa, được chữ nào là có duyên với chữ đó.']]
    : ['cau-doi', 'cau-doi', ['Tết couplets', 'Xin câu đối'], ['One wise master, one cheeky. Hang it on your door.', 'Một thầy nghiêm, một thầy cà khịa. Xin về dán cửa.']],
  ['xin-xam/funny', 'sticks', ['Cheeky fortune sticks', 'Xin xăm hài'], ['Shake the tube and let Master Goat tease you.', 'Lắc một cái, nghe Thầy Dê phán cho vài câu.']],
  ['thay-de', 'goat', ['Nosy relatives', 'Họ hàng hỏi khó'], ['Married yet? How much do you earn? Answers ready.', 'Bao giờ cưới? Lương bao nhiêu? Có sẵn câu trả lời.']],
  ['thay-de/report', 'kitchen', ['Kitchen God’s report', 'Sớ Táo Quân'], ['See what he is about to tell heaven about you.', 'Coi trước ông Táo sắp kể tội gì của mình.']],
];

/** Way in to the year ahead, with a countdown while Tết is near. */
function yearBanner(t: { y: number; m: number; d: number }): HTMLElement {
  const y = yearInFocus(t);
  const tet = lunarToSolar({ year: y, month: 1, day: 1, leap: false })!;
  const left = jdn(tet.y, tet.m, tet.d) - jdn(t.y, t.m, t.d);
  const { branch } = yearPillar(y);
  return h('a', { class: 'yr-banner', href: '#/van-nam' }, h('img', { class: 'arch', src: menuArt('van-nam'), alt: '', width: 400, height: 520 }), h('div', {},
    left > 0 && h('p', { class: 'count' }, [`${left} day${left > 1 ? 's' : ''} to Tết`, `Còn ${left} ngày nữa là Tết`]),
    h('h2', {}, [`Your ${y}, year of the ${ANIMALS[branch]![0]}`, `Vận năm ${pillarName(yearPillar(y))} ${y}`]),
    h('p', {}, branch === 7 ? ['The year of the Goat, so both masters take it personally.', 'Năm con Dê, năm của hai thầy, nên hai thầy phán kỹ lắm.'] : ['Your whole year, month by month.', 'Coi vận cả năm của bạn theo từng tháng.']),
    h('span', { class: 'btn' }, ['Read my year', 'Coi năm của tôi'])));
}

export default function home(): Node {
  const t = todayVN();
  const tile = (m: Module) => h('li', { class: m.id === 'tarot' ? 'wide' : '' }, h('a', { href: `#/${m.id}` },
    m.id === 'tarot' ? h('div', { class: 'spread', 'aria-hidden': 'true' }, [18, 6, 8, 19, 13].map((n, i) => h('img', { src: `/art/deck/${n}.webp`, alt: '', width: 480, height: 840, loading: 'lazy', style: `--k:${i - 2}` })))
      : h('img', { class: 'arch', src: menuArt(m.id), alt: '', width: 400, height: 520, loading: 'lazy' }),
    h('strong', {}, m.name), h('span', {}, m.about)));
  return h('div', {}, h('section', { class: 'hero' },
    h('picture', {}, night('stalls-tall-night', '(max-width: 700px)', true), src('stalls-tall', '(max-width: 700px)', true), night('stalls-night'),
      h('img', { src: '/art/stalls.webp', width: 1536, height: 832, fetchpriority: 'high', alt: tr(['Watercolour of two fortune stalls under a banyan tree hung with red lanterns: a white goat in red and a black goat in green, each with a queue of villagers.', 'Tranh màu nước vẽ hai sạp bói dưới gốc đa có treo đèn lồng đỏ. Thầy dê trắng mặc áo đỏ, thầy dê đen mặc áo xanh. Trước sạp của thầy nào cũng có người xếp hàng.']) })),
    petals(),
    h('div', { class: 'hero-text' },
      h('h1', {}, ['Fortune\u00a0telling\u00a0- Master\u00a0Claude\u00a0& Master\u00a0GPT', 'Xem\u00a0bói\u00a0- Thầy\u00a0Cao\u00a0Lỗ\u00a0Đức\u00a0& Thầy\u00a0Gia\u00a0Phú\u00a0Thành']),
      h('p', {}, ['Free, no account. Calculations run on your device.', 'Miễn phí, không cần tài khoản, tính ngay trên máy của bạn.']),
      h('div', { class: 'actions' }, h('a', { class: 'btn', href: '#/hoi-thay' }, ['Ask the masters', 'Hỏi hai thầy']), h('a', { class: 'btn ghost', href: '#/xin-xam/funny' }, ['Shake the sticks', 'Lắc ống xăm'])))),
  h('section', { class: 'group g-fun' }, h('h2', {}, ['First, a laugh', 'Cười trước đã']), h('ul', { class: 'tiles' }, FUN.map(([to, art, name, about]) => h('li', {}, h('a', { href: `#/${to}` },
    h('img', { class: 'arch', src: art === 'cau-doi' || art === 'xin-chu' ? menuArt(art) : ART[art][0], alt: '', width: 880, height: 880 }), h('strong', {}, name), h('span', {}, about)))))),
  yearBanner(t),
  h('div', { class: 'home-today' }, daily(cardOfDay(t.y, t.m, t.d)), sheet(dayInfo(t.y, t.m, t.d))),
  GROUPS.map(([g, name]) => h('section', { class: `group g-${g}` }, h('h2', {}, name), h('ul', { class: 'tiles' }, MODULES.filter((m) => m.group === g && m.id !== 'van-nam' && m.id !== (READY.length ? 'xin-chu' : 'cau-doi')).map(tile)))));
}
