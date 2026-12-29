import { CHALLENGES, GRID_LINES, NUMBERS, PERSONAL_YEARS } from '../../data/numerology';
import { numberConclusion } from '../../data/conclusions';
import { type T, tr } from '../../i18n';
import { keepBlock } from '../export';
import { FOOT, shareButton } from '../share';
import { ageOn, birthGrid, birthday, gridLines, lifePath, nameNumbers, personalYear, pinnacles } from '../../lib/numerology';
import { yearInFocus } from '../../lib/lunar';
import { todayVN } from '../../lib/time';
import { button, conclude, goodBad, h, note, reveal, section, select } from '../dom';
import { numberYear } from '../numberyear';
import { birthFields, birthLine, form, parse, profiles } from '../profile';

const st: { ran: boolean; year: number | null } = { ran: false, year: null };
const card = (n: number, label: T, what: T, same?: T) => {
  const t = NUMBERS[n];
  return h('article', { class: 'num' }, h('p', { class: 'big' }, String(n || '–')), h('div', {}, h('h3', {}, label), h('p', { class: 'note' }, what),
    same ? h('p', {}, [`${n} again, as in ${same[0].toLowerCase()}: both its good and its bad side show more strongly in you.`, `Ở đây bạn lại có số ${n}, trùng với ${same[1].toLowerCase()}. Vì số này xuất hiện hơn một lần nên cả nét hay lẫn nét dở của số ấy đều dễ thấy ở bạn.`]) : t ? [h('p', {}, h('strong', {}, t.title)), goodBad(t.good, t.bad)] : h('p', {}, ['The name has no letters for this number.', 'Tên bạn vừa nhập không có chữ cái nào dùng để tính số này.'])));
};

