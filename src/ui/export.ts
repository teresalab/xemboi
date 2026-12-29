/** "Keep the full reading": lays the whole result out on A4 pages, as a PDF or as pictures. Everything happens on the device. */
import { type T, tr } from '../i18n';
import { imagePdf, pageBreak } from '../lib/pdf';
import { todayVN } from '../lib/time';
import { menuArt } from './art';
import { button, field, h } from './dom';
import { encode, handOver } from './share';

const [W, H, SIDE, TOP, FOOT] = [1240, 1754, 90, 90, 100];
const WIDE = 840; // layout width in CSS pixels, enough for the twelve palaces side by side
const SCALE = (W - 2 * SIDE) / WIDE;
type G = CanvasRenderingContext2D;
interface Op { a: number; b: number; draw: (g: G) => void }

const seen = (c: string) => c !== 'transparent' && !/^rgba\(.*, 0\)$/.test(c) && !/\/ 0\)$/.test(c);

/** Reads boxes, words and pictures off a laid-out element, so they can be drawn again on any page. */
async function read(root: HTMLElement): Promise<{ ops: Op[]; keep: [number, number][]; height: number }> {
  const base = root.getBoundingClientRect();
  const ops: Op[] = [];
  const keep: [number, number][] = [];
  const range = document.createRange();
  const at = (r: DOMRect) => ({ x: r.left - base.left, y: r.top - base.top, w: r.width, t: r.height });
  const picture = async (el: Element, r: DOMRect, src: string, arch: boolean) => {
    const img = h('img', { src });
    if (!await img.decode().then(() => true, () => false)) return;
    const { x, y, w, t } = at(r);
    keep.push([y, y + t]);
    ops.push({ a: y, b: y + t, draw: (g) => {
      if (!arch) { g.drawImage(img, x, y, w, t); return; }
      g.save(); g.beginPath(); g.roundRect(x, y, w, t, [w / 2, w / 2, 8, 8]); g.save(); g.clip(); g.drawImage(img, x, y, w, t); g.restore(); g.strokeStyle = '#c79a3b'; g.lineWidth = 3; g.stroke(); g.restore();
    } });
  };
  const words = (node: Text, cs: CSSStyleDeclaration) => {
    const s = node.data;
    const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const lines: { x: number; y: number; t: number; text: string }[] = [];
    for (const m of s.matchAll(/\S+/g)) {
      range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
      for (const r of range.getClientRects()) { // a word split over two lines is rare; its first rectangle gets the text
        const { x, y, t } = at(r);
        const last = lines.at(-1);
        if (last && Math.abs(last.y - y) < 2) last.text += ` ${m[0]}`; else lines.push({ x, y, t, text: m[0] });
        break;
      }
    }
    const { color } = cs;
    for (const l of lines) {
      keep.push([l.y, l.y + l.t]);
      ops.push({ a: l.y, b: l.y + l.t, draw: (g) => { g.font = font; g.fillStyle = color; const m = g.measureText('x'); g.fillText(l.text, l.x, l.y + (l.t - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent); } });
    }
  };
  const walk = async (el: Element): Promise<void> => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const r = el.getBoundingClientRect();
    if (el instanceof SVGElement) {
      const copy = el.cloneNode(true) as SVGElement;
      const [from, to] = [[el, ...el.querySelectorAll('*')], [copy, ...copy.querySelectorAll('*')]];
      from.forEach((x, i) => { const c = getComputedStyle(x); to[i]!.setAttribute('style', ['fill', 'stroke', 'stroke-width', 'opacity', 'font-size', 'font-weight', 'font-family', 'text-anchor', 'dominant-baseline'].map((k) => `${k}:${c.getPropertyValue(k)}`).join(';')); });
      copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); copy.setAttribute('width', String(r.width * 2)); copy.setAttribute('height', String(r.height * 2));
      await picture(el, r, `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`, false);
      return;
    }
    if (el instanceof HTMLImageElement) { await picture(el, r, el.src, el.classList.contains('arch')); return; }
    const { x, y, w, t } = at(r);
    const [bl, bt, bb] = [parseFloat(cs.borderLeftWidth), parseFloat(cs.borderTopWidth), parseFloat(cs.borderBottomWidth)];
    if (seen(cs.backgroundColor) && w > 0 && t > 0) {
      const { backgroundColor } = cs;
      const radius = Math.min(cs.borderTopLeftRadius.endsWith('%') ? w / 2 : parseFloat(cs.borderTopLeftRadius) || 0, w / 2, t / 2);
      ops.push({ a: y, b: y + t, draw: (g) => { g.fillStyle = backgroundColor; g.beginPath(); g.roundRect(x, y, w, t, radius); g.fill(); } });
    }
    if (bl || bt || bb) {
      const colour = [cs.borderLeftColor, cs.borderTopColor, cs.borderBottomColor] as const;
      ops.push({ a: y, b: y + t, draw: (g) => {
        if (bl && bt && bb) { g.strokeStyle = colour[0]; g.lineWidth = bl; g.beginPath(); g.roundRect(x + bl / 2, y + bl / 2, w - bl, t - bl, Math.min(parseFloat(cs.borderTopLeftRadius) || 0, w / 2, t / 2)); g.stroke(); return; }
        if (bl) { g.fillStyle = colour[0]; g.fillRect(x, y, bl, t); }
        if (bt) { g.fillStyle = colour[1]; g.fillRect(x, y, w, bt); }
        if (bb) { g.fillStyle = colour[2]; g.fillRect(x, y + t - bb, w, bb); }
      } });
    }
    if (el.matches('.laso, .yr-bars, .nine, .badge, .meter, .cover')) keep.push([y, y + t]);
    if (t < 330 && el.matches('li, article, dl, .bars, .part, .say, .final')) keep.push([y, y + t]); // short items stay in one piece
    if (el.matches('.eyebrow')) keep.push([y, y + t + 150]); // the small line above a title goes with it
    if (/^H[1-6]$|^SUMMARY$/.test(el.tagName)) keep.push([y, y + t + 74]); // never leave a heading alone at the foot of a page
    if (el.tagName === 'H2') ops.push({ a: y, b: y + t + 8, draw: (g) => { g.fillStyle = '#8fbfae'; g.beginPath(); g.roundRect(x, y + t + 3, 84, 4, 2); g.fill(); } });
    if (el.tagName === 'LI' && cs.display === 'list-item' && cs.listStyleType !== 'none') ops.push({ a: y, b: y + t, draw: (g) => { g.fillStyle = cs.color; g.beginPath(); g.arc(x - 11, y + 13, 2.6, 0, 7); g.fill(); } });
    for (const c of el.childNodes) { if (c instanceof Text) words(c, cs); else if (c instanceof Element) await walk(c); }
  };
  await walk(root);
  return { ops, keep, height: base.height };
}

