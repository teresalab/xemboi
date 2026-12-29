/** One year read by numerology: the personal year, its twelve months and what the letters of the name add. */
import { CHALLENGES, NUMBERS, PERSONAL_YEARS } from '../data/numerology';
import { ESSENCE, NUMBER_DUC, NUMBER_MONTH, NUMBER_THANH, NUMBER_YEAR_NAME, WORLD_YEAR, YEAR_ASPECTS, YEAR_FOUR } from '../data/numberyear';
import { type T, tr } from '../i18n';
import { essence, personalMonths, personalYear, pinnacles, worldYear } from '../lib/numerology';
import { type Child, type Tone, badge, h, note, section } from './dom';
import { FOOT, shareButton } from './share';

/** How much a number asks of you: the bars show pace, not luck. */
const PACE = [0, 85, 40, 74, 58, 94, 56, 20, 100, 32];
const pace = (n: number): Tone => (PACE[n]! > 70 ? 'good' : PACE[n]! > 50 ? 'mixed' : 'hard');
const PACE_NAME: Record<Tone, T> = { good: ['Go ahead', 'Nên làm tới'], mixed: ['Steady', 'Làm đều tay'], hard: ['Slow down', 'Nên chậm lại'] };
const MARK: Record<Tone, string> = { good: '▲', mixed: '●', hard: '▼' };