export default function page(): Node {
  const out = h('div', { 'aria-live': 'polite' });
  const me = profiles[0]!;
  const el = form({
    title: ['Your details', 'Ngày sinh và họ tên'], button: ['Calculate', 'Tính'], ran: st.ran, body: [birthFields(me, { name: true })],
    submit: () => {
      const b = parse(me, { name: true });
      st.ran = true;
      const { y, m, d } = b.date;
      const today = todayVN();
      const names = nameNumbers(b.name);
      const core: [number, T, T][] = [[lifePath(y, m, d), ['Life path', 'Số chủ đạo'], ['The main lesson, from the full birth date.', 'Từ ngày, tháng và năm sinh của bạn, người ta tính ra con số cho biết bài học lớn nhất trong đời bạn.']],
        [birthday(d), ['Birthday', 'Số ngày sinh'], ['A talent you show early.', 'Con số này cho biết bạn sớm bộc lộ năng khiếu gì.']]];
      if (names) core.push([names.expression, ['Expression', 'Số sứ mệnh'], ['How you act in the world, from all letters.', 'Để xem bạn thường thể hiện mình ra sao, người ta dùng tất cả các chữ cái trong tên bạn để tính.']],
        [names.soul, ['Soul urge', 'Số linh hồn'], ['What you want inside, from the vowels.', 'Các nguyên âm trong tên cho biết điều bạn thầm mong ước.']],
        [names.personality, ['Personality', 'Số nhân cách'], ['How others see you first, from the consonants.', 'Các phụ âm trong tên cho biết người khác có ấn tượng gì về bạn lúc mới gặp.']]);
      // Changing the year refills these sections in place, so the page does not jump.
      const focus = yearInFocus(today); // near Tết this is already the coming year
      let year = 0, py = 0;
      let blocks: HTMLElement[] = [];
      const nav = h('div', { class: 'yr-nav on-screen' });
      const showYear = (v: number) => {
        year = st.year = v;
        py = personalYear(m, d, v);
        const step = (to: number, text: string, go: string) => { const x = button(text, () => { showYear(to); nav.querySelector<HTMLElement>(`[data-go=${go}]`)?.focus({ preventScroll: true }); }, 'ghost'); x.dataset.go = go; x.setAttribute('aria-label', String(to)); x.disabled = to < y; return x; };
        const from = Math.max(y, focus - 10);
        const menu = select([...new Set([...Array.from({ length: focus + 11 - from }, (_, i) => from + i), v])].sort((a, b) => a - b).map((n) => [String(n), String(n)] as const), String(v), (n) => showYear(Number(n)));
        menu.setAttribute('aria-label', tr(['Choose a year', 'Chọn năm']));
        nav.replaceChildren(step(v - 1, `‹ ${v - 1}`, 'back'), menu, step(v + 1, `${v + 1} ›`, 'on'));
        const fresh = [...numberYear({ y, m, d }, b.name, v, today), conclude(numberConclusion(core.map((x) => x[0]), NUMBERS, v, py))!];
        if (blocks.length) {
          const name = (x: HTMLElement) => x.querySelector('h2')!.textContent;
          const jump = [...out.querySelectorAll('.jumps button')].find((x) => x.textContent === name(blocks[0]!));
          if (jump) jump.textContent = name(fresh[0]!); // the year's name is also its label in the bar on top
          blocks.forEach((x, i) => { x.replaceChildren(...fresh[i]!.childNodes); });
        } else blocks = fresh;
        blocks[0]!.prepend(nav);
      };
      showYear(Math.max(y, st.year ?? focus));
      const age = ageOn(y, m, d, today);
      const grid = birthGrid(y, m, d);
      const lines = gridLines(grid);
      let prev = 0;
      const periods = pinnacles(y, m, d).map((p) => {
        const from = prev;
        prev = p.until === null ? 0 : p.until + 1;
        const now = age >= from && (p.until === null || age <= p.until);
        return h('li', { class: now ? 'now' : '' }, h('strong', {}, p.until === null ? [`Age ${from}+`, `Từ ${from} tuổi`] : [`Age ${from}-${p.until}`, `${from}-${p.until} tuổi`]), now ? h('em', {}, [' (now)', ' (hiện tại)']) : '',
          h('span', {}, [`Peak ${p.pinnacle}: ${NUMBERS[p.pinnacle]!.good[0]} Challenge ${p.challenge}: ${CHALLENGES[p.challenge]![0]}.`, `Đỉnh ${p.pinnacle}: ${NUMBERS[p.pinnacle]!.good[1]} Thử thách ${p.challenge}: ${CHALLENGES[p.challenge]![1]}.`]));
      });
      reveal(out,
        section(['Core numbers', 'Các số chính'],
          core.map(([n, label, what], i) => card(n, label, what, n ? core.slice(0, i).find((x) => x[0] === n)?.[1] : undefined)),
          !names && note(['Name numbers need Latin letters.', 'Bạn cần nhập tên có chữ cái La-tinh thì mới tính được các số này.'])),
        section(['Birth grid', 'Biểu đồ ngày sinh'], h('div', { class: 'nine', role: 'img', 'aria-label': ['Birth grid', 'Biểu đồ ngày sinh'] }, [3, 6, 9, 2, 5, 8, 1, 4, 7].map((n) => h('span', { class: grid[n - 1] ? '' : 'none' }, grid[n - 1] ? String(n).repeat(grid[n - 1]!) : '·'))),
          h('ul', {}, lines.full.map((l) => h('li', {}, `${l.join('-')}: `, GRID_LINES[l.join('')]!.full)),
            lines.empty.filter((l) => GRID_LINES[l.join('')]!.empty[0]).map((l) => h('li', {}, `${l.join('-')} `, ['(empty): ', '(trống): '], GRID_LINES[l.join('')]!.empty))),
          !lines.full.length && !lines.empty.length && note(['No full or empty line in this grid.', 'Mỗi trục đều có một hoặc hai số, không trục nào đủ ba số hay trống cả ba.'])),
        section(['Four periods', 'Bốn chặng'], h('ul', { class: 'steps' }, periods)),
        blocks.slice(0, -1),
        blocks.at(-1)!,
        shareButton('than-so-hoc', () => ({ top: ['Numerology', 'Thần số học'], title: core.map((x) => x[0]).join(' · '), art: null, emblem: 'numerology', foot: FOOT,
          lines: [...core.map(([n, label]) => `${tr(label)} ${n || '-'}${NUMBERS[n] ? `: ${tr(NUMBERS[n]!.title)}` : ''}`), tr(NUMBERS[core[0]![0]]!.good), tr(NUMBERS[core[0]![0]]!.bad), `${tr(['Personal year', 'Năm cá nhân'])} ${year}: ${tr(PERSONAL_YEARS[py]!)}`] })),
        keepBlock({ id: 'numerology', title: ['Numerology', 'Thần số học'], birth: birthLine(b.date) }));
    },
  });
  return h('div', {}, el, out);
}
