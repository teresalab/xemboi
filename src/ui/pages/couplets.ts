import '@fontsource/charm/latin-700.css';
import '@fontsource/charm/latin-ext-700.css';
import '@fontsource/charm/vietnamese-700.css';
import { COUPLETS, type Couplet, HAND_OVER, type Mood, THEMES, type Theme } from '../../data/couplets';
import { getLang, type T, tr } from '../../i18n';
import { pillarName, yearPillar } from '../../lib/canchi';
import { check, words } from '../../lib/couplet';
import { yearInFocus } from '../../lib/lunar';
import { todayVN } from '../../lib/time';
import { ART } from '../art';
import { button, chips, field, h, note, reveal, section } from '../dom';
import { FormError, form } from '../profile';
import { saveButton } from '../share';

const st = { mood: 'serious' as Mood, theme: 'goat' as Theme, now: null as Couplet | null, top: '', bottom: '', board: '', own: false };
const MASTER: Record<Mood, { name: T; art: 'goat' | 'thanh' }> = { serious: { name: ['Master Claude', 'Thầy Cao Lỗ Đức'], art: 'goat' }, funny: { name: ['Master GPT', 'Thầy Gia Phú Thành'], art: 'thanh' } };
type Piece = { top: string; bottom: string; board: string; art: 'goat' | 'thanh' };

/** Red paper on both sides, the board on top and the master between them. The words appear one after another. */
function hang(p: Piece): HTMLElement {
  const strip = (text: string, from: number) => { const w = words(text); return h('p', { class: 'strip', style: `--n:${w.length}` }, w.map((x, i) => h('span', { style: `--i:${from + i}` }, `${x} `))); };
  const [a, b, board] = [words(p.top), words(p.bottom), words(p.board)];
  return h('div', { class: 'hang', lang: 'vi' }, board.length > 0 && h('p', { class: 'board' }, board.map((x, i) => h('span', { style: `--i:${a.length + b.length + i}` }, `${x} `))),
    strip(p.top, 0), h('img', { class: 'arch', src: ART[p.art][0], alt: '', width: 880, height: 880 }), strip(p.bottom, a.length));
}

/** The same scene as a phone wallpaper, 1080 by 1920. */
async function draw(p: Piece): Promise<HTMLCanvasElement> {
  const [W, H] = [1080, 1920];
  const c = h('canvas', { width: W, height: H });
  const g = c.getContext('2d')!;
  const pic = h('img', { src: ART[p.art][0] });
  const [hasPic] = await Promise.all([pic.decode().then(() => true, () => false), document.fonts.load('700 100px Charm', p.top + p.bottom + p.board).catch(() => []), document.fonts.load('600 30px "Be Vietnam Pro"', 'Đinh Mùi').catch(() => [])]);
  const back = g.createRadialGradient(W / 2, 900, 100, W / 2, 900, 1250);
  back.addColorStop(0, '#5a1512'); back.addColorStop(1, '#1c0607');
  g.fillStyle = back; g.fillRect(0, 0, W, H);
  // Apricot petals, placed by a fixed rule so the picture is always the same.
  for (let i = 0; i < 46; i++) { const [x, y, r] = [(i * 397) % W, (i * 613 + 90) % H, 5 + (i * 7) % 9]; g.fillStyle = `rgb(243 198 95 / ${.18 + (i % 4) * .1})`; g.beginPath(); g.ellipse(x, y, r * 1.5, r, i, 0, 7); g.fill(); }
  const sheet = (x: number, y: number, w: number, t: number) => {
    const red = g.createLinearGradient(x, y, x + w, y + t); red.addColorStop(0, '#d3261d'); red.addColorStop(1, '#a51410');
    g.fillStyle = red; g.beginPath(); g.roundRect(x, y, w, t, 12); g.fill();
    g.strokeStyle = '#e9bd55'; g.lineWidth = 5; g.stroke(); g.lineWidth = 2; g.beginPath(); g.roundRect(x + 13, y + 13, w - 26, t - 26, 7); g.stroke();
  };
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const ink = (text: string, x: number, y: number, size: number, max: number) => {
    let s = size;
    do { g.font = `700 ${s}px Charm, "Be Vietnam Pro", serif`; s -= 3; } while (s > 20 && g.measureText(text).width > max);
    g.fillStyle = '#ffdf8a'; g.fillText(text, x, y);
  };
  const [y0, tall, w] = [570, 1130, 250];
  const lines = [words(p.top), words(p.bottom)];
  // One size for every word, set by the widest one.
  g.font = '700 100px Charm, serif';
  const size = Math.min(112, (tall - 60) / Math.max(...lines.map((l) => l.length)) * .8, (w - 46) / Math.max(...lines.flat().map((x) => g.measureText(x).width)) * 100);
  const board = words(p.board).join(' ');
  // The clock of a lock screen sits in the top fifth, so the board starts below it.
  if (board) { sheet(110, 330, W - 220, 190); ink(board, W / 2, 428, 118, W - 300); }
  lines.forEach((list, i) => {
    const x = i ? W - 60 - w : 60; const step = (tall - 60) / list.length;
    sheet(x, y0, w, tall);
    list.forEach((word, k) => ink(word, x + w / 2, y0 + 30 + step * (k + .5), size, w - 30));
  });
  if (hasPic) {
    const [x, y, pw, ph] = [330, 760, 420, 620];
    g.save(); g.beginPath(); g.roundRect(x, y, pw, ph, [210, 210, 16, 16]); g.save(); g.clip();
    // The faces sit a little off the middle of each square painting.
    const [sw, cx] = [pic.naturalHeight * pw / ph, p.art === 'goat' ? .43 : .55];
    g.drawImage(pic, Math.max(0, Math.min(pic.naturalWidth - sw, pic.naturalWidth * cx - sw / 2)), 0, sw, pic.naturalHeight, x, y, pw, ph); g.restore();
    g.strokeStyle = '#e9bd55'; g.lineWidth = 6; g.stroke(); g.restore();
  }
  const y = yearInFocus(todayVN());
  g.fillStyle = '#ffdf8a'; g.font = '700 54px Charm, serif'; g.fillText(`${pillarName(yearPillar(y))} ${y}`, W / 2, 1460);
  g.font = '600 28px "Be Vietnam Pro", sans-serif'; g.fillStyle = 'rgb(255 223 138 / .75)'; g.fillText(tr(['xemboi.app · for entertainment', 'xemboi.app · chỉ để giải trí']), W / 2, 1770);
  return c;
}
const save = (p: Piece) => saveButton('cau-doi', () => draw(p), ['Save as wallpaper or share', 'Lưu làm hình nền, chia sẻ']);

