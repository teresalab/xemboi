import { BLESSINGS, type Blessing, TEASE } from '../../data/blessings';
import { READY } from '../../data/words';
import { getLang, type T, tr } from '../../i18n';
import { pillarName, yearPillar } from '../../lib/canchi';
import { yearInFocus } from '../../lib/lunar';
import { todayVN } from '../../lib/time';
import { button, h, reveal, section } from '../dom';
import { type Master, sealUrl } from '../seals';
import { saveButton } from '../share';
import { write } from '../write';

const KEY = 'xemboi.chu';
const NAME: Record<Master, T> = { duc: ['Master Claude', 'Thầy Cao Lỗ Đức'], thanh: ['Master GPT', 'Thầy Gia Phú Thành'] };
const FACE: Record<Master, string> = { duc: '/art/xin-chu-duc.webp', thanh: '/art/xin-chu-thanh.webp' };
const ink = (b: Blessing, who: Master) => `/art/chu/${b.id}-${who}.webp`;
const year = () => { const y = yearInFocus(todayVN()); return `${pillarName(yearPillar(y))} ${y}`; };
interface Gift { day: string; id: string; who: Master; asked: number }
let kept: Gift | null = null;

/** Chance picks the word and the master. One word a day, so it feels given rather than chosen. */
function draw(): { gift: Gift; b: Blessing; fresh: boolean } {
  const t = todayVN();
  const day = `${t.y}-${t.m}-${t.d}`;
  try { kept = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Gift | null; } catch { /* private mode: remembered until the page closes */ }
  const pool = BLESSINGS.flatMap((b) => (['duc', 'thanh'] as const).filter((who) => READY.includes(`${b.id}-${who}`)).map((who) => ({ b, who })));
  const old = kept?.day === day && pool.some((x) => x.b.id === kept!.id && x.who === kept!.who);
  if (old) kept!.asked += 1;
  else {
    const others = pool.filter((x) => x.b.id !== kept?.id); // not the same word two days running
    const from = others.length ? others : pool;
    const x = from[crypto.getRandomValues(new Uint32Array(1))[0]! % from.length]!;
    kept = { day, id: x.b.id, who: x.who, asked: 0 };
  }
  try { localStorage.setItem(KEY, JSON.stringify(kept)); } catch { /* private mode */ }
  return { gift: kept!, b: BLESSINGS.find((b) => b.id === kept!.id)!, fresh: !old };
}

async function picture(b: Blessing, who: Master): Promise<HTMLCanvasElement> {
  const [W, H] = [1080, 1920];
  const c = h('canvas', { width: W, height: H });
  const g = c.getContext('2d')!;
  const [paper, word, stamp] = ['/art/paper.webp', ink(b, who), sealUrl(who)].map((src) => h('img', { src }));
  const [hasPaper] = await Promise.all([paper!.decode().then(() => true, () => false), word!.decode(), stamp!.decode(), document.fonts.load('600 30px "Be Vietnam Pro"', 'Đinh Mùi').catch(() => [])]);
  g.fillStyle = '#e6d8b6'; g.fillRect(0, 0, W, H);
  if (hasPaper) g.drawImage(paper!, 0, 0, W, H);
  // Below the clock of a lock screen, above its buttons.
  const s = Math.min(900 / word!.naturalWidth, 1120 / word!.naturalHeight);
  const [w, t] = [word!.naturalWidth * s, word!.naturalHeight * s];
  g.globalCompositeOperation = 'multiply';
  g.drawImage(word!, (W - w) / 2, 940 - t / 2, w, t);
  g.drawImage(stamp!, 790, 1500, 170, 170);
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = 'rgb(74 52 26 / .85)'; g.font = '600 30px "Be Vietnam Pro", sans-serif';
  g.fillText(year(), 120, 1590);
  g.font = '400 25px "Be Vietnam Pro", sans-serif'; g.fillText(tr(['xemboi.app · for entertainment', 'xemboi.app · chỉ để giải trí']), 120, 1634);
  return c;
}

