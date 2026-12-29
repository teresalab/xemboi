import { type Card, DECK } from '../../data/tarot';
import { FINALES, PATTER, TEASES, fill } from '../../data/trickshow';
import type { T } from '../../i18n';
import { tr } from '../../i18n';
import { shuffle } from '../../lib/random';
import { TRICK_SIZE, deal, fresh, gather, possible } from '../../lib/trick';
import { picture } from '../art';
import { cardSrc, flipCard } from '../cards';
import { button, h, list, note, reveal, section } from '../dom';
import { MASTER, calm, perform, says } from '../masters';
import { FOOT, shareButton } from '../share';

/** `shows` and `openings` remember what has been played, so nothing repeats until everything has been seen. */
const st: { pack: Card[]; chosen: Card[][]; bluff: Card | null; shows: number[]; openings: number[] } = { pack: [], chosen: [], bluff: null, shows: [], openings: [] };
const nextUp = (all: readonly unknown[], seen: number[]): number[] => { const n = fresh(all.map((_, i) => i), seen); return seen.length >= all.length ? [n] : [...seen, n]; };

export default function page(): Node {
  const table = h('div', {});
  const out = h('div', { 'aria-live': 'polite' });
  const start = () => { st.pack = shuffle(DECK.filter((c) => c.suit === 'major')).slice(0, TRICK_SIZE); st.chosen = []; st.bluff = null; st.shows = nextUp(FINALES, st.shows); st.openings = nextUp(PATTER, st.openings); out.replaceChildren(); round(); table.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }); };
  const again = (label: T) => button(label, start, 'ghost');

  const round = () => {
    const n = st.chosen.length;
    const piles = deal(st.pack);
    const [who, line] = PATTER[st.openings.at(-1)!]![n]!;
    table.replaceChildren(h('section', { class: 'block' }, h('p', { class: 'eyebrow' }, [`Deal ${n + 1} of 3`, `Lượt ${n + 1} trên 3`]), says(who, line),
      h('div', { class: 'piles' }, piles.map((p, k) => h('button', { type: 'button', class: 'pile', 'aria-label': [`Pile ${k + 1}: ${p.map((c) => c.name[0]).join(', ')}`, `Chồng ${k + 1}: ${p.map((c) => c.name[1]).join(', ')}`], onclick: () => {
        st.chosen.push(p); st.pack = gather(piles, k); navigator.vibrate?.(25);
        if (st.chosen.length === 3) finale(); else { round(); table.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }); }
      } }, h('b', {}, [`Pile ${k + 1}`, `Chồng ${k + 1}`]), p.map((c, i) => h('span', { class: 'mini', style: `--i:${i * 3 + k}` }, h('img', { src: cardSrc(c), alt: '', width: 480, height: 840 }), h('span', {}, c.name))))))));
  };
  const finale = (fast = false) => {
    table.replaceChildren();
    const card = possible(st.chosen)[0];
    if (!card) {
      reveal(out, section(['Hold on a moment', 'Khoan, có gì sai sai'], says('thanh', ['The spirits are confused! The cards are cursed!', 'Âm binh rối loạn! Bộ bài bị ếm rồi!']),
        says('duc', ['The cards are fine. No card was in all three of the piles you pointed at, so one of those answers was a slip. Or you were testing us.', 'Bài không sao hết. Không có lá nào nằm trong cả ba chồng con chỉ, nghĩa là có một lần con chỉ lộn. Hoặc con đang thử hai thầy.']), again(['Fine, once more', 'Dạ, làm lại'])));
      return;
    }
    st.bluff ??= shuffle(st.pack.filter((c) => c !== card))[0]!;
    const bluff = st.bluff;
    const act = FINALES[st.shows.at(-1)!]!;
    const { loser } = act;
    const winner = loser === 'thanh' ? 'duc' : 'thanh';
    const [no, yes] = [flipCard(bluff, false, fast), flipCard(card, false, fast)];
    const [left, right] = [h('p', {}, fast ? bluff.name : ' '), h('p', {}, fast ? card.name : ' ')];
    const box = h('div', { class: 'talk' });
    const end = h('div', {});
    const wrong = h('div', { class: fast ? 'wrong' : '' }, no, left);
    // The cards stay in sight while the masters argue.
    reveal(out, section(['Is this your card?', 'Có phải lá này không?'], h('div', { class: 'guess' }, wrong, h('div', {}, yes, right)), box, end));
    const before = [[loser, act.setup[0]], [winner, act.setup[1]], [loser, act.setup[2]]] as const;
    const after = [[winner, TEASES[bluff.id]!], [loser, act.excuse]] as const;
    const close = [[winner, fill(act.reveal, card.name)], [loser, fill(act.last, card.name)]] as const;
    const finish = () => end.replaceChildren(h('div', { class: 'verdict' }, h('p', { class: 'eyebrow' }, ['And since you chose it', 'Sẵn con chọn lá này']), h('h3', {}, card.name), h('p', {}, card.upright)),
      h('details', {}, h('summary', {}, ['Teach me the trick', 'Dạy con mẹo này đi thầy']), says('thanh', ['No! That is a secret of our house!', 'Không được! Bí kíp gia truyền đó!']), says('duc', ['It is arithmetic. Any 21 playing cards will do.', 'Toán chia ba thôi con. Lấy 21 lá bài nào cũng làm được.']), h('ol', { class: 'steps' }, STEPS.map((x) => h('li', {}, x))),
        list([['Why it works: seven cards are left after the first answer, two or three after the second, and one after the third. Putting the pile in the middle each time brings that one to place eleven.', 'Vì sao trúng: lần đầu con chỉ thì còn bảy lá, lần hai còn hai hoặc ba lá, lần ba còn đúng một lá. Lần nào cũng kẹp chồng đó vô giữa nên lá ấy tự trôi về vị trí thứ mười một.']])),
      shareButton('thay-bat-bai', () => ({ top: ['The masters found my card', 'Hai thầy bắt trúng lá của tôi'], title: card.name, art: null, cards: [{ src: cardSrc(card), reversed: false }],
        lines: [`${tr(MASTER[loser])}: ${tr(act.excuse)}`, `${tr(MASTER[winner])}: ${tr(fill(act.reveal, card.name))}`, tr(card.upright), 'xemboi.app'], foot: FOOT })), again(['Play again', 'Chơi lại']));
    if (fast) { box.append(...[...before, ...after, ...close].map(([w, t]) => says(w, t))); finish(); return; }
    const pause = (f: () => void, ms: number) => { setTimeout(() => { if (box.isConnected) f(); }, calm() ? 0 : ms); };
    perform(box, before, () => {
      no.classList.add('open'); left.textContent = tr(bluff.name); navigator.vibrate?.(40);
      pause(() => { wrong.classList.add('wrong'); perform(box, after, () => {
        yes.classList.add('open'); right.textContent = tr(card.name); navigator.vibrate?.([40, 60, 120]);
        pause(() => perform(box, close, finish), 900);
      }); }, 1100);
    });
  };
  const intro = section(['Think of a card', 'Nhớ thầm một lá'], h('p', {}, ['The masters lay out 21 cards. You remember one and only point at the pile it is in, three times.', 'Hai thầy bày 21 lá. Con nhớ thầm một lá rồi chỉ chồng có lá đó, ba lần là xong.']), note(['Try it on a friend: hand over the phone and let them choose.', 'Đưa điện thoại cho bạn chơi thử, nhìn mặt bạn mới vui.']), button(['Lay out the cards', 'Bày bài'], start));
  if (st.pack.length) { if (st.chosen.length === 3) queueMicrotask(() => finale(true)); else round(); }
  return h('div', {}, h('div', { class: 'with-art' }, h('div', { class: 'art-box' }, picture('thanh')), intro), table, out);
}
const STEPS: readonly T[] = [
  ['Deal 21 cards face up into three piles, one card at a time, left to right. Your friend remembers one and says which pile it is in.', 'Chia ngửa 21 lá thành ba chồng, từng lá một từ trái qua phải. Bạn của con nhớ một lá rồi chỉ chồng có lá đó.'],
  ['Pick the piles up with that one in the middle. Never shuffle.', 'Gom bài lại, kẹp chồng được chỉ vô giữa. Tuyệt đối đừng xào.'],
  ['Do the same twice more, three deals in all.', 'Làm y vậy thêm hai lần nữa, tổng cộng ba lần chia.'],
  ['Count to the eleventh card. That is the one. Now pull a face like Master GPT.', 'Đếm tới lá thứ mười một, chính là nó. Lúc lật nhớ làm mặt nguy hiểm như thầy Thành.'],
];
