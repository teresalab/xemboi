import type { T } from '../../i18n';
import { tr } from '../../i18n';
import { type Card, DECK, SUIT_THEMES } from '../../data/tarot';
import { tarotConclusion } from '../../data/conclusions';
import { type Topic, depth } from '../../data/tarotdeep';
import { REVERSED } from '../../data/tarotrev';
import { type Drawn, SPREADS, type SpreadId, isHard, overview, quintessence, shuffled } from '../../lib/tarot';
import { picture } from '../art';
import { back, cardSrc, flipCard, front } from '../cards';
import { badge, button, cap, chips, conclude, field, h, list, note, section } from '../dom';
import { FOOT, shareButton } from '../share';

const st: { spread: SpreadId; topic: Topic; question: string; deck: Drawn[] | null; picked: number[]; drawn: SpreadId } =
  { spread: 'three', topic: 'general', question: '', deck: null, picked: [], drawn: 'three' };
/** Keep the spread for this tab, so a phone that reloads the page does not lose it. */
const KEEP = 'xemboi.tarot';
const save = () => { try { sessionStorage.setItem(KEEP, JSON.stringify({ ...st, deck: st.deck!.map((x) => [x.card.id, x.reversed]) })); } catch { /* private mode */ } };
try {
  const old = JSON.parse(sessionStorage.getItem(KEEP) ?? 'null') as (Omit<typeof st, 'deck'> & { deck: [number, boolean][] }) | null;
  const deck = old?.deck.map(([id, reversed]) => ({ card: DECK.find((c) => c.id === id)!, reversed }));
  if (old && deck?.length === DECK.length && deck.every((x) => x.card) && SPREADS[old.drawn] && SPREADS[old.spread]) Object.assign(st, old, { deck });
} catch { /* unreadable: start fresh */ }
const TOPICS = [['general', ['Anything', 'Chuyện chung']], ['love', ['Love', 'Tình cảm']], ['work', ['Work and money', 'Công việc, tiền bạc']]] as const;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const way = (reversed: boolean): T => (reversed ? ['Reversed', 'Ngược'] : ['Upright', 'Xuôi']);
const part = (label: T, ...text: (T | false)[]) => h('div', { class: 'part' }, h('h4', {}, label), text.map((t) => t && h('p', {}, t)));

/** Everything we can say about one card. */
function reading(card: Card, reversed: boolean | null, topic: Topic): Node[] {
  const d = depth(card);
  const said = reversed ? REVERSED[card.id]! : d;
  return [
    part(['In the picture', 'Trong tranh'], d.scene),
    d.nature && part(['Suit and number', 'Chất và số'], d.nature),
    topic !== 'work' && part(['In love', 'Chuyện tình cảm'], said.love),
    topic !== 'love' && part(['In work and money', 'Công việc, tiền bạc'], said.work),
    reversed === null && part(['In love, reversed', 'Chuyện tình cảm, khi lá ngược'], REVERSED[card.id]!.love),
    reversed === null && part(['In work and money, reversed', 'Công việc, tiền bạc, khi lá ngược'], REVERSED[card.id]!.work),
    h('p', { class: 'ask' }, d.ask),
  ].filter((x): x is HTMLDivElement => Boolean(x));
}