export default function page(): Node {
  const out = h('div', { 'aria-live': 'polite' });
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ask = button(['Ask for a word', 'Xin chữ'], () => void give());
  const line = h('p', { class: 'note', role: 'status' });
  const show = async (gift: Gift, b: Blessing, fresh: boolean) => {
    const pic = h('img', { class: 'chu-ink', src: ink(b, gift.who), alt: b.word, lang: 'vi' });
    const paper = h('div', { class: 'chu' }, pic, h('p', { class: 'chu-year' }, year()));
    const sheet = h('div', { class: 'desk' }, paper);
    const box = section([`“${b.word}”: ${b.english}`, `Chữ của bạn: ${b.word}`], sheet);
    const seal = () => paper.append(h('img', { class: 'chu-seal', src: sealUrl(gift.who), alt: tr(NAME[gift.who]) }));
    if (fresh && !calm) {
      const title = box.querySelector('h2')!;
      const real = title.textContent;
      title.textContent = tr([`${NAME[gift.who][0]} is writing…`, `${NAME[gift.who][1]} đang viết…`]);
      const hint = h('p', { class: 'note' }, gift.who === 'duc' ? ['He presses down, breathes, and will not be hurried. Tap the paper if you cannot wait.', 'Thầy ghì bút từng nét, giục cũng không lẹ hơn đâu. Nôn quá thì chạm vào tờ giấy.'] : ['He rolls up his sleeve first. Tap the paper if you cannot wait.', 'Thầy xắn tay áo rồi, coi chừng văng mực. Nôn quá thì chạm vào tờ giấy.']);
      box.append(hint);
      pic.style.opacity = '0';
      reveal(out, box);
      await pic.decode().catch(() => undefined);
      const rows = b.word.includes(' ') ? 2 : 1;
      await write(sheet, pic, rows, (gift.who === 'duc' ? 10_500 : 8000) + (rows - 1) * 3500);
      pic.style.opacity = '';
      if (!box.isConnected) return;
      hint.remove(); title.textContent = real;
      paper.classList.add('fresh'); navigator.vibrate?.(60);
    } else reveal(out, box);
    seal();
    box.append(h('p', { class: 'lead' }, b.meaning),
      h('div', { class: 'scholar' }, h('img', { src: FACE[gift.who], alt: '' }), h('blockquote', {}, h('strong', {}, NAME[gift.who]), h('p', {}, b.says[gift.who]))),
      saveButton(`chu-${b.id}-${gift.who}`, () => picture(b, gift.who), ['Save as wallpaper or share', 'Lưu làm hình nền, chia sẻ']));
  };
  const give = async () => {
    ask.disabled = true;
    const { gift, b, fresh } = draw();
    if (fresh) {
      line.textContent = tr(['The master is grinding the ink…', 'Thầy đang mài mực…']);
      const pic = h('img', { src: ink(b, gift.who) });
      const ok = await Promise.all([pic.decode().then(() => true, () => false), new Promise((r) => { setTimeout(r, calm ? 0 : 1100); })]).then(([x]) => x);
      if (!ok) { line.textContent = tr(['The ink has not arrived. Check the connection and ask again.', 'Thầy chưa gửi chữ tới tay con được. Con kiểm tra lại mạng rồi xin chữ lần nữa nhé.']); try { localStorage.removeItem(KEY); } catch { /* private mode */ } kept = null; ask.disabled = false; return; }
      line.textContent = '';
    } else line.textContent = tr(TEASE[(gift.asked - 1) % TEASE.length]!);
    await show(gift, b, fresh);
    ask.disabled = false;
  };
  const intro = section(['Ask for a word', 'Xin chữ đầu năm'],
    h('p', {}, ['At Tết people queue for a word written by a scholar and hang it at home all year. Here you do not choose it. Chance does.', 'Tết đến, người ta xếp hàng xin thầy đồ một chữ về treo trong nhà suốt năm. Ở đây bạn không chọn chữ trước, thầy cho chữ nào là bạn có duyên với chữ đó.']),
    h('ul', { class: 'scholars' }, (['duc', 'thanh'] as const).map((who) => h('li', {}, h('img', { src: FACE[who], alt: '' }), h('strong', {}, NAME[who]), h('span', {}, who === 'duc' ? ['Writes slowly, breathes, writes again', 'Viết chậm rãi, nét mộc và tĩnh'] : ['One breath, one sweep, ink on the ceiling', 'Viết liền một hơi, nét phóng khoáng'])))),
    h('div', { class: 'acts' }, ask), line);
  if (getLang() === 'en') intro.append(h('p', { class: 'note' }, 'The word is written in Vietnamese, with its meaning underneath.'));
  return h('div', {}, intro, out);
}
