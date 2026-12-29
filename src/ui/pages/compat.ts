import { type Purpose, compatibility } from '../../lib/compat';
import { type Tone, badge, chips, conclude, h, list, reveal, section } from '../dom';
import { matchConclusion } from '../../data/conclusions';
import { tr } from '../../i18n';
import { keepBlock } from '../export';
import { FOOT, shareButton } from '../share';
import { birthFields, birthLine, form, parse, profiles } from '../profile';

const st = { purpose: 'love' as Purpose, ran: false };
const NEEDS = { gender: true };
export default function page(): Node {
  const out = h('div', { 'aria-live': 'polite' });
  const el = form({
    title: ['Two people', 'Hai người'], button: ['Compare', 'Xem hợp không'], ran: st.ran,
    body: [chips(['For', 'Xem về'], [['love', ['Love', 'Tình yêu']], ['marriage', ['Marriage', 'Hôn nhân']], ['business', ['Business', 'Làm ăn']]] as const, st.purpose, (v) => { st.purpose = v; }),
      h('div', { class: 'pair' }, h('div', {}, h('h3', {}, ['Person 1', 'Người 1']), birthFields(profiles[0]!, NEEDS)), h('div', {}, h('h3', {}, ['Person 2', 'Người 2']), birthFields(profiles[1]!, NEEDS)))],
    submit: () => {
      const [a, b] = [parse(profiles[0]!, NEEDS), parse(profiles[1]!, NEEDS)];
      st.ran = true;
      const r = compatibility({ ...a.date, zone: a.zone, gender: a.gender }, { ...b.date, zone: b.zone, gender: b.gender }, st.purpose);
      reveal(out,
        section(['Result', 'Kết quả'], h('p', { class: 'percent' }, h('b', {}, String(r.percent)), h('span', {}, '/100')), h('div', { class: 'meter' }, h('i', { style: `width:${r.percent}%` })), h('p', { class: 'lead' }, r.summary),
          shareButton('hop-tuoi', () => ({ top: ['Compatibility', 'Hợp tuổi'], title: `${r.percent}/100`, art: null, emblem: 'compatibility', foot: FOOT, lines: [tr(r.summary), ...r.factors.filter((f) => f.score).map((f) => `${f.score > 0 ? '+' : '-'} ${tr(f.title)}: ${tr(f.detail)}`)] }))),
        section(['Where it comes from', 'Vì sao ra điểm này'], r.factors.map((f) => {
          const tone: Tone = f.score > 0 ? 'good' : f.score < 0 ? 'hard' : 'mixed';
          return h('article', { class: 'factor' }, h('h3', {}, f.title, ' ', badge(tone, tone === 'good' ? ['In tune', 'Hợp'] : tone === 'hard' ? ['Clash', 'Khắc'] : ['Neutral', 'Bình thường'])), h('p', {}, f.detail));
        })),
        section(['What to watch', 'Nên để ý'], list(r.advice)), conclude(matchConclusion(st.purpose, r.percent, r.factors)),
        keepBlock({ id: 'compatibility', title: ['Compatibility', 'Hợp tuổi'], birth: `${tr(birthLine(a.date))} & ${tr(birthLine(b.date))}` }));
    },
  });
  return h('div', {}, el, out);
}