function gallery(): HTMLElement {
  const dialog = h('dialog', { class: 'card-dialog', 'aria-label': ['Card', 'Lá bài'] });
  const open = (c: Card) => {
    dialog.replaceChildren(h('div', { class: 'reading' }, h('div', { class: 'tc still' }, front(c)), h('div', {},
      h('h3', {}, c.name), h('p', { class: 'note' }, cap(SUIT_THEMES[c.suit])),
      part(way(false), c.upright), part(way(true), c.reversed), reading(c, null, 'general'), button(['Close', 'Đóng'], () => dialog.close(), 'ghost'))));
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  const grid = h('div', { class: 'gallery' });
  return h('section', { class: 'block' }, h('details', { ontoggle: () => {
    if (!grid.childElementCount) grid.append(...DECK.map((c) => h('button', { type: 'button', class: 'tc still', 'aria-label': c.name, onclick: () => open(c) }, front(c, false, true))));
  } }, h('summary', {}, h('h2', {}, ['Look through all 78 cards', 'Xem hết 78 lá'])),
  note(['Tap a card for its picture, both meanings and its question.', 'Bạn chạm vào lá bài muốn xem để coi tranh, đọc nghĩa xuôi, nghĩa ngược và câu hỏi đi kèm.']), grid), dialog);
}

export default function page(): Node {
  const table = h('div', {});
  const out = h('div', { 'aria-live': 'polite' });
  let timers: number[] = [];
  const later = (f: () => void, ms: number) => { if (calm()) f(); else timers.push(window.setTimeout(f, ms)); };
  const drawn = () => st.picked.map((i) => st.deck![i]!);

  const result = () => {
    const cards = drawn();
    const { slots, name } = SPREADS[st.drawn];
    const core = quintessence(cards);
    // Off by default: a question can be private.
    const asked = h('input', { type: 'checkbox' });
    out.replaceChildren(
      section(st.question ? st.question : name, h('div', { class: 'readings' }, cards.map(({ card, reversed }, i) => h('article', { class: 'reading' },
        h('div', { class: 'tc still' }, front(card, reversed)),
        h('div', {}, h('p', { class: 'slot' }, slots[i]!.name, ': ', h('span', {}, slots[i]!.asks)), h('h3', {}, card.name),
          h('p', { class: 'marks' }, badge(isHard({ card, reversed }) ? 'hard' : 'good', way(reversed)), h('span', { class: 'note' }, cap(SUIT_THEMES[card.suit]))),
          h('p', { class: 'lead core' }, reversed ? card.reversed : card.upright), reading(card, reversed, st.topic)))))),
      section(['Reading them together', 'Luận chung các lá'], list(overview(cards)),
        cards.length > 2 && h('div', { class: 'reading small' }, h('div', { class: 'tc still' }, front(core)), h('div', {},
          h('h3', {}, ['Underneath it all: ', 'Lá ẩn bên dưới: '], core.name), note(['Found by adding up the numbers on your cards.', 'Bạn cộng các số trên những lá bài đã rút là ra kết quả.']), h('p', {}, core.upright), h('p', { class: 'ask' }, depth(core).ask))),
        note(['A red label marks a warning.', 'Nhãn đỏ là lời cảnh báo.']),
        st.question && h('label', { class: 'check' }, asked, h('span', {}, ['Put my question on the image', 'Ghi câu hỏi của mình lên ảnh'])),
        shareButton('tarot', () => ({ top: name, title: asked.checked ? st.question : cards.length === 1 ? cards[0]!.card.name : ['My cards', 'Bài của mình'], art: null, cards: cards.map((c) => ({ src: cardSrc(c.card), reversed: c.reversed })),
          lines: cards.length > 5 ? overview(cards).map((x) => tr(x)) : cards.map((c, i) => `${tr(slots[i]!.name)}: ${tr(c.card.name)}${c.reversed ? ` (${tr(['reversed', 'ngược'])})` : ''}. ${tr(c.reversed ? c.card.reversed : c.card.upright)}`),
          foot: FOOT }))),
      conclude(tarotConclusion(cards.map((c) => ({ suit: c.card.suit, name: (c.reversed ? [`${c.card.name[0]} reversed`, `${c.card.name[1]} ngược`] : c.card.name) as T, hard: isHard(c) })), st.drawn))!);
  };

  const deal = () => {
    const { slots } = SPREADS[st.drawn];
    const places = slots.map((x) => h('div', { class: 'place' }, h('div', { class: 'hole' }), h('p', {}, x.name)));
    const status = h('p', { class: 'pick-status', role: 'status' });
    const fan = h('div', { class: 'fan', 'aria-hidden': 'true' });
    const rest = button(['Draw for me', 'Rút giùm tôi'], () => { const free = st.deck!.map((_, i) => i).filter((i) => !st.picked.includes(i)); free.slice(0, slots.length - st.picked.length).forEach((i, k) => later(() => pick(i), k * 350)); rest.disabled = true; aim(-1); }, 'ghost');
    const say = () => { const n = slots.length - st.picked.length; status.replaceChildren(tr(n ? [`Pick ${n} card${n > 1 ? 's' : ''}. Next: ${slots[st.picked.length]!.name[0]}.`, `Bạn chọn ${n} lá. Lá tiếp theo là ${slots[st.picked.length]!.name[1]}.`] : ['Your cards are open. The reading is below.', 'Bài đã lật rồi, bạn kéo xuống dưới xem lời giải nhé.'])); };
    const lay = (k: number, open: boolean) => { const { card, reversed } = st.deck![st.picked[k]!]!; const el = flipCard(card, reversed, open); places[k]!.querySelector('.hole')!.replaceChildren(el); return el; };
    const pick = (i: number) => {
      if (st.picked.length >= slots.length || st.picked.includes(i)) return;
      st.picked.push(i);
      save();
      fan.children[i]?.classList.add('gone');
      const el = lay(st.picked.length - 1, false);
      navigator.vibrate?.(25);
      later(() => { el.classList.add('open'); }, 60);
      say();
      if (st.picked.length === slots.length) finish();
    };
    const takeIt = () => { const i = aimed; if (i < 0) return; fan.children[i]?.classList.remove('up'); aimed = -1; take.hidden = true; pick(i); };
    const take = button(['Take this card', 'Lấy lá này'], takeIt);
    take.hidden = true;
    const hint = h('p', { class: 'note fan-hint' }, ['Slide your finger to lift a card, then tap it to draw.', 'Vuốt ngang để nhấc từng lá, ưng lá nào thì chạm vào lá đó.']);
    const finish = () => { fan.classList.add('done'); rest.remove(); take.remove(); hint.remove(); later(() => { if (table.isConnected) { result(); out.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }); } }, 1500); };
    fan.append(...st.deck!.map((_, i) => h('span', { style: `--i:${i % 26};--n:${i}`, onclick: () => { if (!touch) pick(i); } }, back())));

    // A strip is about 13 px wide on a phone, too thin for a finger. So touch only lifts a card; a tap on the lifted card, or the button, draws it.
    let touch = false;
    let aimed = -1;
    let from: { x: number; y: number; on: boolean } | null = null;
    const aim = (i: number) => {
      if (i === aimed) return;
      fan.children[aimed]?.classList.remove('up');
      aimed = i;
      fan.children[i]?.classList.add('up');
      take.hidden = i < 0;
      if (i >= 0) navigator.vibrate?.(6);
    };
    /** The topmost card under the finger, or the nearest one. Uses the resting tilt from style.css, so a lifted card does not get in the way. */
    const under = (e: PointerEvent) => {
      const box = fan.getBoundingClientRect();
      const best = { i: -1, gap: Infinity };
      ([...fan.children] as HTMLElement[]).forEach((el, i) => {
        if (st.picked.includes(i)) return;
        const [w, t] = [el.offsetWidth, (i % 26) / 25 - .5];
        const tall = el.offsetHeight;
        const a = t * 16 * Math.PI / 180;
        const dx = e.clientX - box.left - 12 - (box.width - w - 24) * (t + .5) - w / 2; // offsetLeft is rounded: too coarse for an 11 px strip
        const dy = e.clientY - box.top - el.offsetTop - tall / 2 - 60 * t * t;
        const gap = Math.hypot(Math.max(0, Math.abs(dx * Math.cos(a) + dy * Math.sin(a)) - w / 2), Math.max(0, Math.abs(dy * Math.cos(a) - dx * Math.sin(a)) - tall / 2));
        if (gap <= best.gap) Object.assign(best, { i, gap }); // later cards lie on top
      });
      return best.i;
    };
    fan.addEventListener('pointerdown', (e) => {
      touch = e.pointerType !== 'mouse';
      if (!touch || !e.isPrimary || st.picked.length >= slots.length) return;
      const r = fan.children[aimed]?.getBoundingClientRect();
      const on = !!r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      from = { x: e.clientX, y: e.clientY, on };
      if (!on) aim(under(e));
    });
    fan.addEventListener('pointermove', (e) => {
      if (!from || !e.isPrimary) return;
      if (from.on && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 10) return;
      from.on = false;
      aim(under(e));
    });
    fan.addEventListener('pointerup', () => { if (from?.on) takeIt(); from = null; });
    fan.addEventListener('pointercancel', () => { from = null; aim(-1); }); // the page is scrolling
    table.replaceChildren(h('section', { class: `table n${slots.length}` }, h('div', { class: 'places' }, places), status, hint, fan, h('div', { class: 'actions' }, take, rest)));
    st.picked.forEach((i, k) => { lay(k, true); fan.children[i]?.classList.add('gone'); });
    if (st.picked.length === slots.length) { fan.classList.add('done'); rest.remove(); hint.remove(); }
    say();
  };
  const start = () => {
    timers.forEach(clearTimeout); timers = [];
    st.deck = shuffled(); st.picked = []; st.drawn = st.spread;
    out.replaceChildren(); deal();
    table.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
  };
  if (st.deck) { deal(); if (st.picked.length === SPREADS[st.drawn].slots.length) result(); }

  const q = h('input', { type: 'text', maxlength: 140, value: st.question, autocomplete: 'off', oninput: () => { st.question = q.value.trim(); } });
  return h('div', {}, h('div', { class: 'with-art' }, h('div', { class: 'art-box' }, picture('thanh')), section(['Think of one clear question', 'Nghĩ tới một câu hỏi rõ ràng'],
    field(['Your question (optional)', 'Câu hỏi của bạn (không bắt buộc)'], q, ['It stays on this device. "What can I do about..." works better than "Will I...".', 'Câu hỏi của bạn chỉ được lưu trên máy này. Hỏi “Mình có thể làm gì để…” thường giúp bạn dễ tìm ra cách giải quyết hơn là hỏi “Liệu mình có…”.']),
    chips(['About', 'Hỏi về'], TOPICS, st.topic, (v) => { st.topic = v; if (out.childElementCount) result(); }),
    chips(['Spread', 'Kiểu trải'], (Object.keys(SPREADS) as SpreadId[]).map((k) => [k, SPREADS[k].name] as const), st.spread, (v) => { st.spread = v; }),
    button(['Shuffle the cards', 'Xào bài'], start))), table, out, gallery());
}
