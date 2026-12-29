import { ASPECT_INFO, DIGNITY_INFO, POINT_INFO, SIGN_SYMBOLS, SIGN_TRAITS } from '../../data/astrology';
import { ELEMENTS, ELEMENT_TEXT, HOUSE_LIFE, IN_HOUSE, IN_SIGN, MODES, type SignKey, TRANSIT, aspectText } from '../../data/astrodeep';
import { type HouseSystem, type NatalChart, type Point, SIGNS, formatDegree, natal, signOf } from '../../lib/astro';
import { skyConclusion } from '../../data/conclusions';
import { mod } from '../../lib/canchi';
import { type Transit, balance, rulerOf, transits } from '../../lib/transits';
import { type T, tr } from '../../i18n';
import { keepBlock } from '../export';
import { FOOT, shareButton } from '../share';
import { badge, cap, chips, conclude, goodBad, h, list, note, pad, reveal, s, section } from '../dom';
import { birthFields, birthLine, form, parse, profiles } from '../profile';

const st = { system: 'placidus' as HouseSystem, ran: false };
const NEEDS = { time: 'optional', place: true } as const;
const deg = (lon: number): T => { const f = formatDegree(lon); return [`${f.deg}°${pad(f.min)}′ ${SIGNS[f.sign]![0]}`, `${f.deg}°${pad(f.min)}′ ${SIGNS[f.sign]![1]}`]; };
const join = (...p: (T | string)[]): T => [0, 1].map((k) => p.map((x) => (typeof x === 'string' ? x : x[k])).join('')) as unknown as T;
const SLOW: readonly Point[] = ['Uranus', 'Neptune', 'Pluto'];
const day = (ms: number): T => { const d = new Date(ms); return [`${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`, `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`]; };
const pointName = (p: Point | 'Asc' | 'MC'): T => (p === 'Asc' ? ['Ascendant', 'Cung mọc'] : p === 'MC' ? ['Midheaven', 'Thiên đỉnh'] : POINT_INFO[p].name);

/** Element and mode counts with a line on what stands out. */
function balanceBlock(c: NatalChart): HTMLElement {
  const { elements, modes } = balance(c);
  const total = elements.reduce((a, b) => a + b, 0);
  const top = Math.max(...elements);
  const topMode = Math.max(...modes);
  return section(['Balance', 'Thế cân bằng'],
    h('div', { class: 'bars' }, ELEMENTS.map((e, i) => h('div', { class: 'bar' }, h('span', {}, ELEMENT_TEXT[e].name), h('span', { class: 'meter', 'aria-hidden': 'true' }, h('i', { style: `width:${Math.round(elements[i]! / total * 100)}%` })), h('b', {}, String(elements[i]))))),
    ELEMENTS.map((e, i) => (elements[i] === top ? h('p', {}, ELEMENT_TEXT[e].much) : elements[i] === 0 ? h('p', {}, ELEMENT_TEXT[e].none) : '')),
    modes.filter((n) => n === topMode).length > 1 && h('p', {}, ['Two groups of signs are equally strong in you, so you will know both sides below.', 'Có hai nhóm cung mạnh ngang nhau nên bạn mang cả hai nét tính dưới đây, tùy lúc mà nét nào lộ ra nhiều hơn.']),
    MODES.map((m, i) => modes[i] === topMode && h('p', {}, m.much)));
}

/** Slow planets touching the birth chart today. */
function nowBlock(list: Transit[]): HTMLElement {
  return section(['Passing over you now', 'Các sao đang quá cảnh'], note(['The slow planets touching your birth chart right now, and for how long.', 'Ở đây bạn có thể xem những hành tinh di chuyển chậm nào đang tạo góc với các điểm trên bản đồ sao lúc bạn sinh và mỗi góc ảnh hưởng trong bao lâu.']),
    list.length ? h('ul', { class: 'steps' }, list.map((t) => { const i = ASPECT_INFO[t.kind]; const x = TRANSIT[t.planet]!; return h('li', {},
      h('strong', {}, POINT_INFO[t.planet].name, [' and your ', ' và '], pointName(t.target), ' ', badge(i.tone, i.name)), h('span', { class: 'note' }, day(t.from), ' – ', day(t.to)),
      h('span', {}, t.kind === 'conjunction' ? x.fuse : i.tone === 'good' ? x.easy : x.tense)); })) : h('p', {}, ['Nothing close at the moment: a quiet stretch.', 'Dạo này khá yên ắng vì chưa có sao nào tạo góc đủ gần với các điểm trên bản đồ sao của bạn.']));
}

