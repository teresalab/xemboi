import { MOLE_ZONES, type MoleHit, locateMole } from '../../data/moles';
import { BODY_ZONES, type BodyZone, LOOKS, type Look, MOLE_MORE, SIDE_MEANS, locateBody } from '../../data/moledeep';
import { moleConclusion } from '../../data/conclusions';
import type { T } from '../../i18n';
import { badge, button, chips, conclude, goodBad, h, note, s, section, select } from '../dom';

type View = 'face' | 'front' | 'back';
interface Dot { view: View; x: number; y: number; hit: MoleHit; look: Look }
let dots: Dot[] = [];
let view: View = 'face';
const SIDE: Record<MoleHit['side'], T> = { left: ['your left', 'bên trái của bạn'], right: ['your right', 'bên phải của bạn'], centre: ['centre', 'chính giữa'] };
const p = (d: string, cls = '') => s('path', { d, class: cls });

const faceArt = () => [
  p('M26 105c-14-8-18 6-15 20s10 24 17 22M174 105c14-8 18 6 15 20s-10 24-17 22', 'skin'),
  p('M100 12C54 12 26 48 26 104c0 34 8 66 26 96 14 24 32 44 48 44s34-20 48-44c18-30 26-62 26-96 0-56-28-92-74-92z', 'skin'),
  p('M26 104c2-36 20-66 74-70 54 4 72 34 74 70C178 44 152 8 100 8S22 44 26 104z', 'hair'),
  p('M50 98q16-10 32-2M118 96q16-8 32 2', 'brow'), p('M52 117q14-11 28 0q-14 8-28 0zM120 117q14-11 28 0q-14 8-28 0z', 'eye'),
  s('circle', { cx: 66, cy: 116, r: 4, class: 'pupil' }), s('circle', { cx: 134, cy: 116, r: 4, class: 'pupil' }),
  p('M96 104q-2 30-8 44q-4 10 6 9q6 4 12 0q10 1 6-9q-6-14-8-44'), p('M78 190q12-8 22-3q10-5 22 3q-22 16-44 0zM78 190q22 4 44 0')];
/** Half a body from the neck to the crotch, mirrored for the other side. Plain clothes, no anatomy. */
const HALF = 'M100 47H89V60Q88 68 70 71Q52 74 48 92L33 150L23 180Q19 194 27 196Q34 197 37 184L47 154L62 112L65 150Q58 172 62 196L68 240L70 296Q60 312 72 316H91Q95 312 92 298L96 240L98 200H100';
const bodyArt = (back: boolean) => {
  const half = (cls: string, d = HALF) => [p(d, cls), s('g', { transform: 'matrix(-1 0 0 1 200 0)' }, p(d, cls))];
  return [...half('skin'), ...half('cloth', 'M100 70L84 71L66 78L62 112L65 150Q59 168 61 184L62 196H98L100 190z'),
    s('ellipse', { cx: 100, cy: 30, rx: 17, ry: 21, class: 'skin' }), p(back ? 'M83 32Q80 8 100 7Q120 8 117 32Q114 46 100 48Q86 46 83 32z' : 'M83 27Q82 7 100 7Q118 7 117 27Q110 16 100 16Q90 16 83 27z', 'hair'),
    ...(back ? [p('M100 82V160'), p('M78 92q8 6 6 18M122 92q-8 6-6 18')] : [p('M93 30h.1M107 30h.1', 'brow'), p('M95 39q5 3 10 0'), p('M86 72q14 10 28 0')])];
};

