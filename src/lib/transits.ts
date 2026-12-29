/** Slow planets crossing the points of a birth chart now, with the dates of the current pass. */
import { type AspectKind, type NatalChart, type Point, aspectBetween, longitude } from './astro';

export interface Transit { planet: Point; target: Point | 'Asc' | 'MC'; kind: AspectKind; orb: number; from: number; to: number }
const MOVERS: readonly Point[] = ['Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
const TARGETS: readonly Point[] = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars'];
export const TRANSIT_ORB = 2;
const DAY = 86_400_000;
const STEP = 3 * DAY;
const LIMIT = 500; // steps, about four years each way

export function transits(c: NatalChart, now: number): Transit[] {
  const targets: [Transit['target'], number][] = c.positions.filter((p) => TARGETS.includes(p.point) && !c.uncertain.includes(p.point)).map((p) => [p.point, p.lon]);
  // Without a birth time the Moon can be off by seven degrees, far more than the orb.
  const usable = c.angles ? [...targets, ['Asc', c.angles.asc] as [Transit['target'], number], ['MC', c.angles.mc] as [Transit['target'], number]] : targets.filter(([t]) => t !== 'Moon');
  const out: Transit[] = [];
  for (const planet of MOVERS) {
    const here = longitude(planet, now);
    for (const [target, lon] of usable) {
      const hit = aspectBetween(here, lon);
      if (!hit || hit.orb > TRANSIT_ORB) continue;
      const inside = (t: number) => { const a = aspectBetween(longitude(planet, t), lon); return !!a && a.kind === hit.kind && a.orb <= TRANSIT_ORB; };
      const edge = (dir: number) => { let t = now; for (let i = 0; i < LIMIT && inside(t + dir * STEP); i++) t += dir * STEP; return t; };
      out.push({ planet, target, ...hit, from: edge(-1), to: edge(1) });
    }
  }
  return out.sort((a, b) => a.orb - b.orb);
}

const RULER: readonly Point[] = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];
/** Traditional ruler of a sign. */
export const rulerOf = (sign: number): Point => RULER[sign]!;

/** Seven visible bodies plus ascendant: Sun, Moon and ascendant count double. */
export function balance(c: NatalChart): { elements: [number, number, number, number]; modes: [number, number, number] } {
  const elements: [number, number, number, number] = [0, 0, 0, 0];
  const modes: [number, number, number] = [0, 0, 0];
  const add = (sign: number, w: number) => { elements[sign % 4]! += w; modes[sign % 3]! += w; };
  for (const p of c.positions) if (['Sun', 'Moon'].includes(p.point)) add(p.sign, 2); else if (['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'].includes(p.point)) add(p.sign, 1);
  if (c.angles) add(Math.floor(c.angles.asc / 30) % 12, 2);
  return { elements, modes };
}
