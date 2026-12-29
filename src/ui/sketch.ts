/** Line drawings of what the app understood: a palm or a face, built from the picked options, so people can compare at a glance. */
import type { PhotoKind, Picks } from '../data/features';
import { s } from './dom';

const INK = '#5b4630';
const PAPER = '#fbf3df';
/** One colour and number per palm line, repeated beside its choices. */
export const LINES: Record<string, readonly [no: string, colour: string]> = { heart: ['1', '#c22d1b'], head: ['2', '#1c5f94'], life: ['3', '#17744a'], fate: ['4', '#8a5200'], marriage: ['5', '#a3246c'], sun: ['6', '#b34700'] };

const line = (d: string, stroke = INK, width = 3.2, more: Record<string, string | number> = {}) => s('path', { d, stroke, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none', ...more });
const flip = (on: boolean, ...kids: (SVGElement | null)[]) => s('g', on ? { transform: 'matrix(-1 0 0 1 300 0)' } : {}, ...kids);

/* ---------- Palm: a right hand as its owner sees it, little finger on the left ---------- */
/** Points are fractions of the palm: x from the little finger side to the thumb side, y from the fingers to the wrist. */
const CREASES: Record<string, Record<string, string>> = {
  heart: { index: 'M0 .3C.3 .36 .74 .3 .86 .03', middle: 'M0 .3C.26 .35 .52 .28 .57 .04', short: 'M0 .27L.5 .23', broken: 'M0 .31C.1 .33 .2 .33 .27 .32M.34 .25C.44 .27 .52 .25 .58 .21M.67 .22C.75 .18 .81 .11 .84 .04' },
  head: { straight: 'M1 .43C.7 .47 .4 .53 .06 .57', curved: 'M1 .43C.66 .43 .34 .56 .14 .9', short: 'M1 .43C.84 .44 .68 .47 .54 .5', broken: 'M1 .43Q.92 .38 .83 .45T.64 .48M.56 .55Q.46 .48 .36 .56T.1 .59' },
  life: { wide: 'M1 .43C.6 .47 .33 .74 .4 1.08', close: 'M1 .43C.86 .52 .74 .74 .77 1.06', faint: 'M1 .43C.8 .48 .67 .58 .61 .74', broken: 'M1 .43C.78 .47 .63 .56 .56 .68M.46 .66C.4 .78 .37 .95 .4 1.08' },
  fate: { clear: 'M.5 1.1C.46 .8 .52 .4 .56 .07', broken: 'M.47 1.1C.45 .95 .46 .82 .48 .68M.58 .72C.56 .52 .58 .3 .57 .08', absent: 'M.5 1.1C.46 .8 .52 .4 .56 .07' },
  marriage: { one: 'M-.06 .15L.17 .14', many: 'M-.06 .1L.16 .09M-.06 .19L.13 .18', fork: 'M-.06 .15L.1 .145L.19 .09M.1 .145L.19 .2', faint: 'M-.06 .15L.14 .14' },
  sun: { clear: 'M.38 .62C.35 .4 .37 .2 .35 .05', several: 'M.27 .34L.25 .08M.36 .42L.35 .05M.45 .32L.45 .08', faint: 'M.38 .5C.35 .36 .37 .2 .35 .05' },
  sign: { m: 'M1 .43C.6 .47 .33 .74 .4 1.08M1 .43C.7 .47 .4 .53 .06 .57M.5 1.05C.47 .8 .51 .4 .55 .17M0 .3C.3 .36 .74 .3 .86 .03', simian: 'M0 .36C.3 .34 .7 .34 1 .36', cross: 'M.42 .34L.58 .46M.58 .33L.43 .47', star: 'M.35 .07L.35 .25M.26 .11L.44 .21M.44 .11L.26 .21' },
};
const FAINT = new Set(['life.faint', 'fate.absent', 'marriage.faint', 'sun.faint']);
/** Pads of flesh: centre and radii in the same fractions. */
const MOUNT: Record<string, readonly [number, number, number, number]> = { venus: [.8, .82, .17, .24], jupiter: [.87, .13, .11, .1], saturn: [.62, .11, .1, .09], apollo: [.36, .12, .1, .09], mercury: [.1, .17, .1, .1], moon: [.15, .82, .15, .22] };
const PLUM = '#7a2f8f';
/** Where each number sits, clear of the other lines. */
const BADGE: Record<string, readonly [number, number]> = { heart: [-.2, .3], head: [-.2, .62], life: [.62, 1.24], fate: [.36, 1.24], marriage: [-.2, .12], sun: [.24, .5] };

function hand(id = 'air', shut = false, thumb = ''): { top: number; tall: number; body: SVGElement } {
  const tall = id === 'fire' || id === 'water' ? 172 : 126;
  const reach = id === 'air' || id === 'water' ? 132 : 88;
  const top = 356 - tall;
  const finger = (x: number, y: number, dx: number, len: number, w: number) => [`M${x} ${top + y}L${x + dx} ${top + y - len * reach}`, w] as const;
  const thumbLine = `M194 ${top + tall * .78}Q236 ${top + tall * .55} 262 ${top + tall * .55 - reach * .5}${thumb === 'supple' ? 'q10 -14 34 -16' : thumb === 'firm' ? 'l9 -24' : ''}`;
  const parts = shut ? [finger(100, 14, 0, .78, 28), finger(131, 2, 0, .98, 29), finger(163, 0, 0, 1.06, 29), finger(194, 6, 0, .96, 28), [thumbLine, 33] as const] : [finger(97, 14, -22, .78, 27), finger(129, 2, -10, .98, 30), finger(163, 0, 2, 1.06, 31), finger(196, 6, 16, .96, 30), [thumbLine, 33] as const];
  const palm = `M99 ${top + 12}Q148 ${top - 8} 199 ${top + 10}Q208 ${top + tall * .5} 198 ${top + tall * .82}Q190 ${top + tall} 188 396H112Q110 ${top + tall} 100 ${top + tall * .82}Q90 ${top + tall * .5} 99 ${top + 12}z`;
  const layer = (colour: string, grow: number) => s('g', {}, ...parts.map(([d, w]) => line(d, colour, w + grow)), s('path', { d: palm, fill: colour, stroke: colour, 'stroke-width': 12 + grow, 'stroke-linejoin': 'round' }));
  return { top, tall, body: s('g', {}, layer(INK, 6), layer(PAPER, 0)) };
}

function palm(picks: Picks, only: string | null, left: boolean): SVGElement {
  const { top, tall, body } = hand(only === 'gap' ? 'air' : picks.hand, only === 'gap', only === 'thumb' ? picks.thumb : '');
  const mount = picks.mount && (!only || only === 'mount') ? MOUNT[picks.mount] : undefined;
  const sign = picks.sign && (!only || only === 'sign') ? CREASES.sign![picks.sign] : undefined;
  const rays = only === 'gap' && picks.gap === 'open' ? [115, 147, 179].map((x) => line(`M${x} ${top - 6}V${top - 84}`, '#f0a81c', 7)) : [];
  const at = (d: string) => { let i = 0; return d.replace(/-?\d*\.?\d+/g, (n) => (i++ % 2 ? top + Number(n) * tall : 94 + Number(n) * 110).toFixed(1).concat(' ')); };
  const drawn = Object.keys(LINES).filter((k) => picks[k] && (!only || only === k));
  return s('g', {}, flip(left, body, mount ? s('ellipse', { cx: 94 + mount[0] * 110, cy: top + mount[1] * tall, rx: mount[2] * 110, ry: mount[3] * tall, fill: PLUM, opacity: only ? .5 : .22 }) : null, ...rays, ...drawn.map((k) => { const faint = FAINT.has(`${k}.${picks[k]}`); return line(at(CREASES[k]![picks[k]!]!), LINES[k]![1], only ? (k === 'marriage' || k === 'sun' ? 4.5 : 8) : faint ? 3 : 5, faint ? { 'stroke-dasharray': only ? '2 15' : '1 9', opacity: .8 } : {}); }), sign ? line(at(sign), PLUM, only ? (picks.sign === 'm' ? 6 : 5) : 3.4) : null),
    ...(only ? [] : drawn.map((k) => { const x = 94 + BADGE[k]![0] * 110; const y = top + BADGE[k]![1] * tall; return s('g', { transform: `translate(${left ? 300 - x : x} ${Math.min(y, 384)})` }, s('circle', { r: 11, fill: LINES[k]![1] }), s('text', { y: 5, 'text-anchor': 'middle', fill: '#fff', 'font-size': 15, 'font-weight': 700 }, LINES[k]![0])); })));
}

/* ---------- Face ---------- */
const SHAPE: Record<string, readonly number[]> = { oval: [70, 82, 64, 70, 332], round: [84, 97, 84, 84, 318], square: [90, 92, 90, 76, 326], long: [64, 74, 62, 46, 352], heart: [94, 93, 48, 72, 334] };
const mirrored = (make: () => SVGElement) => s('g', {}, make(), s('g', { transform: 'matrix(-1 0 0 1 300 0)' }, make()));

function face(picks: Picks, only: string | null): SVGElement {
  let [f, c, j, top, bottom] = SHAPE[picks.shape ?? 'oval'] as [number, number, number, number, number];
  let tip = picks.shape === 'square' ? 46 : picks.shape === 'heart' ? 14 : 28;
  if (picks.chin === 'strong') { j = Math.max(j, 78); tip = 50; } else if (picks.chin === 'round') { j = Math.max(j, 66); tip = 34; } else if (picks.chin === 'pointed') { j = Math.min(j, 54); tip = 7; } else if (picks.chin === 'receding') { j = Math.min(j, 58); tip = 22; bottom -= 20; }
  const ink = (k: string) => (only === k ? '#c22d1b' : !only && picks[k] ? INK : '#b9a88c');
  const w = (k: string) => (only === k ? 5.5 : 3.6);
  const side = (m: 1 | -1, back = false) => { const X = (n: number) => (150 + m * n).toFixed(1); return back ? `Q${X(tip * .7)} ${bottom} ${X(tip)} ${bottom - 12}C${X(j)} ${bottom - 48} ${X(c)} 250 ${X(c)} 192C${X(c)} ${top + 40} ${X(f)} ${top} 150 ${top}` : `M150 ${top}C${X(f)} ${top} ${X(c)} ${top + 40} ${X(c)} 192C${X(c)} 250 ${X(j)} ${bottom - 48} ${X(tip)} ${bottom - 12}Q${X(tip * .7)} ${bottom} 150 ${bottom}`; };
  const outline = `${side(1)}${side(-1, true)}z`;
  const hair = top + ({ high: 24, medium: 46, low: 68 }[picks.forehead ?? 'medium'] ?? 46);
  const ear = { lobed: 'q-24 -34 -28 -2q-1 26 10 40q4 24 20 12', small: 'q-15 -18 -17 0q0 16 7 24q4 8 11 4', attached: 'q-20 -30 -23 0q0 26 24 46', protruding: 'q-40 -42 -42 -4q2 30 24 40q8 12 19 6' }[picks.ears ?? 'small']!;
  const brow = { thick: ['M92 166Q112 148 136 162', 11], thin: ['M94 164Q112 152 134 162', 2.4], arched: ['M92 170Q112 136 136 164', 5], straight: ['M92 160L136 160', 6] }[picks.brows ?? 'thin'] as [string, number];
  const eye = { large: 'M94 190Q114 168 136 190Q114 210 94 190z', small: 'M100 190Q115 182 131 190Q115 197 100 190z', almond: 'M92 184Q112 174 135 194Q112 204 92 184z', downturned: 'M93 197Q110 174 135 187Q116 205 93 197z' }[picks.eyes ?? 'small']!;
  const nose = { straight: 'M143 172L142 232Q134 246 150 246Q166 246 158 232', low: 'M138 246Q150 254 162 246M145 224Q143 232 139 236M155 224Q157 232 161 236', fleshy: 'M145 190L141 222Q124 232 133 246Q150 260 167 246Q176 232 159 222', hooked: 'M145 170Q160 194 153 210Q150 230 146 256M137 242Q140 250 146 256Q156 254 162 242', upturned: 'M145 180Q147 212 141 230Q136 244 150 240Q164 244 159 230M144 240h.1M156 240h.1' }[picks.nose ?? 'low']!;
  const mouth = { full: 'M122 280Q138 262 150 271Q162 262 178 280Q150 308 122 280zM122 280Q150 288 178 280', thin: 'M124 280Q150 274 176 280Q150 288 124 280', wide: 'M106 277Q128 270 150 275Q172 270 194 277Q150 302 106 277zM106 277Q150 286 194 277', small: 'M135 280Q143 272 150 276Q157 272 165 280Q150 293 135 280z' }[picks.mouth ?? 'thin']!;
  const cheek = picks.cheeks === 'high' ? `M${150 - c + 8} 222Q${150 - c + 20} 238 ${150 - c + 38} 236` : picks.cheeks === 'flat' ? `M${150 - c + 14} 232Q${150 - c + 18} 246 ${150 - c + 26} 256` : '';
  const id = `f${++uid}`;
  return s('g', {}, s('clipPath', { id }, s('path', { d: outline })),
    mirrored(() => line(`M${150 - c + 3} 184${ear}`, ink('ears'), w('ears'), { fill: PAPER })),
    s('path', { d: outline, fill: PAPER }),
    s('path', { d: `M30 0H270V${hair + 34}Q236 ${hair - 4} 150 ${hair}Q64 ${hair - 4} 30 ${hair + 34}z`, fill: '#8d7a60', opacity: .5, 'clip-path': `url(#${id})` }),
    line(`M${150 - c + 14} ${hair + 9}Q100 ${hair} 150 ${hair}Q200 ${hair} ${150 + c - 14} ${hair + 9}`, ink('forehead'), only === 'forehead' ? 5.5 : 3, { 'clip-path': `url(#${id})` }),
    line(outline, ink('shape'), w('shape')),
    only === 'chin' || (!only && picks.chin) ? line(`M${150 - j * .92} ${bottom - 42}Q${150 - tip * 1.5} ${bottom - 16} ${150 - tip} ${bottom - 12}Q${150 - tip * .7} ${bottom} 150 ${bottom}Q${150 + tip * .7} ${bottom} ${150 + tip} ${bottom - 12}Q${150 + tip * 1.5} ${bottom - 16} ${150 + j * .92} ${bottom - 42}`, ink('chin'), w('chin')) : null,
    mirrored(() => s('g', {}, line(brow[0], ink('brows'), brow[1]), line(eye, ink('eyes'), w('eyes') - .6, { fill: '#fff' }), s('circle', { cx: 115, cy: 190, r: picks.eyes === 'large' ? 8 : 5, fill: ink('eyes') }), cheek ? line(cheek, ink('cheeks'), w('cheeks')) : null)),
    line(nose, ink('nose'), w('nose')), line(mouth, ink('mouth'), w('mouth') - .4));
}
let uid = 0;

/** The part of the face or palm worth showing on a small tile. */
const CROP: Record<string, string> = { heart: '64 208 180 180', head: '64 208 180 180', life: '64 208 180 180', fate: '64 208 180 180', hand: '10 20 290 376', marriage: '64 208 130 130', sun: '64 190 180 180', mount: '64 200 190 190', sign: '64 208 180 180', thumb: '60 120 250 250', gap: '60 70 200 200', forehead: '50 30 200 170', brows: '78 126 144 90', eyes: '78 146 144 90', nose: '98 160 104 104', ears: '14 146 150 104', mouth: '90 236 120 86', cheeks: '50 166 200 110', chin: '50 236 200 110', shape: '30 30 240 336' };
/** `only` gives a tile about one feature; otherwise everything picked so far. */
export const sketch = (kind: PhotoKind, picks: Picks, only: string | null = null, left = false): SVGElement =>
  s('svg', { viewBox: only ? CROP[only]! : kind === 'palm' ? '10 10 290 387' : '20 20 260 347', class: 'sketch', 'aria-hidden': 'true' }, kind === 'palm' ? palm(picks, only, left) : face(picks, only));