export default function page(): Node {
  const out = h('div', { 'aria-live': 'polite' });
  const stage = h('div', {});
  let marks = s('g', {});
  const more = (id: string) => MOLE_MORE[id];
  const add = (x: number, y: number, hit: MoleHit) => { dots.push({ view, x, y, hit, look: '' }); draw(); };

  function drawStage() {
    const tall = view === 'face' ? 260 : 330;
    marks = s('g', {});
    const svg = s('svg', { viewBox: `0 0 200 ${tall}`, class: `facemap ${view === 'face' ? '' : 'bodymap'}`, role: 'img', 'aria-label': ['Diagram. Tap to mark a mole, or use the list below.', 'Bạn chạm lên sơ đồ để đánh dấu nốt ruồi hoặc chọn vị trí trong danh sách bên dưới.'] }, ...(view === 'face' ? faceArt() : bodyArt(view === 'back')), marks);
    svg.addEventListener('click', (e) => {
      const box = svg.getBoundingClientRect();
      const x = ((e as MouseEvent).clientX - box.left) / box.width * 200;
      const y = ((e as MouseEvent).clientY - box.top) / box.height * tall;
      const hit = view === 'face' ? locateMole(x, y) : locateBody(x, y, view === 'back');
      if (hit) add(x, y, hit);
    });
    const zones = view === 'face' ? MOLE_ZONES : BODY_ZONES.filter((z) => z.back === (view === 'back'));
    const options: [string, T][] = zones.flatMap((z): [string, T][] => (z.x === 100 ? [[`${z.id}/centre`, z.name]]
      : (['right', 'left'] as const).map((k): [string, T] => [`${z.id}/${k}`, [`${z.name[0]}, ${SIDE[k][0]}`, `${z.name[1]}, ${SIDE[k][1]}`]])));
    const picker = select([['', ['Or choose from the list…', 'Hoặc chọn trong danh sách…']], ...options], '', (v) => {
      const [id, side] = v.split('/') as [string, MoleHit['side']];
      const zone = zones.find((z) => z.id === id);
      if (!zone) return;
      // Seen from the front, a person's right side is drawn on the left. From behind it is not.
      const near = Math.min(zone.x, 200 - zone.x);
      picker.value = '';
      add(side === 'centre' ? 100 : (side === 'right') !== (view === 'back') ? near : 200 - near, zone.y, { zone, side });
    });
    picker.setAttribute('aria-label', 'Mole position');
    stage.replaceChildren(svg, note(view === 'back' ? ['Seen from behind: the left of the picture is your left.', 'Hình này vẽ từ phía sau nên bên trái hình cũng là bên trái của bạn.'] : ['The figure looks at you, as in a photo: its left side is your right side.', 'Người trong hình đứng đối diện bạn nên bên trái hình là bên phải của bạn.']), picker);
  }

  function reading(d: Dot, i: number) {
    const { zone, side } = d.hit;
    const body = 'deep' in zone ? zone as BodyZone : null;
    const m = more(zone.id);
    const deep = body?.deep ?? m?.deep;
    const tip = body?.tip ?? m?.tip;
    const look = LOOKS.find((l) => l.id === d.look);
    return h('article', { class: 'factor' }, h('h3', {}, `${i + 1}. `, zone.name, ' ', badge(zone.omen)),
      h('p', { class: 'note' }, SIDE[side], m && h('span', {}, [`. ${m.palace[0]}. Ages ${m.ages}.`, `. ${m.palace[1]}. Ứng với tuổi mụ ${m.ages}.`])),
      goodBad(zone.good, zone.bad), h('div', { class: 'deeper' }, deep && h('p', {}, deep), side !== 'centre' && h('p', {}, SIDE_MEANS[side])),
      chips(['What does it look like?', 'Nốt đó trông thế nào?'], LOOKS.map((l) => [l.id, l.label] as const), d.look, (v) => { d.look = v; draw(); }),
      h('div', { class: 'deeper' }, look?.text && h('p', {}, look.text), tip && h('p', {}, h('strong', {}, ['Try this: ', 'Thử xem: ']), tip)),
      button(['Remove', 'Xóa'], () => { dots = dots.filter((x) => x !== d); draw(); }, 'ghost'));
  }
  function draw() {
    marks.replaceChildren(...dots.flatMap((d, i) => (d.view === view ? [s('g', {}, s('circle', { cx: d.x, cy: d.y, r: 5, class: 'mole' }), s('text', { x: d.x + 10, y: d.y + 1, class: 'mole-n' }, String(i + 1)))] : [])));
    out.replaceChildren(dots.length ? section(['Reading', 'Luận giải'], dots.map(reading), button(['Clear all', 'Xóa hết'], () => { dots = []; draw(); }, 'ghost')) : '', conclude(moleConclusion(dots.map((d) => d.hit.zone))) || '');
  }
  drawStage(); draw();
  return h('div', {}, section(['Tap where the mole is', 'Chạm vào chỗ có nốt ruồi'],
    chips(['Where', 'Xem ở đâu'], [['face', ['Face', 'Trên mặt']], ['front', ['Body, front', 'Trên người, phía trước']], ['back', ['Body, back', 'Trên người, phía sau']]] as const, view, (v) => { view = v; drawStage(); draw(); }), stage), out,
    h('ul', { class: 'warn' }, h('li', {}, ['A mole that grows, bleeds, itches or changes colour or shape should be seen by a doctor.', 'Nếu nốt ruồi to lên, chảy máu, ngứa, đổi màu hoặc đổi hình dạng, bạn nên đi khám.'])));
}
