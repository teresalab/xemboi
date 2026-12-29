import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { PALM, FACE } from '../src/data/features';
import { BY_EYE, PALM_MORE } from '../src/data/palmdeep';
import { BODY_ZONES, MOLE_MORE, locateBody } from '../src/data/moledeep';
import { MOLE_ZONES } from '../src/data/moles';

it('draws every option of every palm and face feature', () => {
  const code = readFileSync('src/ui/sketch.ts', 'utf8');
  for (const f of PALM.slice(1)) for (const o of f.options) expect(new RegExp(`  ${f.id}: \\{[^\\n]*\\b${o.id}: 'M`).test(code), `${f.id}.${o.id}`).toBe(true);
  for (const f of FACE) {
    const body = f.id === 'shape' ? /SHAPE[^\n]*/.exec(code)![0] : code.split('\n').filter((l) => l.includes(`picks.${f.id}`)).join();
    for (const o of f.options) expect(new RegExp(`\\b${o.id}\\b`).test(body), `${f.id}.${o.id}`).toBe(true);
  }
});

it('has a longer reading for every main palm option and a drawing for every finer sign', () => {
  const code = readFileSync('src/ui/sketch.ts', 'utf8');
  for (const f of PALM) for (const o of f.options) { const m = PALM_MORE[`${f.id}.${o.id}`]!; for (const t of [m.love, m.work, m.tip]) expect(t.every((x) => x.length > 15), `${f.id}.${o.id}`).toBe(true); }
  for (const f of BY_EYE.palm.slice(0, 4)) for (const o of f.options) expect(code, `${f.id}.${o.id}`).toMatch(new RegExp(`\\b${o.id}: ['\\[]`));
  expect(code).not.toMatch(/'M[^']*[VH][^']*',? ?[^']*'M-?\.\d/); // creases are x,y pairs only
});

it('knows every mole zone, on the face and on the body', () => {
  for (const z of MOLE_ZONES) expect(MOLE_MORE[z.id]!.deep.every((x) => x.length > 80), z.id).toBe(true);
  for (const z of BODY_ZONES) {
    expect([z.name, z.good, z.bad, z.deep, z.tip].every((x) => x[0] && x[1]), z.id).toBe(true);
    expect(locateBody(z.x, z.y, z.back)?.zone.id).toBe(z.id);
  }
  expect(locateBody(62, 80, false)?.side).toBe('right');
  expect(locateBody(72, 98, true)?.side).toBe('left');
  expect(locateBody(4, 320, false)).toBeNull();
});
