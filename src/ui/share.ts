/** Draws a paper slip on a canvas and shares or downloads it. Nothing is uploaded. */
import { type T, tr } from '../i18n';
import { ART, type Art, menuArt } from './art';
import { button, h } from './dom';

export interface Slip { top: T | string; title: T | string; lines: readonly string[]; foot: T | string; centre?: boolean; art: Art | null; /** Module whose small painting heads the slip. */ emblem?: string; cards?: readonly { src: string; reversed: boolean }[] }

function wrap(g: CanvasRenderingContext2D, text: string, max: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && g.measureText(next).width > max) { out.push(line); line = word; } else line = next;
  }
  return [...out, line];
}

export const FOOT: T = ['Xem Bói · for entertainment', 'Xem Bói · chỉ để giải trí'];

export async function drawSlip(x: Slip): Promise<HTMLCanvasElement> {
  const W = 1080;
  const M = 110;
  const text = (t: T | string) => (typeof t === 'string' ? t : tr(t));
  const all = [text(x.top), text(x.title), ...x.lines, text(x.foot)].join('');
  const [slab, body, bold] = ['72px "Yeseva One"', '40px "Be Vietnam Pro"', '600 34px "Be Vietnam Pro"'];
  const pic = h('img', { src: x.art ? ART[x.art][0] : '' });
  const hasPic = x.art !== null && await pic.decode().then(() => true, () => false); // offline before the first view: plain slip
  const cards = await Promise.all((x.cards ?? []).map(async (c) => { const img = h('img', { src: c.src }); return { img, reversed: c.reversed, ok: await img.decode().then(() => true, () => false) }; }));
  // Up to five cards in a row, fitted to the slip.
  const perRow = cards.length > 5 ? 5 : cards.length;
  const cw = perRow ? Math.min(300, (W - 200 - (perRow - 1) * 18) / perRow) : 0;
  const ch = cw * 1.75;
  const cardsTop = perRow ? Math.ceil(cards.length / perRow) * (ch + 18) + 20 : 0;
  const badge = x.emblem ? h('img', { src: menuArt(x.emblem) }) : null;
  const hasBadge = badge !== null && await badge.decode().then(() => true, () => false);
  const top = hasPic ? 600 : hasBadge ? 430 : cardsTop;
  await Promise.all([slab, body, bold].map((f) => document.fonts.load(f, all).catch(() => [])));
  const c = h('canvas', { width: W, height: 10 });
  let g = c.getContext('2d')!;
  g.font = slab;
  const title = wrap(g, text(x.title), W - 2 * M);
  g.font = body;
  const rows = x.lines.map((l) => wrap(g, l, W - 2 * M));
  c.height = Math.max(1080, top + 330 + title.length * 88 + rows.reduce((s, r) => s + r.length * 58 + 18, 0) + 190);
  g = c.getContext('2d')!; // resizing resets the context
  g.fillStyle = '#b9141b'; g.fillRect(0, 0, W, c.height);
  g.fillStyle = '#fbfcfa'; g.fillRect(48, 48, W - 96, c.height - 96);
  if (hasPic) {
    const w = W - 96;
    const src = pic.naturalWidth;
    const cut = src * (top + 20) / w;
    g.drawImage(pic, 0, Math.min(src - cut, src * .03), src, cut, 48, 48, w, top + 20);
  }
  if (hasBadge) {
    const [w, tall, x0, y0] = [320, 416, (W - 320) / 2, 92];
    g.save(); g.beginPath(); g.roundRect(x0, y0, w, tall, [160, 160, 14, 14]); g.save(); g.clip(); g.drawImage(badge!, x0, y0, w, tall); g.restore();
    g.strokeStyle = '#c79a3b'; g.lineWidth = 6; g.stroke(); g.restore();
  }
  cards.forEach(({ img, reversed, ok }, i) => {
    if (!ok) return;
    const inRow = Math.min(perRow, cards.length - Math.floor(i / perRow) * perRow);
    const cx = W / 2 + ((i % perRow) - (inRow - 1) / 2) * (cw + 18);
    const cy = 92 + Math.floor(i / perRow) * (ch + 18) + ch / 2;
    g.save(); g.translate(cx, cy); if (reversed) g.rotate(Math.PI);
    g.drawImage(img, -cw / 2, -ch / 2, cw, ch); g.strokeStyle = '#c79a3b'; g.lineWidth = 4; g.strokeRect(-cw / 2, -ch / 2, cw, ch); g.restore();
  });
  g.strokeStyle = '#0b5d3b'; g.lineWidth = 4; g.strokeRect(70, top + 90 - (hasPic ? 0 : 20), W - 140, c.height - top - 160 + (hasPic ? 0 : 20));
  g.textAlign = 'center';
  g.fillStyle = '#0b5d3b'; g.font = bold; g.fillText(text(x.top), W / 2, top + 170);
  g.fillStyle = '#b9141b'; g.font = slab;
  let y = top + 275;
  for (const l of title) { g.fillText(l, W / 2, y); y += 88; }
  g.fillStyle = '#16241d'; g.font = body; g.textAlign = x.centre ? 'center' : 'left';
  y += 20;
  for (const r of rows) { for (const l of r) { g.fillText(l, x.centre ? W / 2 : M, y); y += 58; } y += 18; }
  g.textAlign = 'center'; g.fillStyle = '#52635a'; g.font = bold; g.fillText(text(x.foot), W / 2, c.height - 110);
  return c;
}

/** Hands a file over: the share sheet on phones that have one, a download elsewhere. False when the visitor changed their mind. */
export async function handOver(file: File): Promise<boolean> {
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return true; } catch (e) { if ((e as Error).name === 'AbortError') return false; }
  }
  const url = URL.createObjectURL(file);
  h('a', { href: url, download: file.name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  return true;
}
export const encode = (c: HTMLCanvasElement, type = 'image/png', quality?: number) => new Promise<Blob>((ok, no) => { c.toBlob((b) => (b ? ok(b) : no(new Error('encode'))), type, quality); });

export const shareButton = (name: string, slip: () => Slip): HTMLElement => saveButton(name, () => drawSlip(slip()));
export function saveButton(name: string, draw: () => Promise<HTMLCanvasElement>, label: T = ['Save or share as image', 'Lưu hoặc chia sẻ ảnh']): HTMLElement {
  const status = h('span', { class: 'note', role: 'status' });
  const go = async () => {
    status.textContent = '';
    try {
      if (!await handOver(new File([await encode(await draw())], `${name}.png`, { type: 'image/png' }))) return;
      status.append(tr(['Image saved.', 'Đã lưu ảnh.']));
    } catch { status.append(tr(['Could not make the image.', 'Không tạo được ảnh.'])); }
  };
  return h('div', { class: 'actions share' }, button(label, () => void go(), 'ghost'), status);
}