export default function page(): Node {
  const out = h('div', { 'aria-live': 'polite' });
  const show = (scroll = true) => {
    const c = st.now!;
    const who = MASTER[c.mood];
    const quips = HAND_OVER[c.mood];
    const piece: Piece = { ...c, art: who.art };
    const same = COUPLETS.filter((x) => x.theme === c.theme && x.mood === c.mood);
    const at = same.indexOf(c);
    const body = section([`${who.name[0]} writes`, `${who.name[1]} cho chữ`], hang(piece),
      h('blockquote', { class: 'pair-text', lang: 'vi' }, h('p', {}, c.top), h('p', {}, c.bottom), h('p', { class: 'note' }, `(${c.board})`)),
      getLang() === 'en' && h('p', {}, c.english),
      h('p', {}, h('strong', {}, who.name, ': '), quips[at % quips.length]!),
      h('div', { class: 'acts' }, same.length > 1 && button([`Another one (${at + 1}/${same.length})`, `Xin đôi khác (${at + 1}/${same.length})`], () => { st.now = same[(at + 1) % same.length]!; show(false); }), save(piece)),
      note(['By old custom the first line hangs on the right as you face the door.', 'Theo lối xưa, bạn đứng ngoài nhìn vào cửa rồi dán vế đầu bên tay phải.']));
    if (scroll) reveal(out, body); else out.firstElementChild!.replaceChildren(body);
  };
  const ask = form({
    title: ['Ask for a couplet', 'Xin chữ đầu năm'], button: ['Write it for me', 'Xin thầy cho chữ'], ran: st.now !== null,
    body: [chips(['Who writes?', 'Xin chữ của ai?'], [['serious', ['Master Claude, wise', 'Thầy Đức, nghiêm túc']], ['funny', ['Master GPT, cheeky', 'Thầy Thành, cà khịa']]] as const, st.mood, (v) => { st.mood = v; }),
      chips(['For whom?', 'Dành cho ai?'], THEMES, st.theme, (v) => { st.theme = v; })],
    submit: () => {
      const all = COUPLETS.filter((c) => c.theme === st.theme);
      const pool = all.filter((c) => c.mood === st.mood);
      if (!st.now || st.now.theme !== st.theme || (pool.length && st.now.mood !== st.mood)) st.now = (pool.length ? pool : all)[0]!;
      show();
    },
  });

  const mine = h('div', { 'aria-live': 'polite' });
  const box = (key: 'top' | 'bottom' | 'board', max: number) => { const i = h('input', { type: 'text', value: st[key], maxlength: max, autocomplete: 'off', lang: 'vi', oninput: () => { st[key] = i.value; } }); return i; };
  const own = form({
    title: ['Write your own', 'Tự ra câu đối'], button: ['Ask the master to mark it', 'Nhờ thầy chấm'], ran: st.own,
    body: [note(['Vietnamese couplets need equal length and opposite tones. The master checks both, then puts yours on red paper.', 'Con tự đặt câu đối, thích thì ghép cả tên người nhà vào. Thầy xem bằng trắc rồi viết lên giấy đỏ cho con.']),
      field(['First line', 'Vế đầu'], box('top', 70)), field(['Second line', 'Vế sau'], box('bottom', 70)), field(['Board above the door (optional)', 'Bốn chữ treo trên (không bắt buộc)'], box('board', 30))],
    submit: () => {
      const v = check(st.top, st.bottom);
      const [n, m] = v.count;
      if (n < 3 || m < 3) throw new FormError(['Each line needs at least three words.', 'Mỗi vế cần ít nhất ba chữ.']);
      if (n > 11 || m > 11) throw new FormError(['Eleven words a line is all the paper can hold.', 'Giấy chỉ đủ chỗ cho mười một chữ mỗi vế.']);
      st.own = true;
      const [a, b] = [words(st.top), words(st.bottom)];
      const marks: T[] = [];
      if (n !== m) marks.push([`The first line has ${n} words and the second ${m}. They must match.`, `Vế đầu có ${n} chữ mà vế sau có ${m} chữ. Con sửa lại cho hai vế có số chữ bằng nhau nhé.`]);
      else if (v.clash.length) marks.push([`Same kind of tone in both lines at word ${v.clash.map((i) => i + 1).join(', ')}: ${v.clash.map((i) => `${a[i]} / ${b[i]}`).join(', ')}.`, `Chữ thứ ${v.clash.map((i) => i + 1).join(', ')} của hai vế đang cùng thanh (${v.clash.map((i) => `${a[i]} / ${b[i]}`).join(', ')}). Con đổi một bên sang ${v.clash.length > 1 ? 'thanh khác' : v.tones[0][v.clash[0]!] ? 'thanh trắc' : 'thanh bằng'} là được.`]);
      if (!v.endings) marks.push(['The first line should end on a sharp tone and the second on a level one.', 'Chữ cuối vế đầu nên mang thanh trắc (sắc, hỏi, ngã, nặng), chữ cuối vế sau nên mang thanh bằng (ngang, huyền).']);
      if (v.repeated.length) marks.push([`The same word stands in the same place: ${v.repeated.map((i) => a[i]).join(', ')}.`, `Hai vế trùng chữ ở cùng một chỗ: ${v.repeated.map((i) => a[i]).join(', ')}.`]);
      const piece: Piece = { top: st.top, bottom: st.bottom, board: st.board, art: v.ok ? 'goat' : 'thanh' };
      const row = (w: string[], t: boolean[]) => h('p', { class: 'tones', lang: 'vi' }, w.map((x, i) => h('span', { class: v.clash.includes(i) ? 'off' : '' }, x, h('small', {}, t[i] ? ['level', 'bằng'] : ['sharp', 'trắc']))));
      reveal(mine, section(v.ok ? ['Well made', 'Chỉnh lắm con'] : ['Nearly there', 'Gần được rồi con'],
        v.ok ? h('p', {}, ['Master Claude: the length and the tones are right. Whether the meanings answer each other, your guests will tell you.', 'Thầy Đức chấm: số chữ đủ, bằng trắc đúng chỗ. Còn hai vế đối ý có hay không thì để khách tới nhà khen.'])
          : [h('p', {}, ['Master GPT: hang it anyway if you like, nobody at the party counts tones. But by the rules:', 'Thầy Thành chấm: con thích thì cứ treo, khách lo ăn chứ ai ngồi đếm bằng trắc. Nhưng theo luật thì:']), h('ul', {}, marks.map((x) => h('li', {}, x)))],
        row(a, v.tones[0]), row(b, v.tones[1]), hang(piece), save(piece)));
    },
  });
  return h('div', {}, ask, out, own, mine);
}
