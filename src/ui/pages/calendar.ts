import { type T, tr } from '../../i18n';
import { dayInfo, festival } from '../../lib/goodday';
import { MAX_YEAR, MIN_YEAR, lunarToSolar } from '../../lib/lunar';
import { fromJdn, isValidDate, jdn, todayVN } from '../../lib/time';
import { button, field, h, note } from '../dom';
import { FormError, form } from '../profile';
import { MONTHS, WEEKDAYS, sheet } from './home';

const t0 = todayVN();
const st = { y: t0.y, m: t0.m, d: t0.d, lunar: { d: '', m: '', y: '', leap: false }, ran: false };

export default function calendar(): Node {
  const root = h('div', { class: 'cal' });
  const move = (n: number) => {
    const k = st.y * 12 + st.m - 1 + n;
    const y = Math.floor(k / 12);
    if (y <= MIN_YEAR || y >= MAX_YEAR) return;
    [st.y, st.m, st.d] = [y, (k % 12) + 1, 1];
    draw();
  };
  const pick = (y: number, m: number, d: number) => { [st.y, st.m, st.d] = [y, m, d]; draw(); };

  function draw(focus = false) {
    const first = jdn(st.y, st.m, 1);
    const lead = first % 7; // Monday first: JDN 0 was a Monday
    const next = st.m === 12 ? jdn(st.y + 1, 1, 1) : jdn(st.y, st.m + 1, 1);
    const cells: Node[] = Array.from({ length: lead }, () => h('span', {}));
    for (let n = first; n < next; n++) {
      const { d } = fromJdn(n);
      const i = dayInfo(st.y, st.m, d);
      const fest = festival(i.lunar);
      const lunarText = i.lunar.day === 1 || d === 1 ? `${i.lunar.day}/${i.lunar.month}` : String(i.lunar.day);
      const label: T = [`${d} ${MONTHS[st.m - 1]![0]}, lunar ${i.lunar.day}/${i.lunar.month}${i.hoangDao ? ', auspicious' : ''}${fest ? `, ${fest[0]}` : ''}`,
        `Ngày ${d} tháng ${st.m}, âm lịch ${i.lunar.day}/${i.lunar.month}${i.hoangDao ? ', hoàng đạo' : ''}${fest ? `, ${fest[1]}` : ''}`];
      cells.push(h('button', { type: 'button', class: [i.weekday === 0 || fest ? 'sun' : '', i.hoangDao ? 'hd' : '', st.y === t0.y && st.m === t0.m && d === t0.d ? 'today' : ''].join(' '),
        'aria-pressed': d === st.d ? 'true' : 'false', 'aria-label': label, onclick: () => pick(st.y, st.m, d) }, h('b', {}, String(d)), h('small', {}, lunarText)));
    }
    root.replaceChildren(
      h('div', { class: 'cal-main' },
        h('div', { class: 'cal-head' }, button('‹', () => move(-1), 'icon'), h('h2', { 'aria-live': 'polite' }, [`${MONTHS[st.m - 1]![0]} ${st.y}`, `Tháng ${st.m}/${st.y}`]), button('›', () => move(1), 'icon'),
          (st.y !== t0.y || st.m !== t0.m || st.d !== t0.d) && button(['Today', 'Hôm nay'], () => pick(t0.y, t0.m, t0.d), 'ghost')),
        h('div', { class: 'grid7 heads', 'aria-hidden': 'true' }, [1, 2, 3, 4, 5, 6, 0].map((w) => h('span', {}, [WEEKDAYS[w]![0].slice(0, 3), w ? `T${w + 1}` : 'CN']))),
        h('div', { class: 'grid7' }, cells),
        note(['Dot = auspicious day (hoàng đạo).', 'Ngày có dấu chấm là ngày hoàng đạo.'])),
      h('div', { class: 'cal-side' }, sheet(dayInfo(st.y, st.m, st.d))));
    const icons = root.querySelectorAll<HTMLElement>('button.icon');
    icons[0]!.setAttribute('aria-label', tr(['Previous month', 'Tháng trước']));
    icons[1]!.setAttribute('aria-label', tr(['Next month', 'Tháng sau']));
    if (focus) root.scrollIntoView({ block: 'start' });
  }
  draw();

  const input = (k: 'd' | 'm' | 'y', max: number) => h('input', { type: 'text', inputmode: 'numeric', maxlength: max, value: st.lunar[k], oninput: (e: Event) => { st.lunar[k] = (e.target as HTMLInputElement).value; } });
  const leap = h('input', { type: 'checkbox', checked: st.lunar.leap, onchange: () => { st.lunar.leap = leap.checked; } });
  const out = h('p', { class: 'answer', 'aria-live': 'polite' });
  const convert = form({
    title: ['Lunar to solar', 'Đổi âm sang dương'], button: ['Convert', 'Đổi ngày'], ran: st.ran,
    body: [h('div', { class: 'row three' }, field(['Lunar day', 'Ngày âm'], input('d', 2)), field(['Lunar month', 'Tháng âm'], input('m', 2)), field(['Lunar year', 'Năm âm'], input('y', 4))),
      h('label', { class: 'check' }, leap, h('span', {}, ['Leap month', 'Tháng nhuận']))],
    submit: () => {
      const [d, m, y] = [Number(st.lunar.d), Number(st.lunar.m), Number(st.lunar.y)];
      out.textContent = '';
      const ok = (v: string, lo: number, hi: number) => /^\d+$/.test(v.trim()) && Number(v) >= lo && Number(v) <= hi;
      if (!ok(st.lunar.d, 1, 30)) throw new FormError(['The lunar day must be a number from 1 to 30.', 'Ngày âm phải là số từ 1 đến 30.']);
      if (!ok(st.lunar.m, 1, 12)) throw new FormError(['The lunar month must be a number from 1 to 12.', 'Tháng âm phải là số từ 1 đến 12.']);
      if (!ok(st.lunar.y, MIN_YEAR + 1, MAX_YEAR - 1)) throw new FormError([`The lunar year must be from ${MIN_YEAR + 1} to ${MAX_YEAR - 1}.`, `Năm âm phải từ ${MIN_YEAR + 1} đến ${MAX_YEAR - 1}.`]);
      const r = lunarToSolar({ day: d, month: m, year: y, leap: st.lunar.leap });
      if (!r || !isValidDate(r.y, r.m, r.d)) throw new FormError(['That lunar date does not exist. The month may have 29 days, or there is no such leap month.', 'Trong lịch âm không có ngày bạn vừa chọn. Có thể tháng ấy chỉ có 29 ngày hoặc năm đó không nhuận vào tháng bạn chọn.']);
      st.ran = true;
      out.append(h('span', {}, [`${r.d} ${MONTHS[r.m - 1]![0]} ${r.y}, ${WEEKDAYS[(jdn(r.y, r.m, r.d) + 1) % 7]![0]}`, `${WEEKDAYS[(jdn(r.y, r.m, r.d) + 1) % 7]![1]}, ngày ${r.d}/${r.m}/${r.y}`]), ' ',
        button(['Show', 'Xem ngày này'], () => { [st.y, st.m, st.d] = [r.y, r.m, r.d]; draw(true); }, 'ghost'));
    },
  });
  convert.append(out);
  return h('div', {}, root, convert);
}