export interface Keep { id: string; title: T; /** Birth details, shown only when the visitor agrees. */ birth: T | string }
async function make(source: HTMLElement, k: Keep, who: string, birth: boolean, step: (n: number, all: number) => void): Promise<{ jpegs: Blob[]; pdf: File }> {
  const t = todayVN();
  const stage = h('div', { class: `export${birth ? '' : ' no-birth'}`, 'aria-hidden': 'true' },
    h('div', { class: 'cover' }, h('img', { class: 'arch', src: menuArt(k.id) }), h('div', {}, h('p', { class: 'eyebrow' }, 'Xem Bói'), h('h1', {}, k.title), who && h('p', { class: 'who' }, who), birth && h('p', {}, k.birth),
      h('p', { class: 'note' }, [`Read on ${t.d}/${t.m}/${t.y}`, `Coi ngày ${t.d}/${t.m}/${t.y}`]))));
  for (const b of source.querySelectorAll(':scope > .block:not(.keep), :scope > .warn')) stage.append(b.cloneNode(true));
  stage.querySelectorAll('button:not(.yr-bar), .share, .acts, .btn, .yr-panel, .on-screen, input').forEach((x) => { x.remove(); });
  stage.querySelectorAll('details').forEach((d) => { d.open = true; });
  document.body.append(stage);
  try {
    await Promise.all([document.fonts.ready, document.fonts.load('400 20px "Yeseva One"', 'Tử Vi Đinh Mùi'), document.fonts.load('600 16px "Be Vietnam Pro"', 'Tử Vi'), stage.querySelector('img')!.decode().catch(() => {})]);
    const { ops, keep, height } = await read(stage);
    const room = (H - TOP - FOOT) / SCALE;
    const cuts = [0];
    while (height - cuts.at(-1)! > room) cuts.push(pageBreak(cuts.at(-1)!, cuts.at(-1)! + room, keep));
    cuts.push(height);
    const jpegs: Blob[] = [];
    const c = h('canvas', { width: W, height: H });
    const g = c.getContext('2d')!;
    const all = cuts.length - 1;
    for (let i = 0; i < all; i++) {
      step(i + 1, all);
      const [a, b] = [cuts[i]!, cuts[i + 1]!];
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#b3261e'; g.fillRect(0, 0, W, 14);
      g.save(); g.beginPath(); g.rect(0, TOP - 4, W, (b - a) * SCALE + 6); g.clip();
      g.translate(SIDE, TOP - a * SCALE); g.scale(SCALE, SCALE);
      for (const o of ops) if (o.b > a && o.a < b) o.draw(g);
      g.restore();
      g.fillStyle = '#53606a'; g.font = '400 22px "Be Vietnam Pro", sans-serif';
      g.fillText(tr(['xemboi.app · for entertainment', 'xemboi.app · chỉ để giải trí']), SIDE, H - 44);
      g.textAlign = 'right'; g.fillText(`${i + 1} / ${all}`, W - SIDE, H - 44); g.textAlign = 'left';
      jpegs.push(await encode(c, 'image/jpeg', .86));
    }
    const pages = await Promise.all(jpegs.map(async (j) => ({ jpeg: new Uint8Array(await j.arrayBuffer()), width: W, height: H })));
    const name = [tr(k.title), who].filter(Boolean).join(' - ');
    return { jpegs, pdf: new File([imagePdf(pages, name)], `${k.id}.pdf`, { type: 'application/pdf' }) };
  } finally { stage.remove(); }
}

