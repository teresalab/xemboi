import { ANIMALS, pillarName, yearPillar } from '../../lib/canchi';
import { yearInFocus } from '../../lib/lunar';
import { todayVN } from '../../lib/time';
import { tuVi } from '../../lib/tuvi';
import { button, h, reveal, select } from '../dom';
import { keepBlock } from '../export';
import { birthFields, birthLine, form, parse, profiles } from '../profile';
import { yearView } from '../year';

const NEEDS = { time: 'required', gender: true, place: 'old' } as const;
export const st: { ran: boolean; year: number | null } = { ran: false, year: null };

export default function page(): Node {
  const out = h('div', { 'aria-live': 'polite' });
  const me = profiles[0]!;
  const t = todayVN();
  const animal = ANIMALS[yearPillar(yearInFocus(t)).branch]!;
  return h('div', {}, form({
    title: ['Birth details', 'Thông tin sinh'], button: [`Read my ${st.year ?? yearInFocus(t)}`, `Xem vận năm ${st.year ?? yearInFocus(t)}`], ran: st.ran,
    body: [h('p', { class: 'lead' }, [`${yearInFocus(t)} is the year of the ${animal[0]}. See what it brings you, month by month.`, `${yearInFocus(t)} là năm ${pillarName(yearPillar(yearInFocus(t)))}, tức năm con ${animal[1]}. Bạn xem thử trong năm ấy, tháng nào làm ăn thuận lợi, tháng nào cần để ý chuyện gì.`]), birthFields(me, NEEDS)],
    submit: () => {
      const b = parse(me, NEEDS);
      const c = tuVi(b.civil, b.zone, b.gender);
      st.ran = true;
      const show = (y: number) => {
        st.year = y;
        const step = (to: number, text: string, label: readonly [string, string]) => { const x = button(text, () => show(to), 'ghost'); x.setAttribute('aria-label', label[0]); if (to < c.lunar.year) x.disabled = true; return x; };
        const from = Math.max(c.lunar.year, yearInFocus(t) - 20);
        const years = Array.from({ length: yearInFocus(t) + 21 - from }, (_, i) => String(from + i));
        const menu = select([...new Set([...years, String(y)])].map((v) => [v, `${pillarName(yearPillar(Number(v)))} ${v}`] as const), String(y), (v) => show(Number(v)));
        menu.setAttribute('aria-label', document.documentElement.lang === 'vi' ? 'Chọn năm' : 'Choose a year');
        reveal(out, h('div', { class: 'yr-nav' }, step(y - 1, `‹ ${y - 1}`, [String(y - 1), '']), menu, step(y + 1, `${y + 1} ›`, [String(y + 1), ''])), ...yearView(c, y, t),
          keepBlock({ id: 'van-nam', title: [`The year ${pillarName(yearPillar(y))} ${y}`, `Vận năm ${pillarName(yearPillar(y))} ${y}`], birth: birthLine(b.date, me.time) }));
      };
      show(Math.max(c.lunar.year, st.year ?? yearInFocus(t)));
    },
  }), out);
}
