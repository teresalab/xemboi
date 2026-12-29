import { ACTIVITIES, type Activity, type Assessment, type Person, type Verdict, findDays, yearWarnings } from '../../lib/goodday';
import { pillarName } from '../../lib/canchi';
import { MAX_YEAR, solarToLunar } from '../../lib/lunar';
import { isValidDate, jdn, todayVN } from '../../lib/time';
import { type T, tr } from '../../i18n';
import { FOOT, shareButton } from '../share';
import { type Tone, badge, chips, conclude, field, h, note, pad, reveal, section, select } from '../dom';
import { FormError, birthFields, form, parse, profiles } from '../profile';
import { MONTHS, WEEKDAYS } from './home';

const t0 = todayVN();
const st = { activity: 'wedding' as Activity, from: `${t0.y}-${pad(t0.m)}-${pad(t0.d)}`, span: '60', ran: false };
const VERDICT: Record<Verdict, { tone: Tone; name: T }> = { good: { tone: 'good', name: ['Good', 'Tốt'] }, fair: { tone: 'mixed', name: ['Usable', 'Tạm được'] }, avoid: { tone: 'hard', name: ['Avoid', 'Nên tránh'] } };

export function dayCard(a: Assessment, open = false): HTMLElement {
  const { info: i } = a;
  const v = VERDICT[a.verdict];
  return h('details', { class: 'day', open },
    h('summary', {}, h('span', { class: 'day-date' }, h('b', {}, [`${i.d} ${MONTHS[i.m - 1]![0]} ${i.y}`, `${i.d}/${i.m}/${i.y}`]), h('small', {}, [`${WEEKDAYS[i.weekday]![0]}, lunar ${i.lunar.day}/${i.lunar.month}, ${pillarName(i.day)}`, `${WEEKDAYS[i.weekday]![1]}, âm ${i.lunar.day}/${i.lunar.month}, ${pillarName(i.day)}`])),
      badge(v.tone, v.name), h('span', { class: 'score' }, `${a.score > 0 ? '+' : ''}${a.score}`)),
    h('ul', { class: 'factors' }, a.factors.map((f) => h('li', { class: f.points > 0 ? 'up' : 'down' }, h('b', {}, `${f.points > 0 ? '+' : ''}${f.points}`), h('span', {}, f.text)))),
    note(['Good hours: ', 'Giờ tốt: '], a.goodHours.map((x) => `${pillarName(x.pillar)} ${pad(x.from)}-${pad(x.to)}h`).join(', ')));
}

const dayName = ({ info: i }: Assessment): T => [`${WEEKDAYS[i.weekday]![0]} ${i.d} ${MONTHS[i.m - 1]![0]} ${i.y}`, `${WEEKDAYS[i.weekday]![1].toLowerCase()} ${i.d}/${i.m}/${i.y} (âm lịch ${i.lunar.day}/${i.lunar.month})`];
/** Days it takes to get ready, so the advice never points at a wedding this afternoon. */
const READY: Record<Activity, number> = { wedding: 21, building: 7, opening: 7, moving: 3, contract: 1, travel: 1 };
const soonest = jdn(t0.y, t0.m, t0.d);
/** One day to take, one to keep in reserve. */
function dayConclusion(good: Assessment[], fair: Assessment[]): { lines: T[]; todo: T } | null {
  const inTime = (list: Assessment[]) => { const l = list.filter(({ info: i }) => { const k = jdn(i.y, i.m, i.d) - soonest; return k < 0 || k >= READY[st.activity]; }); return l.length ? l : list; };
  const best = inTime(good);
  const [a, b] = [best[0] ?? inTime(fair)[0], best[1]];
  if (!a) return null;
  const n = dayName(a);
  const hours = a.goodHours.filter((x) => x.from >= 5 && x.from < 19).slice(0, 3).map((x) => `${x.from}-${x.to}h`).join(', ');
  const lines: T[] = [best.length ? [a === good[0] ? `If you only want one day, take ${n[0]}.` : `Allowing time to prepare, take ${n[0]}.`, a === good[0] ? `Nếu chỉ chọn một ngày, bạn nên chọn ${n[1]}.` : `Tính cả thời gian chuẩn bị, bạn nên chọn ${n[1]}.`]
    : [`No day here is really good. The least bad is ${n[0]}.`, `Trong khoảng bạn chọn, không có ngày nào thật sự tốt, đỡ nhất là ${n[1]}.`]];
  if (b) lines.push([`Keep ${dayName(b)[0]} in reserve.`, `Nếu kẹt ngày đó, bạn có thể chọn ${dayName(b)[1]} để dự phòng.`]);
  return { lines, todo: hours ? [`Start within these hours: ${hours}. Then check that everyone who matters can be there.`, `Bạn nên bắt đầu vào một trong các khung giờ ${hours}. Trước khi chốt giờ, bạn nhớ hỏi xem những người quan trọng có tới được lúc đó không.`]
    : ['Check that everyone who matters can be there.', 'Trước khi chốt ngày, bạn nhớ hỏi xem những người quan trọng có tới được không.'] };
}