/** Browsers inside chat apps usually refuse downloads, so pictures come first there. */
const inApp = () => /Zalo|FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|BytedanceWebview/i.test(navigator.userAgent);

/** What was filled in for the cover, kept while the same person's reading is redrawn (another year, the other language). */
let cover = { of: '', who: '', birth: false };

export function keepBlock(k: Keep): HTMLElement {
  const of = `${k.id} ${(typeof k.birth === 'string' ? k.birth : k.birth[1]).replace(/[^\d/:]+/g, ' ')}`;
  if (cover.of !== of) cover = { of, who: '', birth: false };
  const mine = cover;
  const who = h('input', { type: 'text', maxlength: 40, autocomplete: 'off', value: mine.who, oninput: () => { mine.who = who.value; } });
  const birth = h('input', { type: 'checkbox', checked: mine.birth, onchange: () => { mine.birth = birth.checked; } });
  const status = h('p', { class: 'note', role: 'status' });
  const out = h('div', { class: 'kept' });
  let urls: string[] = [];
  const go = button(['Make the full copy', 'Tạo bản đầy đủ'], () => void run());
  const run = async () => {
    go.disabled = true; out.replaceChildren(); urls.forEach((u) => { URL.revokeObjectURL(u); }); urls = [];
    status.textContent = tr(['Laying out the pages…', 'Đang dàn trang…']);
    await new Promise((r) => { setTimeout(r, 30); }); // let the message appear first
    try {
      const { jpegs, pdf } = await make(box.parentElement!, k, who.value.trim(), birth.checked, (n, all) => { status.textContent = tr([`Page ${n} of ${all}…`, `Đang viết trang ${n} trên ${all}…`]); });
      const mb = (pdf.size / 1e6).toFixed(1);
      status.textContent = tr([`Ready: ${jpegs.length} pages.`, `Đã làm xong cả ${jpegs.length} trang.`]);
      const shots = jpegs.map((j, i) => new File([j], `${k.id}-${i + 1}.jpg`, { type: 'image/jpeg' }));
      const canSend = matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: shots });
      urls = jpegs.map((j) => URL.createObjectURL(j));
      out.replaceChildren(h('div', { class: 'acts' }, button([`Save the PDF (${mb} MB)`, `Tải PDF (${mb} MB)`], () => void handOver(pdf), inApp() ? 'ghost' : ''),
        canSend && button(['Save or send as pictures', 'Lưu hoặc gửi bằng ảnh'], () => void navigator.share({ files: shots }).catch(() => {}), 'ghost')),
        h('p', { class: 'note' }, inApp() ? ['If the PDF does not download inside this app, press and hold each page below to save it, or open xemboi.app in your normal browser.', 'Nếu bạn không tải được tệp PDF trong ứng dụng này, hãy nhấn giữ từng trang bên dưới để lưu ảnh hoặc mở xemboi.app bằng trình duyệt của máy.'] : ['You can also press and hold a page below to save just that one.', 'Bạn muốn lưu riêng trang nào thì nhấn giữ trang đó bên dưới.']),
        h('div', { class: 'sheets' }, urls.map((u, i) => h('img', { src: u, width: W, height: H, alt: tr([`Page ${i + 1}`, `Trang ${i + 1}`]) }))));
    } catch (e) { console.error(e); status.textContent = tr(['The copy could not be made. Please try again.', 'Chưa tạo được bản đầy đủ, bạn thử lại nhé.']); }
    go.disabled = false;
  };
  const box = h('section', { class: 'block keep' }, h('h2', {}, ['Keep the full reading', 'Lưu bản đầy đủ']),
    h('p', {}, ['The whole reading on A4 pages, ready to print or keep. It is made on your device and goes nowhere.', 'Toàn bộ bài luận được dàn trang theo khổ A4 để bạn in ra hoặc lưu lại. Tệp được tạo ngay trên máy bạn, không gửi đi đâu cả.']),
    field(['Name on the cover (optional)', 'Tên ghi ở bìa (không bắt buộc)'], who), h('label', { class: 'check' }, birth, h('span', {}, ['Show the birth date and time', 'Ghi cả ngày giờ sinh'])), h('div', { class: 'acts' }, go), status, out);
  return box;
}
