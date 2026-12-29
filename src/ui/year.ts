/** The reading of one lunar year, drawn from a Tử Vi chart. */
import { readPalace, PALACE_INFO } from '../data/tuvi';
import { HOA, HOA_TITLE } from '../data/tuvideep';
import { STAR_INFO, TRIAL_INFO } from '../data/yearstar';
import { ASPECTS, DUC_SAYS, MONTH_TEXT, THANH_SAYS, TRAVELLER_TEXT, YEAR_LEAD, YEAR_NAME, YEAR_TODO } from '../data/yearly';
import { BRANCHES, pillarName, yearPillar } from '../lib/canchi';
import { tamTai } from '../lib/goodday';
import { type Palace, type TuViChart, yearlyHoa } from '../lib/tuvi';
import { TRAVELLERS, type YearMonth, readYear } from '../lib/yearly';
import { yearStar } from '../lib/yearstar';
import { type T, tr } from '../i18n';
import { type Child, TONE, type Tone, badge, conclude, h, list, note, section } from './dom';
import { FOOT, shareButton } from './share';

const palaceTitle = (p: Palace): T => [`${p.name} (${PALACE_INFO[p.name].en})`, p.name];
const monthTone = (s: number): Tone => (s >= 1.6 ? 'good' : s <= -.4 ? 'hard' : 'mixed');
const yearTone = (s: number): Tone => (s >= .8 ? 'good' : s <= -.1 ? 'hard' : 'mixed');
const MARK: Record<Tone, string> = { good: '▲', mixed: '●', hard: '▼' };
const day = (d: { m: number; d: number }) => `${d.d}/${d.m}`;
const monthName = (m: YearMonth): T => [`Month ${m.month}${m.leap ? ' (leap)' : ''}`, `Tháng ${m.month === 1 ? 'Giêng' : m.month === 12 ? 'Chạp' : m.month}${m.leap ? ' nhuận' : ''}`];

/** The part of a star’s reading that tradition keeps for men or for women. */
const only = (x: { her?: T; him?: T }, gender: 'male' | 'female'): Child => { const t = gender === 'female' ? x.her : x.him; return t ? h('span', {}, ' ', t) : ''; };

export const starLines = (c: TuViChart, year: number, age: number): Child[] => {
  const s = yearStar(age, c.gender);
  return [s && h('li', {}, h('strong', {}, ['Star of the year: ', 'Sao chiếu mệnh: '], s.star, ' ', badge(STAR_INFO[s.star][c.gender])), h('span', {}, STAR_INFO[s.star].text, only(STAR_INFO[s.star], c.gender))),
    s && h('li', {}, h('strong', {}, ['Trial of the year: ', 'Hạn tuổi: '], s.trial, ' ', badge(TRIAL_INFO[s.trial].heavy ? 'hard' : 'mixed', TRIAL_INFO[s.trial].heavy ? ['Heavy', 'Hạn nặng'] : ['Light', 'Hạn nhẹ'])), h('span', {}, TRIAL_INFO[s.trial].text, only(TRIAL_INFO[s.trial], c.gender))),
    tamTai(c.pillars.year.branch, yearPillar(year).branch) && h('li', {}, h('strong', {}, ['Tam tai year', 'Năm tam tai']), h('span', {}, ['One of three years in a row when your sign is told to avoid big beginnings such as building a house or marrying.', 'Theo lệ xưa, người tuổi bạn nên tránh bắt đầu việc lớn như xây nhà, cưới hỏi trong ba năm liên tiếp, và đây là một trong ba năm đó.']))];
};