function wheel(c: NatalChart): SVGElement {
  const start = c.angles?.asc ?? 0; // ascendant on the left, signs running anticlockwise
  const at = (lon: number, r: number): [number, number] => { const a = (180 + lon - start) * Math.PI / 180; return [200 + r * Math.cos(a), 200 - r * Math.sin(a)]; };
  const line = (lon: number, r1: number, r2: number, cls: string) => { const [x1, y1] = at(lon, r1); const [x2, y2] = at(lon, r2); return s('line', { x1, y1, x2, y2, class: cls }); };
  const text = (lon: number, r: number, t: string, cls: string) => { const [x, y] = at(lon, r); return s('text', { x, y, class: cls }, t); };
  // Spread glyphs that would overlap, keeping their order.
  const spots = [...c.positions].sort((a, b) => a.lon - b.lon).map((p) => ({ p, at: p.lon }));
  for (let k = 0; k < 40; k++) spots.forEach((a, i) => {
    const b = spots[(i + 1) % spots.length]!;
    const gap = mod(b.at - a.at + 180, 360) - 180;
    if (gap < 9) { a.at -= (9 - gap) / 2; b.at += (9 - gap) / 2; }
  });
  const lon = new Map(c.positions.map((p) => [p.point, p.lon]));
  return s('svg', { viewBox: '0 0 400 400', class: 'wheel', role: 'img', 'aria-label': ['Natal chart wheel; the table below lists every position', 'Bản đồ sao hình tròn, bên dưới có bảng ghi đầy đủ vị trí các sao.'] },
    [195, 165, 100].map((r) => s('circle', { cx: 200, cy: 200, r, class: 'ring' })),
    SIGN_SYMBOLS.map((g, i) => [line(i * 30, 165, 195, 'tick'), text(i * 30 + 15, 180, g, 'zod')]),
    c.cusps?.map((x, i) => [line(x, 100, 165, i % 3 === 0 ? 'axis' : 'tick'), text(x + mod(c.cusps![(i + 1) % 12]! - x, 360) / 2, 110, String(i + 1), 'hn')]),
    c.aspects.filter((a) => a.kind !== 'conjunction').map((a) => { const [x1, y1] = at(lon.get(a.a)!, 100); const [x2, y2] = at(lon.get(a.b)!, 100); return s('line', { x1, y1, x2, y2, class: `asp ${ASPECT_INFO[a.kind].tone}` }); }),
    spots.map(({ p, at: x }) => [line(p.lon, 160, 165, 'axis'), text(x, 143, POINT_INFO[p.point].symbol + '\uFE0E', 'planet')]));
}

