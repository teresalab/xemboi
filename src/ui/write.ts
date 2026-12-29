/** A brush that writes a painted word stroke by stroke. */
import { type Dot, SPREAD, pace, strokes } from '../lib/brush';
import { h, s } from './dom';

const GRID = 150;
/** Fills `sheet` (which holds the finished picture, hidden meanwhile) over `ms`. Resolves when done, tapped, or gone. */
export function write(sheet: HTMLElement, pic: HTMLImageElement, rows: number, ms: number): Promise<void> {
  // Drawn at the size it is shown, or thin strokes turn jagged.
  const shown = Math.min(1, Math.min(pic.clientWidth / pic.naturalWidth, pic.clientHeight / pic.naturalHeight) * devicePixelRatio || 1);
  const [W, H] = [Math.round(pic.naturalWidth * shown), Math.round(pic.naturalHeight * shown)];
  const [gw, gh] = [GRID, Math.round(GRID * H / W)];
  const small = h('canvas', { width: gw, height: gh }).getContext('2d', { willReadFrequently: true })!;
  small.drawImage(pic, 0, 0, gw, gh);
  const px = small.getImageData(0, 0, gw, gh).data;
  const path = strokes(Uint8Array.from({ length: gw * gh }, (_, i) => (px[i * 4 + 3]! > 90 ? 1 : 0)), gw, gh, rows);
  if (!path.length) return Promise.resolve();
  const share = pace(path);
  const steps: (Dot & { at: number; first: boolean })[] = [];
  let sum = 0;
  path.forEach((line, k) => line.forEach((d, i) => { steps.push({ ...d, at: sum, first: i === 0 }); sum += share[k]![i]!; }));

  const page = h('canvas', { class: 'chu-ink', width: W, height: H, 'aria-hidden': 'true' });
  const g = page.getContext('2d')!;
  const wet = h('canvas', { width: W, height: H }).getContext('2d')!;
  wet.lineCap = 'round';
  const ink = h('canvas', { width: W, height: H }).getContext('2d')!;
  ink.imageSmoothingQuality = 'high'; ink.drawImage(pic, 0, 0, W, H);
  const k = W / gw;
  const brush = s('svg', { viewBox: '0 0 100 300', class: 'brush', 'aria-hidden': 'true' },
    s('path', { d: 'M42 0H58L56 205H44z', fill: '#a9763a' }), s('path', { d: 'M43 60H57M43 130H57', stroke: '#7a4f22', 'stroke-width': 3 }), s('path', { d: 'M41 200H59V220H41z', fill: '#5d2f16' }),
    s('path', { d: 'M41 220C30 245 38 275 50 300C62 275 70 245 59 220z', fill: '#17120e' }));
  pic.style.opacity = '0';
  pic.after(page); sheet.append(brush);

  return new Promise((done) => {
    const start = performance.now();
    let i = 0;
    const end = () => {
      sheet.removeEventListener('click', end); cancelAnimationFrame(frame);
      brush.remove(); pic.style.opacity = ''; page.classList.add('dried'); // the finished picture shows through underneath
      setTimeout(() => page.remove(), 400);
      done();
    };
    const tick = (now: number) => {
      if (!sheet.isConnected) { done(); return; }
      const t = (now - start) / ms;
      while (i < steps.length && steps[i]!.at <= t) {
        const [b, a] = [steps[i]!, steps[i - 1]];
        wet.lineWidth = (b.r + SPREAD) * 2 * k;
        wet.beginPath(); wet.moveTo((b.first || !a ? b : a).x * k, (b.first || !a ? b : a).y * k); wet.lineTo(b.x * k + .01, b.y * k); wet.stroke();
        if (b.first) navigator.vibrate?.(8);
        i++;
      }
      g.globalCompositeOperation = 'copy'; g.drawImage(wet.canvas, 0, 0);
      g.globalCompositeOperation = 'source-in'; g.drawImage(ink.canvas, 0, 0);
      const [b, a] = [steps[Math.min(i, steps.length - 1)]!, steps[Math.max(0, i - 1)]!];
      // Between strokes the brush lifts and travels to where the next one begins.
      const [box, fit] = [page.getBoundingClientRect(), sheet.getBoundingClientRect()];
      const scale = Math.min(box.width / W, box.height / H);
      const f = Math.min(1, Math.max(0, (t - a.at) / (b.at - a.at || 1)));
      const lift = b.first && i ? Math.sin(Math.PI * f) : 0;
      const [x, y] = [a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f];
      const press = a.r / 9;
      brush.setAttribute('style', `left:${box.left - fit.left + (box.width - W * scale) / 2 + x * k * scale}px;top:${box.top - fit.top + (box.height - H * scale) / 2 + y * k * scale - lift * 26}px;transform:translate(-50%,-100%) rotate(${16 + press * 5 - lift * 6}deg) scaleY(${1 - press * .05})`);
      if (t >= 1.02) { end(); return; }
      frame = requestAnimationFrame(tick);
    };
    let frame = requestAnimationFrame(tick);
    sheet.addEventListener('click', end);
  });
}