export default function page(): Node {
  const out = h('div', { 'aria-live': 'polite' });
  const people = h('div', {});
  const drawPeople = () => {
    const wedding = st.activity === 'wedding';
    people.replaceChildren(
      h('h3', {}, wedding ? ['First person (optional)', 'Người thứ nhất (không bắt buộc)'] : ['Person in charge (optional)', 'Người chủ trì (không bắt buộc)']), birthFields(profiles[0]!, { gender: true }),
      wedding ? h('div', { style: 'margin-top:22px' }, h('h3', {}, ['Second person (optional)', 'Người thứ hai (không bắt buộc)']), birthFields(profiles[1]!, { gender: true })) : '');
  };
  drawPeople();
  const from = h('input', { type: 'date', value: st.from, oninput: () => { st.from = from.value; } });
  const el = form({
    title: ['What is the day for?', 'Xem ngày cho việc gì?'], button: ['Find days', 'Tìm ngày'], ran: st.ran,
    body: [chips(['Event', 'Việc'], (Object.keys(ACTIVITIES) as Activity[]).map((a) => [a, ACTIVITIES[a]] as const), st.activity, (v) => { st.activity = v; drawPeople(); }),
      h('div', { class: 'row' }, field(['From', 'Từ ngày'], from), field(['Search', 'Khoảng'], select([['30', ['30 days', '30 ngày']], ['60', ['60 days', '60 ngày']], ['120', ['4 months', '4 tháng']], ['365', ['1 year', '1 năm']]], st.span, (v) => { st.span = v; }))), people],
    submit: () => {
      const [y, m, d] = st.from.split('-').map(Number) as [number, number, number];
      if (!isValidDate(y, m, d) || y < 1900 || y >= MAX_YEAR - 1) throw new FormError(['Pick a start date.', 'Chọn ngày bắt đầu.']);
      const used: Person[] = [];
      const labels: T[] = st.activity === 'wedding' ? [['person 1', 'người 1'], ['person 2', 'người 2']] : [['you', 'bạn']];
      labels.forEach((label, i) => {
        const p = profiles[i]!;
        if (!p.d && !p.m && !p.y) return;
        const b = parse(p, {});
        used.push({ label, gender: b.gender, lunarYear: solarToLunar(b.date.y, b.date.m, b.date.d).year });
      });
      st.ran = true;
      const all = findDays({ y, m, d }, Number(st.span), st.activity, used);
      const best = all.filter((a) => a.verdict === 'good').sort((a, b) => b.score - a.score).slice(0, 12);
      const years = [...new Set(all.map((a) => a.info.lunar.year))];
      const warn = years.flatMap((yy) => yearWarnings(st.activity, used, yy));
      const n = (v: Verdict) => all.filter((a) => a.verdict === v).length;
      reveal(out,
        warn.length ? section(['About the year', 'Về năm'], h('ul', { class: 'warn' }, warn.map((w) => h('li', {}, w)))) : '',
        section(['Best days', 'Những ngày tốt nhất'], note([`Of ${all.length} days: ${n('good')} good, ${n('fair')} usable, ${n('avoid')} to avoid.`, `Trong ${all.length} ngày bạn chọn, có ${n('good')} ngày tốt, ${n('fair')} ngày tạm được và ${n('avoid')} ngày nên tránh.`]),
          best.length ? [best.map((a, i) => dayCard(a, i === 0)), shareButton('ngay-tot', () => ({ top: ['Good days', 'Ngày tốt'], title: ACTIVITIES[st.activity], art: null, emblem: 'good-days', foot: FOOT,
            lines: best.slice(0, 6).map(({ info: i, goodHours }) => `${tr([`${i.d} ${MONTHS[i.m - 1]![0]} ${i.y}`, `${i.d}/${i.m}/${i.y}`])} (${tr(WEEKDAYS[i.weekday]!)}, ${tr(['lunar', 'âm'])} ${i.lunar.day}/${i.lunar.month}). ${tr(['Hours', 'Giờ'])}: ${goodHours.filter((x) => x.from >= 5 && x.from < 19).map((x) => `${x.from}-${x.to}h`).join(', ')}`) }))] : h('p', {}, ['No good day in this range. Search a longer period rather than settling for a bad one.', 'Trong khoảng bạn chọn chưa có ngày nào tốt. Nếu chưa cần làm ngay, bạn nên xem thêm ít ngày nữa rồi hãy quyết định.'])),
        conclude(dayConclusion(best, all.filter((a) => a.verdict === 'fair').sort((a, b) => b.score - a.score))),
        section(['Every day in the range', 'Tất cả các ngày'], h('details', {}, h('summary', {}, ['Show all, by date', 'Xem hết theo ngày']), all.slice(0, 120).map((a) => dayCard(a))),
          all.length > 120 && note(['The first 120 days are listed.', 'Danh sách chỉ hiện 120 ngày đầu.'])));
    },
  });
  return h('div', {}, el, out);
}