export default function page(): Node {
  const out = h('div', { 'aria-live': 'polite' });
  const me = profiles[0]!;
  const el = form({
    title: ['Birth details', 'Thông tin sinh'], button: ['Draw the chart', 'Lập bản đồ sao'], ran: st.ran,
    body: [h('details', { class: 'primer' }, h('summary', {}, ['New to this? Read this first', 'Lần đầu coi bản đồ sao, bạn đọc phần này trước nhé']), list([['The Sun is your core, the Moon is how you feel, the ascendant is how you come across.', 'Mặt Trời cho biết tính tình bạn ra sao, Mặt Trăng nói về cảm xúc, còn cung mọc cho biết người khác nhìn bạn thế nào.'], ['Signs say how, houses say where in life, planets say what.', 'Mỗi hành tinh nói về một chuyện trong đời bạn. Xem hành tinh ấy ở cung nào, nhà nào, bạn sẽ biết chuyện ấy biểu hiện ra sao và liên quan đến mặt nào trong cuộc sống.'], ['Aspects are angles between planets: some help each other, some pull apart.', 'Góc giữa hai sao gọi là góc chiếu. Tùy góc chiếu mà ảnh hưởng của hai sao có thể bổ trợ hoặc trái ngược nhau.'], ['Not sure about the houses setting? Leave it on Placidus.', 'Nếu chưa rành các hệ nhà, bạn cứ để Placidus.']])), birthFields(me, NEEDS), chips(['Houses', 'Hệ nhà'], [['placidus', 'Placidus'], ['whole', ['Whole sign', 'Trọn cung']]] as const, st.system, (v) => { st.system = v; })],
    submit: () => {
      const b = parse(me, NEEDS);
      st.ran = true;
      const c = natal({ birth: b.civil, zone: b.zone, lat: b.lat, lon: b.lon, timeKnown: b.timeKnown, system: st.system });
      const get = (n: string) => c.positions.find((p) => p.point === n)!;
      const trait = (key: SignKey, label: T, sign: number, domain: T, full = true) => h('article', { class: 'num' }, h('p', { class: 'big zodiac' }, SIGN_SYMBOLS[sign]!), h('div', {}, h('h3', {}, label, ': ', SIGNS[sign]!), h('p', { class: 'note' }, domain), h('p', {}, IN_SIGN[key][sign]!), full && goodBad(cap(SIGN_TRAITS[sign]!.good), cap(SIGN_TRAITS[sign]!.bad))));
      const ruler = () => { const p = get(rulerOf(signOf(c.angles!.asc))); const i = POINT_INFO[p.point]; return h('article', { class: 'num' }, h('p', { class: 'big zodiac' }, i.symbol + '\uFE0E'), h('div', {}, h('h3', {}, ['Chart ruler: ', 'Sao chủ bản đồ: '], i.name),
        h('p', { class: 'note' }, ['The planet that rules your ascendant. Where it sits, life keeps calling you.', 'Đây là sao cai quản cung mọc của bạn. Sao ấy ở nhà nào thì bạn thường bận tâm nhiều đến những chuyện thuộc nhà ấy.']), p.house !== null && h('p', {}, HOUSE_LIFE[p.house - 1]!))); };
      const alerts: T[] = [];
      if (!b.timeKnown) alerts.push(['No birth time: ascendant and houses are left out, because guessing them would be wrong most of the time.', 'Khi chưa biết rõ giờ sinh của bạn, rất dễ tính sai cung mọc và các nhà nên bản đồ này bỏ qua hai phần ấy.']);
      for (const u of c.uncertain) alerts.push(join(POINT_INFO[u].name, [' changed sign on that day, so its sign below is only the noon position.', ' đổi cung trong ngày hôm ấy nên bên dưới chỉ ghi cung mà sao này đi qua lúc trưa.']));
      if (b.timeKnown && c.system !== st.system) alerts.push(['Placidus does not work inside the polar circles; whole-sign houses are used.', 'Vì nơi bạn sinh nằm trong vòng cực nên không thể tính các nhà theo hệ Placidus. Bản đồ này dùng hệ nhà trọn cung.']);
      const both = (a: { a: Point; b: Point }) => Number([a.a, a.b].every((x) => [...SLOW, 'Jupiter', 'Saturn', 'Node'].includes(x)));
      const ranked = [...c.aspects].sort((a, b) => both(a) - both(b) || a.orb - b.orb);
      const sign = c.offset < 0 ? '−' : '+';
      const mins = Math.round(Math.abs(c.offset) * 60);
      const passing = transits(c, Date.now()).slice(0, 8);
      const feel = (tone: 'good' | 'hard') => passing.filter((x) => (x.kind === 'conjunction' ? 'mixed' : ASPECT_INFO[x.kind].tone) === tone).length;
      reveal(out,
        alerts.length ? h('ul', { class: 'warn' }, alerts.map((a) => h('li', {}, a))) : '',
        section(['The big three', 'Bộ ba chính'], trait('Sun', POINT_INFO.Sun.name, get('Sun').sign, POINT_INFO.Sun.domain), trait('Moon', POINT_INFO.Moon.name, get('Moon').sign, POINT_INFO.Moon.domain),
          c.angles && trait('Ascendant', ['Ascendant', 'Cung mọc'], signOf(c.angles.asc), ['First impression and approach', 'Ấn tượng ban đầu, cách tiếp cận']),
          shareButton('ban-do-sao', () => ({ top: ['My birth chart', 'Bản đồ sao'], title: SIGNS[get('Sun').sign]!, art: null, emblem: 'astrology', foot: FOOT,
            lines: ([['Sun', get('Sun').sign], ['Moon', get('Moon').sign], ...(c.angles ? [['Ascendant', signOf(c.angles.asc)]] : [])] as [SignKey, number][])
              .map(([k, n]) => `${tr(k === 'Ascendant' ? ['Ascendant', 'Cung mọc'] : POINT_INFO[k as Point].name)} ${tr(SIGNS[n]!)}: ${tr(IN_SIGN[k][n]!)}`) }))),
        section(['Chart', 'Bản đồ'], wheel(c), note([`Time zone used: UTC${sign}${Math.floor(mins / 60)}:${pad(mins % 60)}. Green lines help, red lines press.`, `Bản đồ này được lập theo múi giờ UTC${sign}${Math.floor(mins / 60)}:${pad(mins % 60)}. Đường xanh cho biết chỗ thuận lợi, còn đường đỏ cho biết chỗ dễ gặp áp lực.`]),
          c.angles && h('p', {}, ['Ascendant ', 'Cung mọc '], deg(c.angles.asc), ' · ', ['Midheaven ', 'Thiên đỉnh '], deg(c.angles.mc))),
        c.angles && section(['Love, work and your guide', 'Tình duyên, sự nghiệp, sao dẫn đường'],
          trait('Descendant', ['Partners you seek (descendant)', 'Mẫu người bạn tìm (cung lặn)'], signOf(c.angles.asc + 180), ['Sign opposite your ascendant', 'Cung đối diện cung mọc'], false),
          trait('Midheaven', ['What you are known for (midheaven)', 'Điều người ta biết về bạn (thiên đỉnh)'], signOf(c.angles.mc), ['Career and reputation', 'Sự nghiệp, tiếng tăm'], false), ruler()),
        balanceBlock(c),
        section(['Planets', 'Các hành tinh'], c.positions.map((p) => { const i = POINT_INFO[p.point]; const traits = SIGN_TRAITS[p.sign]!; return h('details', { class: 'palace' },
          h('summary', {}, h('b', {}, `${i.symbol}\uFE0E `, i.name), h('span', { class: 'note' }, deg(p.lon), p.house ? join(' · ', ['house ', 'nhà '], String(p.house)) : '', p.retro ? [' · retrograde', ' · nghịch hành'] : ''), p.dignity && badge(DIGNITY_INFO[p.dignity].good ? 'good' : 'hard', DIGNITY_INFO[p.dignity].name)),
          note(i.domain, '.'), SLOW.includes(p.point) ? h('p', {}, ['This planet stays in one sign for years, so the sign describes your generation. The house is the personal part.', 'Sao này mất nhiều năm mới đổi cung nên trên bản đồ sao của những người sinh cùng thời với bạn, nó thường nằm ở cùng một cung. Muốn biết sao ấy ảnh hưởng riêng đến bạn ra sao, bạn xem nó nằm ở nhà nào.']) : h('p', {}, IN_SIGN[p.point as SignKey][p.sign]!),
          p.house !== null && h('p', {}, h('strong', {}, IN_HOUSE[p.point], ' '), HOUSE_LIFE[p.house - 1]!), !['Sun', 'Moon', 'Node', ...SLOW].includes(p.point) && goodBad(cap(traits.good), cap(traits.bad)),
          p.dignity && note(cap(DIGNITY_INFO[p.dignity].text), '.'), p.retro && note(['Retrograde: this works more inwardly and with second thoughts.', 'Khi sao này nghịch hành, bạn hay đắn đo hơn và ít nói ra những gì mình cảm thấy.'])); })),
        section(['Aspects', 'Các góc chiếu'], h('ul', { class: 'aspects' }, ranked.slice(0, 14).map((a) => { const i = ASPECT_INFO[a.kind]; return h('li', {}, h('b', {}, POINT_INFO[a.a].name, [' and ', ' và '], POINT_INFO[a.b].name), badge(i.tone, i.name), h('span', { class: 'note' }, i.text, ` (${a.orb.toFixed(1)}°)`), aspectText(a.a, a.b, a.kind).map((x) => h('p', {}, x))); }))),
        nowBlock(passing),
        conclude(skyConclusion({ sun: get('Sun').sign, moon: c.uncertain.includes('Moon') ? null : get('Moon').sign, signs: SIGNS, elements: balance(c).elements, easy: feel('good'), tense: feel('hard') })),
        keepBlock({ id: 'astrology', title: ['Birth chart', 'Bản đồ sao'], birth: birthLine(b.date, b.timeKnown ? me.time : '') }));
    },
  });
  return h('div', {}, el, out);
}
