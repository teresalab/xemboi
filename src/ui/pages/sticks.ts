import { RANK_NAMES, type Stick, type StickMood } from '../../data/sticks';
import { STICK_TOPICS } from '../../data/stickdeep';
import { STICK_END } from '../../data/conclusions';
import { type Keo, type Toss, drawStick, tossKeo } from '../../lib/sticks';
import { type T, getLang } from '../../i18n';
import { badge, button, chips, h, note, reveal, s, section } from '../dom';
import { picture } from '../art';
import { FOOT, shareButton } from '../share';

const st: { mood: StickMood; stick: { mood: StickMood; x: Stick } | null; tosses: Toss[] } = { mood: 'serious', stick: null, tosses: [] };
const KEO: Record<Keo, T> = {
  yes: ['One up, one down: yes, this stick is yours.', 'Một miếng sấp, một miếng ngửa, vậy là bạn được keo rồi. Đúng là xăm của bạn đó.'],
  laugh: ['Both flat sides up: a smile, no answer yet. Toss again.', 'Cả hai miếng đều ngửa là thánh cười, chưa trả lời bạn đâu. Bạn gieo lại lần nữa nhé.'],
  no: ['Both flat sides down: not this stick.', 'Cả hai miếng đều sấp, vậy là xăm này không phải xăm của bạn.'],
};
interface MotionPermission { requestPermission?: () => Promise<string> }
let stopShake: (() => void) | null = null;

/** iPhones have no web vibration, so they get a soft wooden knock instead. It must be prepared during a tap. */
let audio: AudioContext | null = null;
const wake = () => { if (!('vibrate' in navigator) && matchMedia('(pointer: coarse)').matches) try { audio ??= new AudioContext(); void audio.resume(); } catch { /* silent */ } };
/** One long buzz: the stick is out, you can stop shaking. */
const done = () => {
  navigator.vibrate?.(300);
  if (audio?.state !== 'running') return;
  for (const at of [0, .13]) {
    const [t, tone, vol] = [audio.currentTime + at, audio.createOscillator(), audio.createGain()];
    tone.type = 'triangle';
    tone.frequency.setValueAtTime(950, t); tone.frequency.exponentialRampToValueAtTime(420, t + .06);
    vol.gain.setValueAtTime(.35, t); vol.gain.exponentialRampToValueAtTime(.001, t + .11);
    tone.connect(vol).connect(audio.destination); tone.start(t); tone.stop(t + .12);
  }
};

