/** Finds the way a brush could have gone through a painted word: thin the ink to its middle line, then walk that line. */
export interface Dot { x: number; y: number; r: number }
interface Part { cells: number[]; x: number; y: number }

/** Distance from each inked cell to the nearest bare one, close enough for a brush width. */
function depthOf(ink: Uint8Array, w: number, h: number): Float32Array {
  const d = new Float32Array(w * h);
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : d[y * w + x]!);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (ink[y * w + x]) d[y * w + x] = Math.min(at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.41, at(x + 1, y - 1) + 1.41);
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) if (ink[y * w + x]) d[y * w + x] = Math.min(d[y * w + x]!, at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.41, at(x - 1, y + 1) + 1.41);
  return d;
}
/** Zhang and Suen's thinning (1984). */
function thin(ink: Uint8Array, w: number, h: number): Uint8Array {
  const s = Uint8Array.from(ink);
  for (let i = 0; i < w * h; i++) if (i < w || i >= w * (h - 1) || i % w === 0 || i % w === w - 1) s[i] = 0;
  for (let changed = true; changed;) {
    changed = false;
    for (const pass of [0, 1]) {
      const off: number[] = [];
      for (let i = w; i < w * (h - 1); i++) {
        if (!s[i]) continue;
        const p = [s[i - w]!, s[i - w + 1]!, s[i + 1]!, s[i + w + 1]!, s[i + w]!, s[i + w - 1]!, s[i - 1]!, s[i - w - 1]!];
        const n = p.reduce((a, b) => a + b, 0);
        if (n < 2 || n > 6 || p.filter((v, k) => !v && p[(k + 1) % 8]).length !== 1) continue;
        const [up, right, down, left] = [p[0]!, p[2]!, p[4]!, p[6]!];
        if (pass ? up * right * left || up * down * left : up * right * down || right * down * left) continue;
        off.push(i);
      }
      for (const i of off) s[i] = 0;
      if (off.length) changed = true;
    }
  }
  return s;
}

/** Closes the pinholes and dry-brush gaps that would send the walk round in circles. */
function solid(ink: Uint8Array, w: number, h: number): Uint8Array {
  let a = ink;
  for (let k = 0; k < 3; k++) {
    const b = Uint8Array.from(a);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      if (!a[i] && a[i - w - 1]! + a[i - w]! + a[i - w + 1]! + a[i - 1]! + a[i + 1]! + a[i + w - 1]! + a[i + w]! + a[i + w + 1]! >= 5) b[i] = 1;
    }
    a = b;
  }
  return a;
}
/** Takes the stair steps out of a path. */
const smooth = (path: readonly Dot[]): Dot[] => path.map((d, i) => { const m = Math.min(3, i, path.length - 1 - i); const near = path.slice(i - m, i + m + 1); return { x: near.reduce((a, b) => a + b.x, 0) / near.length, y: near.reduce((a, b) => a + b.y, 0) / near.length, r: d.r }; });
/** The brush paints a little wider than the ink, so no edge is left behind. */
export const SPREAD = 1.6;

/** Strokes in writing order. `rows` is 2 when two words stand one above the other. */
export function strokes(raw: Uint8Array, w: number, h: number, rows = 1): Dot[][] {
  const ink = solid(raw, w, h);
  const wet = new Uint8Array(w * h);
  const [deep, line] = [depthOf(ink, w, h), thin(ink, w, h)];
  const near = (i: number) => [i - w - 1, i - w, i - w + 1, i - 1, i + 1, i + w - 1, i + w, i + w + 1].filter((j) => j >= 0 && j < w * h && Math.abs((j % w) - (i % w)) < 2);
  // Separate pieces of ink: letters first, then the marks above and below them.
  const seen = new Uint8Array(w * h);
  const parts: Part[] = [];
  for (let i = 0; i < w * h; i++) {
    if (!line[i] || seen[i]) continue;
    const cells = [i]; seen[i] = 1;
    for (let k = 0; k < cells.length; k++) for (const j of near(cells[k]!)) if (line[j] && !seen[j]) { seen[j] = 1; cells.push(j); }
    parts.push({ cells, x: Math.min(...cells.map((c) => c % w)), y: cells.reduce((a, c) => a + Math.floor(c / w), 0) / cells.length });
  }
  const biggest = Math.max(1, ...parts.map((p) => p.cells.length));
  const order = (p: Part) => (rows > 1 && p.y > h / 2 ? 4 * w : 0) + (p.cells.length < biggest * .22 ? 2 * w : 0) + p.x;
  const out: Dot[][] = [];
  for (const { cells } of parts.sort((a, b) => order(a) - order(b))) {
    const left = new Set(cells);
    let from: number | null = null;
    while (left.size) {
      // A new stroke starts at a loose end, high and to the left, not far from where the last one stopped.
      const cost = (i: number) => { const [x, y] = [i % w, Math.floor(i / w)]; return x + .6 * y + (from === null ? 0 : .7 * Math.hypot(x - from % w, y - Math.floor(from / w))) + (near(i).filter((j) => left.has(j)).length < 2 ? 0 : 12); };
      let at = [...left].reduce((a, b) => (cost(b) < cost(a) ? b : a));
      const path = [at]; left.delete(at);
      let [dx, dy] = [1, 0];
      for (;;) {
        const next = near(at).filter((j) => left.has(j));
        if (!next.length) break;
        const turn = (j: number) => { const [x, y] = [(j % w) - (at % w), Math.floor(j / w) - Math.floor(at / w)]; return (x * dx + y * dy) / Math.hypot(x, y); };
        const to = next.reduce((a, b) => (turn(b) > turn(a) ? b : a));
        [dx, dy] = [dx * .7 + (to % w) - (at % w), dy * .7 + Math.floor(to / w) - Math.floor(at / w)];
        at = to; left.delete(at); path.push(at);
      }
      from = at;
      // Hairs of a dry stroke are often painted already when the brush gets to them.
      if (path.filter((i) => wet[i]).length > path.length * .6) continue;
      const dots = smooth(path.map((i) => ({ x: i % w + .5, y: Math.floor(i / w) + .5, r: deep[i]! })));
      for (const d of dots) { const r = d.r + SPREAD; for (let y = Math.max(0, Math.floor(d.y - r)); y < Math.min(h, d.y + r); y++) for (let x = Math.max(0, Math.floor(d.x - r)); x < Math.min(w, d.x + r); x++) if (Math.hypot(x + .5 - d.x, y + .5 - d.y) <= r) wet[y * w + x] = 1; }
      out.push(dots);
    }
  }
  return out;
}
/** How long the brush rests on each dot, as shares that add up to 1: slow on heavy strokes, slower where one starts or ends. */
export function pace(all: readonly (readonly Dot[])[]): number[][] {
  const heavy = Math.max(...all.flat().map((d) => d.r));
  const raw = all.map((s) => s.map((d, i) => 1 + 1.2 * (d.r / heavy) + (i < 4 || i > s.length - 4 ? 1.6 : 0) + (i ? 0 : Math.min(9, 2 + s.length / 4))));
  const sum = raw.flat().reduce((a, b) => a + b, 0);
  return raw.map((s) => s.map((v) => v / sum));
}
