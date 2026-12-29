import { LEVELS, QUESTIONS, REPORT, verdict } from '../../data/goat';
import { getLang, tr } from '../../i18n';
import { solarToLunar } from '../../lib/lunar';
import { todayVN } from '../../lib/time';
import { chips, field, h, note, reveal, section, select } from '../dom';
import { FormError, form } from '../profile';
import { picture } from '../art';
import { FOOT, shareButton } from '../share';

const st = { q: '0', level: '1', name: '', picks: REPORT.map(() => ''), ran: false };
export default function page(): Node {
  const reply = h('blockquote', { class: 'quote', 'aria-live': 'polite' });
  const say = () => reply.replaceChildren(h('p', {}, QUESTIONS[Number(st.q)]!.answers[Number(st.level) as 0 | 1 | 2]));
  say();
  const out = h('div', { 'aria-live': 'polite' });
  const name = h('input', { type: 'text', value: st.name, maxlength: 40, autocomplete: 'off', oninput: () => { st.name = name.value; } });
  const report = form({
    title: ['The Kitchen God’s report', 'Sớ Táo Quân'], button: ['Write my report', 'Viết sớ'], ran: st.ran,
    body: [note(['On lunar 23 December the Kitchen God flies up and tells on everyone. Read it before he does.', 'Ngày 23 tháng Chạp, ông Táo về trời kể tội cả nhà. Coi trước xem ông định kể tội gì để còn biết đường hối lộ.']), field(['Name', 'Tên'], name),
      REPORT.map((r, i) => chips(r.ask, r.options.map((o, k) => [String(k), o.label] as const), st.picks[i]!, (v) => { st.picks[i] = v; }))],
    submit: () => {
      if (st.picks.includes('')) throw new FormError(['Answer all five. The Kitchen God already knows.', 'Trả lời đủ năm câu nha. Ông Táo biết hết rồi đó.']);
      st.ran = true;
      const chosen = REPORT.map((r, i) => r.options[Number(st.picks[i])]!);
      const t = todayVN();
      const year = solarToLunar(t.y, t.m, t.d).year;
      const who = st.name.trim() || tr(['a certain human', 'một người trần giấu tên']);
      const vi = getLang() === 'vi';
      const lines = [vi ? `Muôn tâu Ngọc Hoàng, thần xin kể chuyện của ${who}:` : `Your Majesty, I report on ${who}:`, ...chosen.map((c, i) => `${i + 1}. ${tr(c.line)}`), tr(verdict(chosen.reduce((s, c) => s + c.sin, 0)))];
      reveal(out, section([`Report for lunar year ${year}`, `Sớ năm ${year}`], h('div', { class: 'so' }, lines.map((l, i) => h('p', { class: i === lines.length - 1 ? 'seal' : '' }, l))),
        shareButton('so-tao-quan', () => ({ top: ['To the Jade Emperor', 'Kính gửi Ngọc Hoàng'], title: ['Kitchen God’s report', 'Sớ Táo Quân'], art: 'kitchen', lines, foot: FOOT }))));
    },
  });
  return h('div', {}, h('div', { class: 'with-art' }, h('div', { class: 'art-box' }, picture('goat')), section(['Relative shield', 'Gỡ bí khi họ hàng hỏi khó'], field(['They ask', 'Bị hỏi'], select(QUESTIONS.map((q, i) => [String(i), q.ask] as const), st.q, (v) => { st.q = v; say(); })),
    chips(['How brave are you?', 'Gan cỡ nào?'], LEVELS.map((l, i) => [String(i), l] as const), st.level, (v) => { st.level = v; say(); }), reply)), h('div', { class: 'with-art', id: 'report' }, h('div', { class: 'art-box' }, picture('kitchen')), report), out);
}