export default function page(): Node {
  if (location.hash.endsWith('/funny') && st.mood !== 'funny') Object.assign(st, { mood: 'funny', stick: null, tosses: [] });
  const out = h('div', { 'aria-live': 'polite' });
  const intro = h('p', {});
  const art = h('div', { class: 'art-box' });
  const tube = s('svg', { viewBox: '0 0 160 210', class: 'tube', 'aria-hidden': 'true' },
    s('g', { class: 'rods' }, [52, 59, 66, 73, 80, 87, 94, 101].map((x, i) => s('rect', { x, y: 14 + ((i * 5) % 8) * 3, width: 5, height: 100, rx: 2, class: 'rod' }))),
    s('path', { d: 'M46 66Q80 78 114 66V194Q80 206 46 194z', class: 'cup' }), s('path', { d: 'M46 88Q80 100 114 88M46 172Q80 184 114 172', class: 'band' }), s('text', { x: 80, y: 146, class: 'cup-text' }, '籤'), s('rect', { x: 76, y: -10, width: 6, height: 100, rx: 2, class: 'rod drop' }));
  let busy = false;

  const verse = (x: Stick) => (getLang() === 'vi' ? h('div', { class: 'verse' }, x.verse.map((l, i) => h('p', { class: i % 2 ? '' : 'six' }, l)))
    : h('div', {}, h('p', { class: 'lead' }, x.english), h('details', {}, h('summary', {}, 'Vietnamese verse'), h('div', { class: 'verse', lang: 'vi' }, x.verse.map((l, i) => h('p', { class: i % 2 ? '' : 'six' }, l))))));
  const answer = () => {
    const { mood, x } = st.stick!;
    const line = (label: T, text: T) => h('p', {}, h('strong', {}, label, ': '), text);
    return section([`Stick ${x.n}: ${x.name[0]}`, `Xăm số ${x.n}: ${x.name[1]}`], badge(x.rank, RANK_NAMES[x.rank]), verse(x), line(['Meaning', 'Ý xăm'], x.meaning), mood === 'serious' && h('div', { class: 'thirds' }, ([['Love', 'Tình cảm'], ['Work', 'Công việc'], ['Money', 'Tiền bạc']] as const).map((k, i) => h('div', {}, h('h3', {}, k), h('p', {}, STICK_TOPICS[x.n - 1]![(['love', 'work', 'money'] as const)[i]!])))), line(['Do', 'Nên'], x.todo), line(['Avoid', 'Tránh'], x.avoid),
      h('div', { class: 'final' }, h('h3', {}, ['Conclusion', 'Kết luận']), h('p', {}, STICK_END[mood][x.rank])),
      shareButton(`xam-${x.n}`, () => ({ top: mood === 'funny' ? ['Master Goat’s stick', 'Xăm Thầy Dê'] : ['Fortune stick', 'Xin xăm'], title: x.name, centre: true, art: mood === 'funny' ? 'laugh' : 'sticks',
        lines: getLang() === 'vi' ? [...x.verse, '', x.meaning[1]] : [x.english, '', x.meaning[0]], foot: FOOT })),
      button(['Draw another', 'Xin xăm khác'], () => { st.stick = null; st.tosses = []; out.replaceChildren(); tube.scrollIntoView({ block: 'center' }); }, 'ghost'));
  };
  const blocks = (t: Toss) => s('svg', { viewBox: '0 0 130 60', class: 'keo', 'aria-hidden': 'true' }, t.flat.map((flat, i) => s('path', { d: 'M4 18Q28 62 52 18Q28 34 4 18z', transform: `translate(${i * 68 + 4} 2)`, class: flat ? 'flat' : 'round' })));
  const show = () => {
    if (!st.stick) return;
    if (st.stick.mood === 'funny') { reveal(out, answer()); return; }
    const last = st.tosses.at(-1);
    const refused = last?.answer === 'no' || (st.tosses.length >= 3 && last?.answer !== 'yes');
    reveal(out, section([`Stick ${st.stick.x.n} fell out`, `Xăm số ${st.stick.x.n} vừa rơi ra`],
      note(['Before reading it, toss the two moon blocks to ask whether it is the right one.', 'Trước khi nghe giải xăm, bạn gieo hai miếng keo để hỏi xem có đúng là xăm của mình không.']),
      st.tosses.map((t) => h('div', { class: 'keo-row' }, blocks(t), h('p', {}, KEO[t.answer]))),
      last?.answer === 'yes' ? '' : refused ? h('div', {}, last!.answer !== 'no' && h('p', {}, ['Three tosses without a yes: take another stick.', 'Bạn đã gieo ba lần mà vẫn chưa được keo, giờ bạn xin xăm khác nhé.']), button(['Shake again', 'Lắc xin lại'], () => { st.stick = null; st.tosses = []; wake(); shake(); }))
        : button(st.tosses.length ? ['Toss again', 'Gieo lại'] : ['Toss the blocks', 'Gieo keo'], () => { st.tosses.push(tossKeo()); show(); })),
    last?.answer === 'yes' && answer());
  };
  const shake = () => {
    if (busy) return;
    busy = true;
    out.replaceChildren();
    tube.classList.remove('shake');
    void tube.getBoundingClientRect(); // restart the animation
    tube.classList.add('shake');
    navigator.vibrate?.([25, 95, 25, 95, 25, 95, 25, 95, 25]); // light rattle, then done() at the end
    const mood = st.mood;
    setTimeout(() => { busy = false; tube.classList.remove('shake'); st.stick = { mood, x: drawStick(mood) }; st.tosses = []; if (tube.isConnected) { done(); show(); } }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 1100);
  };

  /** Phone shaking: three strong jolts within a second. iOS asks for permission first. */
  const listen = () => {
    stopShake?.();
    let jolts: number[] = [];
    const on = (e: DeviceMotionEvent) => {
      if (!tube.isConnected) { stopShake?.(); return; }
      const a = e.acceleration;
      if (!a || Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0) < 14) return;
      jolts = [...jolts.filter((t) => e.timeStamp - t < 1000), e.timeStamp];
      if (jolts.length >= 3 && !st.stick) { jolts = []; shake(); }
    };
    addEventListener('devicemotion', on);
    stopShake = () => { removeEventListener('devicemotion', on); stopShake = null; };
  };
  const phone = h('div', {});
  if (typeof DeviceMotionEvent !== 'undefined' && matchMedia('(pointer: coarse)').matches) {
    const ask = (DeviceMotionEvent as unknown as MotionPermission).requestPermission;
    listen(); // some browsers have the permission call but send events without it
    if (ask) phone.append(button(['Let me shake the phone', 'Cho phép lắc điện thoại'], () => { wake(); void ask.call(DeviceMotionEvent).then((r) => { if (r === 'granted') { listen(); phone.replaceChildren(note(['Now shake your phone.', 'Giờ bạn lắc điện thoại để xin xăm nhé.'])); } else phone.append(note(['The phone did not allow it. The Shake button works just as well.', 'Máy chưa cho phép ứng dụng nhận biết lúc bạn lắc điện thoại. Bạn bấm nút Lắc xăm cũng được.'])); }).catch(() => undefined); }, 'ghost'));
    else phone.append(note(['You can also shake your phone.', 'Bạn lắc điện thoại để xin xăm cũng được.']));
  }
  const drawIntro = () => { art.classList.toggle('wide-only', st.mood === 'serious'); art.replaceChildren(picture(st.mood === 'funny' ? 'laugh' : 'sticks')); intro.replaceChildren(h('span', {}, st.mood === 'serious' ? ['Think of one question, shake, then ask the moon blocks to confirm.', 'Bạn nghĩ tới một điều mình muốn hỏi, lắc ống xăm rồi gieo keo xem có đúng là xăm của mình không.'] : ['Master Goat is on duty. He is rude but means well.', 'Hôm nay tới lượt Thầy Dê trực. Thầy ăn nói hơi hỗn, được cái tốt bụng.'])); };
  drawIntro();
  if (st.stick) queueMicrotask(show);
  return h('div', {}, h('div', { class: 'with-art' }, art, section(['Shake the tube', 'Lắc ống xăm'],
    chips(['Style', 'Kiểu'], [['serious', ['Serious', 'Nghiêm túc']], ['funny', ['Funny', 'Hài hước']]] as const, st.mood, (v) => { st.mood = v; st.stick = null; st.tosses = []; out.replaceChildren(); drawIntro(); }), intro, tube, button(['Shake', 'Lắc xăm'], () => { st.stick = null; wake(); shake(); }), phone)), out);
}
