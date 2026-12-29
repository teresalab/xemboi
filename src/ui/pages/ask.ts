import { ASKS, TOPICS, type Topic } from '../../data/asks';
import { BANTER, DONE, TROUBLES } from '../../data/troubles';
import { type T, tr } from '../../i18n';
import { cryptoRng } from '../../lib/random';
import { fresh } from '../../lib/trick';
import { picture } from '../art';
import { type Child, button, chips, h, note, reveal, section } from '../dom';
import { MASTER, type Who, perform, says } from '../masters';
import { FOOT, shareButton } from '../share';

/** `n` counts through ASKS, or through TROUBLES when the masters are guessing. */
type Shown = { guess: boolean; n: number; joke: number };
const st: { topic: Topic; shown: Shown | null; asked: number[]; seen: number[]; done: number } = { topic: 'love', shown: null, asked: [], seen: [], done: -1 };
interface Scene { heading: T; question: T | null; turns: readonly (readonly [Who, Child])[]; opening: T; title: T; answer: T }

function scene({ guess, n, joke }: Shown): Scene {
  if (!guess) { const x = ASKS[n]!; return { heading: x.q, question: x.q, turns: x.turns.map((t, i) => [i % 2 ? 'duc' : 'thanh', t] as const), opening: x.turns[0], title: x.title, answer: x.answer }; }
  const x = TROUBLES[n]!;
  const [cut, back] = BANTER[joke]!;
  return { heading: ['The masters take a look at you', 'Hai thầy nhìn mặt bắt hình dong'], question: null, opening: x.thanh, title: x.name, answer: x.duc,
    turns: [['thanh', x.thanh], ['duc', cut], ['thanh', [back, ' ', x.weight, '.']], ['duc', [['Not so bad, then. You will need: ', 'Vậy thì gỡ được. Con chuẩn bị '], x.offer, '.']]] };
}

export default function page(): Node {
  const out = h('div', { 'aria-live': 'polite' });
  const list = h('div', { class: 'ideas asks' });

  const show = (fast = false) => {
    if (!st.shown) return;
    const { guess } = st.shown;
    const x = scene(st.shown);
    const box = h('div', { class: 'talk' });
    const end = h('div', {});
    reveal(out, section(x.heading, box, end));
    const finish = () => {
      const cured = h('div', { class: 'talk' });
      const praise = () => { const [boast, truth] = DONE[st.done]!; cured.replaceChildren(h('p', { class: 'cured' }, ['SOLVED', 'ĐÃ GIẢI']), says('thanh', boast), says('duc', truth)); };
      const did = button(['I have done it', 'Con làm xong rồi'], () => { st.done = cryptoRng(DONE.length); navigator.vibrate?.(120); did.remove(); praise(); });
      end.replaceChildren(
        h('div', { class: 'verdict' }, h('p', { class: 'eyebrow' }, ['The masters agree at last', 'Hai thầy chịu chốt']), h('h3', {}, x.title), h('p', {}, x.answer), guess && did, guess && cured),
        shareButton('hoi-hai-thay', () => ({ top: ['I asked the two masters', 'Hỏi hai thầy'], title: x.title, art: 'laugh', foot: FOOT,
          lines: [...(x.question ? [`${tr(['Question', 'Hỏi'])}: ${tr(x.question)}`] : []), `${tr(MASTER.thanh)}: ${tr(x.opening)}`, `${tr(x.question ? ['The answer', 'Hai thầy chốt'] : MASTER.duc)}: ${tr(x.answer)}`, 'xemboi.app'] })),
        h('div', { class: 'actions' }, guess ? button(['Guess again', 'Đoán lại coi'], look, 'ghost') : button(['Another one like this', 'Câu khác cùng mục'], more, 'ghost'),
          button(['Choose another question', 'Hỏi chuyện khác'], () => { st.shown = null; out.replaceChildren(); menu.scrollIntoView({ block: 'start' }); }, 'ghost')));
      if (guess && st.done >= 0) { did.remove(); praise(); }
    };
    if (fast) { box.append(...x.turns.map(([w, t]) => says(w, t))); finish(); } else perform(box, x.turns, finish);
  };
  const ask = (n: number) => { st.asked = [...st.asked.filter((i) => i !== n), n]; st.shown = { guess: false, n, joke: 0 }; draw(); show(); };
  const more = () => { const { topic } = ASKS[st.shown!.n]!; ask(fresh(ASKS.map((_, i) => i).filter((i) => ASKS[i]!.topic === topic), st.asked)); };
  const look = () => {
    const n = fresh(TROUBLES.map((_, i) => i), st.seen);
    st.seen = [...st.seen.filter((i) => i !== n), n].slice(-(TROUBLES.length - 1));
    st.done = -1;
    st.shown = { guess: true, n, joke: cryptoRng(BANTER.length) };
    show();
  };
  const draw = () => list.replaceChildren(...ASKS.flatMap((x, i) => (x.topic === st.topic ? [button(x.q, () => ask(i), st.asked.includes(i) ? 'ghost asked' : 'ghost')] : [])));
  draw();

  const menu = section(['What have you come about?', 'Con tới hỏi chuyện gì?'], chips(['Subject', 'Chọn mục'], TOPICS, st.topic, (v) => { st.topic = v; draw(); }), list);
  const guess = section(['Too shy to ask?', 'Ngại không dám hỏi?'], note(['Let the masters look at your face and announce your doom. Master Claude knows how to lift it.', 'Vậy để hai thầy nhìn mặt con mà phán hạn. Hạn nào thầy Đức cũng có cách giải.']), button(['Go on, guess', 'Thầy nhìn mặt đoán đi'], look));
  if (st.shown) queueMicrotask(() => show(true));
  return h('div', {}, h('div', { class: 'with-art' }, h('div', { class: 'art-box' }, picture('laugh')), h('div', {}, menu, guess)), out);
}