export function yearView(c: TuViChart, year: number, today: { y: number; m: number; d: number }): HTMLElement[] {
  const r = readYear(c, year, (p) => readPalace(c, p).score);
  const pillar = pillarName(yearPillar(year));
  const tone = yearTone(r.score);
  const name = YEAR_NAME[r.minor.name];
  const stars = yearStar(r.age, c.gender);
  // A heavy trial is said up front, or the summary would sound better than the lines below it.
  const heavy = tone !== 'hard' && stars && TRIAL_INFO[stars.trial].heavy;
  const lead: T = heavy ? [`${YEAR_LEAD[tone][0]} One caution: ${stars.trial} is among the three heavy trials, so leave yourself room to turn back.`, `${YEAR_LEAD[tone][1]} Có điều bạn gặp hạn ${stars.trial}, một trong ba hạn nặng, nên làm việc gì lớn cũng phải chừa cho mình đường lui.`] : YEAR_LEAD[tone];
  const [lo, hi] = [Math.min(...r.months.map((m) => m.score)), Math.max(...r.months.map((m) => m.score))];
  const best = r.months.find((m) => m.score === hi)!;
  const worst = r.months.find((m) => m.score === lo)!;
  const key = (d: { y: number; m: number; d: number }) => d.y * 10000 + d.m * 100 + d.d;
  const current = r.months.find((m) => key(m.from) <= key(today) && key(today) <= key(m.to));

  /* Twelve months: a bar per month, taller is better; the panel below spells the chosen one out. */
  const reasons = (m: YearMonth) => [...m.hoa.map((x): Child => h('span', {}, h('b', {}, `${x}: `), HOA_TITLE[x as keyof typeof HOA_TITLE])), ...m.stars.map((k): Child => h('span', {}, h('b', {}, `${k}: `), TRAVELLER_TEXT[k].text))];
  const full = (m: YearMonth): Child[] => { const t = monthTone(m.score); return [
    h('h3', {}, monthName(m), ' ', badge(t), m === best ? h('span', { class: 'flag' }, ['Best month', 'Đẹp nhất năm']) : m === worst ? h('span', { class: 'flag' }, ['Hardest month', 'Khó nhất năm']) : ''),
    note([`${day(m.from)} to ${day(m.to)}/${m.to.y} · ${palaceTitle(m.palace)[0]}`, `Dương lịch ${day(m.from)} tới ${day(m.to)}/${m.to.y} · cung ${m.palace.name}`]),
    h('p', {}, MONTH_TEXT[m.palace.name][t]), reasons(m).length > 0 && list(reasons(m), 'why')]; };
  const panel = h('div', { class: 'yr-panel', 'aria-live': 'polite' });
  const bars = r.months.map((m, i) => {
    const t = monthTone(m.score);
    return h('button', { type: 'button', class: `yr-bar ${t}`, style: `--h:${Math.round(16 + 84 * (m.score - lo) / (hi - lo || 1))}%;--i:${i}`, 'aria-pressed': 'false', 'aria-label': [`${monthName(m)[0]}: ${TONE[t][0]}`, `${monthName(m)[1]}: ${TONE[t][1]}`], onclick: () => pick(i) },
      h('span', { class: 'yr-track', 'aria-hidden': 'true' }, h('i', {})), h('span', { class: 'yr-mark', 'aria-hidden': 'true' }, MARK[t]), h('span', { class: 'yr-no', 'aria-hidden': 'true' }, `${m.month}${m.leap ? '+' : ''}`));
  });
  const pick = (i: number) => { bars.forEach((b, k) => { b.setAttribute('aria-pressed', String(k === i)); }); panel.replaceChildren(h('div', {}, ...full(r.months[i]!))); };
  pick(r.months.indexOf(current ?? best));

  const dots = (s: number) => { const n = Math.max(1, Math.min(5, Math.round(2.7 + s * .55))); return h('span', { class: 'dots', role: 'img', 'aria-label': [`${n} out of 5`, `${n} trên 5`] }, Array.from({ length: 5 }, (_, i) => h('i', { class: i < n ? 'on' : '' }))); };
  const master = (who: 'duc' | 'thanh', label: T, text: T) => h('div', { class: `say ${who}` }, h('span', { class: 'face', 'aria-hidden': 'true' }), h('blockquote', {}, h('b', {}, label), h('p', {}, text)));
  const duc: T = ['Master Claude', 'Thầy Cao Lỗ Đức'];
  const thanh: T = ['Master GPT', 'Thầy Gia Phú Thành'];

  return [
    h('section', { class: `block yr-hero ${tone}` },
      h('p', { class: 'eyebrow' }, [`${pillar} ${year}, nominal age ${r.age}`, `Năm ${pillar} ${year} · ${r.age} tuổi mụ`]), h('h2', {}, name), h('p', { class: 'lead' }, lead),
      h('ul', { class: 'pills' }, h('li', {}, ['Best month: ', 'Tháng đẹp: '], h('b', {}, String(best.month))), h('li', {}, ['Slow month: ', 'Tháng giữ sức: '], h('b', {}, String(worst.month))), stars && h('li', {}, ['Star: ', 'Sao '], h('b', {}, stars.star)), stars && h('li', {}, ['Trial: ', 'Hạn '], h('b', {}, stars.trial))),
      shareButton(`van-nam-${year}`, () => ({ top: [`My ${pillar} ${year}`, `Vận năm ${pillar} ${year} của tôi`], title: name, art: null, emblem: 'van-nam', foot: FOOT,
        lines: [tr(lead), `${tr(['Best month', 'Tháng đẹp nhất'])}: ${tr(monthName(best))} (${day(best.from)} - ${day(best.to)}). ${tr(MONTH_TEXT[best.palace.name][monthTone(best.score)])}`, `${tr(thanh)}: ${tr(THANH_SAYS[r.minor.name])}`, 'xemboi.app'] }))),
    h('section', { class: 'block says' }, h('h2', {}, ['The masters say', 'Hai thầy phán']), master('duc', duc, DUC_SAYS[tone]), master('thanh', thanh, THANH_SAYS[r.minor.name])),
    section(['Month by month', 'Nhịp mười hai tháng'], note(['Lunar months. A taller bar is an easier month.', 'Mỗi cột ứng với một tháng âm lịch, cột càng cao thì tháng đó bạn càng gặp nhiều thuận lợi.'], h('span', { class: 'on-screen' }, [' Tap one to read it.', ' Muốn xem lời luận tháng nào, bạn chạm vào cột của tháng đó.'])),
      h('div', { class: 'yr-bars', style: `--n:${bars.length}`, role: 'group', 'aria-label': ['Months', 'Các tháng'] }, bars),
      h('p', { class: 'yr-key' }, (['good', 'mixed', 'hard'] as const).map((t) => h('span', { class: t }, h('i', {}, MARK[t]), ' ', TONE[t]))), panel,
      h('details', {}, h('summary', {}, ['Read all the months', 'Đọc hết các tháng']), h('div', { class: 'yr-all' }, r.months.map((m) => h('article', {}, ...full(m)))))),
    section(['Four things people ask about', 'Bốn chuyện ai cũng hỏi'], h('div', { class: 'yr-four' }, ASPECTS.map((a) => { const p = c.palaces.find((x) => x.name === a.palace)!; const s = r.at(p); return h('article', {}, h('h3', {}, a.name), dots(s), h('p', {}, a.text[monthTone(s)])); }))),
    section(['Star and trial of the year', 'Sao và hạn'], h('ul', { class: 'steps' }, starLines(c, year, r.age),
      yearlyHoa(c, year).map(({ hoa, star, palace }) => h('li', {}, h('strong', {}, HOA_TITLE[hoa], ': ', palaceTitle(palace)), h('span', { class: 'note' }, `${star} → ${hoa}`), h('span', {}, HOA[hoa][palace.name])))),
      h('details', {}, h('summary', {}, ['How the year sits on the chart', 'Các sao lưu và cung chủ năm']), h('ul', { class: 'steps' },
        h('li', { class: 'now' }, h('strong', {}, ['Leading palace (tiểu hạn): ', 'Tiểu hạn: '], palaceTitle(r.minor))), r.inDecade && h('li', { class: 'now' }, h('strong', {}, ['Year inside the decade (lưu niên đại hạn): ', 'Lưu niên đại hạn: '], palaceTitle(r.inDecade))),
        TRAVELLERS.map((k) => { const p = c.palaces[r.stars[k]]!; return h('li', {}, h('strong', {}, `L. ${k}: `, palaceTitle(p), ` (${BRANCHES[p.branch]!})`), h('span', {}, TRAVELLER_TEXT[k].text)); })))),
    conclude({ lines: [
      [`${name[0]}: ${PALACE_INFO[r.minor.name].topic[0]} take up most of your attention.`, `${name[1]}: năm này bạn sẽ để tâm nhiều nhất đến chuyện ${PALACE_INFO[r.minor.name].topic[1]}.`],
      [`Save the big steps for month ${best.month}. In month ${worst.month}, do less and rest more.`, `Có việc quan trọng, bạn nên thu xếp làm vào tháng ${best.month} âm lịch. Sang tháng ${worst.month}, bạn nên bớt việc để có thêm thời giờ nghỉ ngơi.`]], todo: YEAR_TODO[tone] })!,
  ];
}