export function numberYear(born: { y: number; m: number; d: number }, name: string, year: number, today: { y: number; m: number }): HTMLElement[] {
  const py = personalYear(born.m, born.d, year);
  const months = personalMonths(py);
  const title = NUMBER_YEAR_NAME[py]!;
  const monthName = (i: number): T => [new Date(Date.UTC(2000, i, 1)).toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' }), `Tháng ${i + 1}`];
  const first = (n: number) => months.indexOf(n);

  const full = (i: number): Child[] => { const n = months[i]!; const t = pace(n); return [
    h('h3', {}, monthName(i), ' ', badge(t, PACE_NAME[t])),
    note([`Personal month ${n}`, `Tháng cá nhân số ${n}`], n === py ? [', the same number as your year: what the year is about shows most clearly now.', ', trùng với số của năm nên tháng này bạn sẽ thấy rõ nhất chuyện gì đáng lưu tâm trong năm.'] : ''),
    h('p', {}, NUMBER_MONTH[n]![i > 8 ? 1 : 0]!)]; };
  const panel = h('div', { class: 'yr-panel', 'aria-live': 'polite' });
  const bars = months.map((n, i) => { const t = pace(n); return h('button', { type: 'button', class: `yr-bar ${t}`, style: `--h:${PACE[n]}%;--i:${i}`, 'aria-pressed': 'false', 'aria-label': [`${monthName(i)[0]}: ${PACE_NAME[t][0]}`, `${monthName(i)[1]}: ${PACE_NAME[t][1]}`], onclick: () => pick(i) },
    h('span', { class: 'yr-track', 'aria-hidden': 'true' }, h('i', {})), h('span', { class: 'yr-mark', 'aria-hidden': 'true' }, MARK[t]), h('span', { class: 'yr-no', 'aria-hidden': 'true' }, String(i + 1))); });
  const pick = (i: number) => { bars.forEach((b, k) => { b.setAttribute('aria-pressed', String(k === i)); }); panel.replaceChildren(h('div', {}, ...full(i))); };
  pick(year === today.y ? today.m - 1 : 0);

  const age = year - born.y;
  const e = essence(name, age);
  const world = worldYear(year);
  const spans = pinnacles(born.y, born.m, born.d);
  const at = spans.findIndex((p) => p.until === null || age <= p.until);
  const turning = at > 0 && spans[at - 1]!.until === age - 1;
  const span = spans[at]!;
  const near = (y: number) => { const n = personalYear(born.m, born.d, y); return h('li', { class: y === year ? 'now' : '' }, h('strong', {}, `${y} · ${n}: `, NUMBER_YEAR_NAME[n]!), h('span', {}, PERSONAL_YEARS[n]!)); };
  const say = (who: 'duc' | 'thanh', label: T, text: T) => h('div', { class: `say ${who}` }, h('span', { class: 'face', 'aria-hidden': 'true' }), h('blockquote', {}, h('b', {}, label), h('p', {}, text)));

  return [
    h('section', { class: 'block yr-hero mixed' }, h('p', { class: 'eyebrow' }, [`Personal year ${year}: number ${py}`, `Năm cá nhân ${year}: số ${py}`]), h('h2', {}, title), h('p', { class: 'lead' }, PERSONAL_YEARS[py]!),
      h('ul', { class: 'pills' }, ([[1, ['Begin: ', 'Khởi sự: ']], [8, ['Money talk: ', 'Bàn chuyện tiền: ']], [7, ['Rest: ', 'Nghỉ ngơi: ']], [9, ['Wrap up: ', 'Thu xếp: ']]] as [number, T][]).map(([n, t]) => h('li', {}, t, h('b', {}, [monthName(first(n))[0], `tháng ${first(n) + 1}`])))),
      shareButton(`than-so-hoc-${year}`, () => ({ top: [`My ${year} in numbers`, `Năm ${year} của tôi theo thần số học`], title, art: null, emblem: 'numerology', foot: FOOT,
        lines: [`${tr(['Personal year', 'Năm cá nhân'])} ${py}. ${tr(PERSONAL_YEARS[py]!)}`, `${tr(['Master GPT', 'Thầy Gia Phú Thành'])}: ${tr(NUMBER_THANH[py]!)}`, 'xemboi.app'] }))),
    section(['Four sides of the year', 'Bốn chuyện trong năm'], h('div', { class: 'yr-four' }, YEAR_ASPECTS.map((a, i) => h('article', {}, h('h3', {}, a), h('p', {}, YEAR_FOUR[py]![i]!))))),
    section(['Twelve months', 'Từng tháng một'], note(['Calendar months. A tall bar is a month to act, a short one is a month to rest.', 'Các tháng được tính theo dương lịch. Tháng nào có cột cao, bạn nên mạnh dạn làm tới, tháng nào có cột thấp, bạn nên giữ sức.'], h('span', { class: 'on-screen' }, [' Tap one to read it.', ' Muốn xem lời luận tháng nào, bạn chạm vào cột của tháng đó.'])),
      h('div', { class: 'yr-bars', style: '--n:12', role: 'group', 'aria-label': ['Months', 'Các tháng'] }, bars),
      h('p', { class: 'yr-key' }, (['good', 'mixed', 'hard'] as const).map((t) => h('span', { class: t }, h('i', {}, MARK[t]), ' ', PACE_NAME[t]))), panel,
      h('details', {}, h('summary', {}, ['Read all the months', 'Đọc hết các tháng']), h('div', { class: 'yr-all' }, months.map((_, i) => h('article', {}, ...full(i)))))),
    section(['What else is at work', 'Những con số đi cùng năm này'], h('ul', { class: 'steps' },
      e && h('li', {}, h('strong', {}, [`From your name: ${e.letters.join(' + ')}, number ${e.number}`, `Từ họ tên: ${e.letters.join(' + ')}, ra số ${e.number}`]),
        note([`Letters of the name take turns. These run for a year from your ${year} birthday.`, `Các chữ cái trong tên bạn thay phiên nhau. Từ sinh nhật năm ${year}, tới lượt những chữ dưới đây.`]), h('span', {}, ESSENCE[e.number]!),
        e.number === py && h('span', {}, [' It matches your personal year, so everything about this year comes on stronger. Go easy.', ' Số này trùng với số năm cá nhân của bạn nên chuyện vui buồn trong năm bạn đều cảm nhận rõ hơn. Bạn nhớ làm việc vừa sức.'])),
      h('li', {}, h('strong', {}, [`Longer period: peak ${span.pinnacle}, challenge ${span.challenge}`, `Chặng đời: đỉnh ${span.pinnacle}, thử thách ${span.challenge}`]),
        turning && h('span', {}, [`A new period of your life begins in ${year}. `, `Bạn bước sang một chặng mới đúng vào năm ${year}. `]),
        h('span', {}, [`${NUMBERS[span.pinnacle]!.good[0]} The test: ${CHALLENGES[span.challenge]![0]}.`, `${NUMBERS[span.pinnacle]!.good[1]} Thử thách: ${CHALLENGES[span.challenge]![1]}.`])),
      h('li', {}, h('strong', {}, [`Everyone’s year: number ${world}`, `Năm chung của mọi người: số ${world}`]),
        h('span', {}, [`In ${year} ${WORLD_YEAR[world]![0]}${world === py ? ', and your own year has the same number' : ''}.`, `Năm ${year}, ${WORLD_YEAR[world]![1]}${world === py ? '. Năm của riêng bạn cũng mang số này' : ''}.`])))),
    section(['Before and after', 'Năm trước và năm sau'], h('ul', { class: 'steps' }, [year - 1, year, year + 1].filter((y) => y >= born.y).map(near))),
    h('section', { class: 'block says' }, h('h2', {}, ['The masters say', 'Hai thầy phán']), say('duc', ['Master Claude', 'Thầy Cao Lỗ Đức'], NUMBER_DUC[py]!), say('thanh', ['Master GPT', 'Thầy Gia Phú Thành'], NUMBER_THANH[py]!)),
  ];
}
