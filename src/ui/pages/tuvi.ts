import { BRIGHTNESS, KEY_MINOR, PALACE_INFO, readPalace } from '../../data/tuvi';
import { CHILDHOOD, DECADE, DECADE_EMPTY, HOA, HOA_TITLE, YEAR_TONE, patterns, seatTexts } from '../../data/tuvideep';
import { chartConclusion } from '../../data/conclusions';
import { BRANCHES, ELEMENT_NAMES, type Relation, pillarName, yearPillar } from '../../lib/canchi';
import { boneWeight, lighterThan } from '../../lib/bone';
import { boneReading, weigh } from '../../data/bone';
import { starLines } from '../year';
import { st as yearState } from './year';
import { solarToLunar, yearInFocus } from '../../lib/lunar';
import { todayVN } from '../../lib/time';
import { type Palace, type TuViChart, type TuViRules, PALACES, periods, HOA_NAMES, tuVi, yearlyHoa } from '../../lib/tuvi';
import { type T, tr } from '../../i18n';
import { keepBlock } from '../export';
import { FOOT, shareButton } from '../share';
import { type Child, badge, button, conclude, goodBad, h, list, note, pad, reveal, section } from '../dom';
import { birthFields, birthLine, form, parse, profiles } from '../profile';
import { MONTHS } from './home';

const st = { ran: false, rules: {} as TuViRules };
const NEEDS = { time: 'required', gender: true, place: 'old' } as const;
/** Grid cell of each branch: Tỵ Ngọ Mùi Thân on top, Dần Sửu Tý Hợi at the bottom. */
const CELL: readonly [number, number][] = [[4, 3], [4, 2], [4, 1], [3, 1], [2, 1], [1, 1], [1, 2], [1, 3], [1, 4], [2, 4], [3, 4], [4, 4]];
const DESTINY: Record<Relation, T> = {
  same: ['Destiny and cục share an element: steady going.', 'Mệnh và Cục của bạn cùng một hành nên nhìn chung cuộc đời bạn ít có chuyện lên xuống thất thường.'], fedBy: ['Cục feeds destiny: circumstances tend to help you.', 'Cục sinh Mệnh nên bạn làm gì thường cũng gặp lúc thuận lợi, có khi còn được người khác đỡ cho một tay.'],
  feeds: ['Destiny feeds cục: you give more to life than it gives back at first.', 'Mệnh sinh Cục nên lúc mới bắt tay vào việc gì, bạn thường bỏ nhiều công mà chưa được hưởng bao nhiêu.'], controls: ['Destiny restrains cục: success, but through struggle.', 'Mệnh khắc Cục nên bạn thường phải trải qua khá nhiều phen vất vả mới làm nên chuyện.'],
  controlledBy: ['Cục restrains destiny: circumstances often hold you back.', 'Cục khắc Mệnh nên nhiều khi bạn đã tính kỹ rồi mà hoàn cảnh vẫn không cho làm theo ý mình.'],
};
const palaceTitle = (p: Palace): T => [`${p.name} (${PALACE_INFO[p.name].en})`, p.name];

function cell(p: Palace, now: { decade: Palace | null; minor: Palace }): HTMLElement {
  const [row, col] = CELL[p.branch]!;
  const minor = [...p.minor].sort((a, b) => Number(!!KEY_MINOR[b.name]) - Number(!!KEY_MINOR[a.name]));
  const half = (tones: string[]) => h('ul', {}, minor.filter((s) => tones.includes(s.tone)).map((s) => h('li', { class: `${s.tone}${KEY_MINOR[s.name] ? ' key' : ''}` }, s.name, s.brightness ? ` (${BRIGHTNESS[s.brightness].short})` : '')));
  return h('div', { class: `cung${p.name === 'Mệnh' ? ' menh' : ''}${now.decade === p ? ' decade' : ''}`, style: `grid-area:${row}/${col}` },
    h('p', { class: 'cung-top' }, h('span', {}, BRANCHES[p.branch]!), h('b', {}, palaceTitle(p), p.isBody ? ' · Thân' : ''), h('span', {}, String(p.decadeStart))),
    h('p', { class: 'cung-main' }, p.main.length ? p.main.map((s) => h('span', { class: s.brightness === 'H' ? 'dim' : '' }, `${s.name}${s.brightness ? ` (${BRIGHTNESS[s.brightness].short})` : ''}`)) : h('em', {}, ['no main star', 'vô chính diệu'])),
    h('div', { class: 'cung-minor' }, half(['good', 'neutral']), half(['bad'])),
    h('p', { class: 'cung-foot' }, h('span', {}, p.stage), p.tuan || p.triet ? h('b', {}, [p.tuan && 'Tuần', p.triet && 'Triệt'].filter(Boolean).join(' · ')) : '', now.minor === p ? h('span', {}, ['this year', 'tiểu hạn']) : ''));
}

const topicOf = (p: Palace) => PALACE_INFO[p.name].topic;
const seats = (c: TuViChart, p: Palace) => seatTexts(c, p).map(({ star, text }) => h('p', {}, h('strong', {}, `${star}. `), text));
/** The palace opposite and the two in trine, with their labels. */
function neighbours(c: TuViChart, p: Palace): HTMLElement {
  const one = (k: number) => { const q = c.palaces[(p.branch + k) % 12]!; return h('span', { class: 'near' }, palaceTitle(q), ' ', badge(readPalace(c, q).tone)); };
  return h('p', { class: 'note nears' }, ['Read it with:', 'Đọc kèm:'], one(4), one(8), one(6));
}

function reading(c: TuViChart, p: Palace, open = false): HTMLElement {
  const r = readPalace(c, p);
  return h('details', { class: 'palace', open }, h('summary', {}, h('b', {}, palaceTitle(p)), h('span', { class: 'note' }, PALACE_INFO[p.name].topic), badge(r.tone)), seats(c, p),
    goodBad(r.good.length ? list(r.good) : ['Nothing stands out.', 'Không có gì nổi bật.'], r.bad.length ? list(r.bad) : ['Nothing stands out.', 'Không có gì nổi bật.']), r.notes.length ? list(r.notes, 'notes') : '', neighbours(c, p));
}

/** Ten years without a main star are read through the stars of the palace opposite. */
function emptyDecade(c: TuViChart, p: Palace): T[] {
  const stars = c.palaces[(p.branch + 6) % 12]!.main;
  if (!stars.length) return [DECADE_EMPTY];
  const names = stars.map((x) => x.name);
  return [[`No main star leads these years, so they are read through ${names.join(' and ')} in the palace opposite.`, `Mười năm này không có chính tinh nên phải xem nhờ sao ${names.join(', ')} ở cung đối diện.`], ...stars.map((x) => DECADE[x.name]!)];
}

export default function page(): Node {
  const out = h('div', { 'aria-live': 'polite' });
  const me = profiles[0]!;
  const el = form({
    title: ['Birth details', 'Thông tin sinh'], button: ['Draw the chart', 'Lập lá số'], ran: st.ran, body: [h('details', { class: 'primer' }, h('summary', {}, ['New to this? Read this first', 'Lần đầu coi bản đồ sao, bạn đọc phần này trước nhé']), list([['The chart has twelve palaces, one for each part of life: self, money, work, marriage and so on.', 'Lá số của bạn có 12 cung, mỗi cung nói về một chuyện trong đời bạn, từ tính tình, công việc, tiền bạc cho tới chuyện vợ chồng.'], ['Mệnh is who you are. Thân is who you become after about 30.', 'Muốn biết tính tình bạn vốn ra sao thì xem cung Mệnh. Từ khoảng 30 tuổi trở đi, bạn dần trở thành người thế nào thì xem thêm cung Thân.'], ['Stars sit in the palaces. (M) and (V) are strong, (Đ) is good, (B) is average, (H) is weak.', 'Trong mỗi cung đều có các sao. Bạn nhìn chữ bên cạnh tên sao sẽ biết sao đó mạnh (M, V), tốt (Đ), trung bình (B) hay yếu (H).'], ['A đại hạn is a ten-year stretch; a tiểu hạn is one year.', 'Cứ 10 năm là một đại hạn, còn mỗi năm là một tiểu hạn.'], ['In a hurry? The first box of the result is enough.', 'Nếu đang vội, bạn đọc ô tóm tắt đầu tiên là đủ.']])), birthFields(me, NEEDS)],
    submit: () => {
      const b = parse(me, NEEDS);
      st.ran = true;
      const c = tuVi(b.civil, b.zone, b.gender, st.rules);
      const t = todayVN();
      const year = solarToLunar(t.y, t.m, t.d).year;
      const now = periods(c, year);
      const focus = Math.max(c.lunar.year, yearInFocus(t)), next = periods(c, focus); // near Tết the closing words speak of the coming year
      const { pillars: q, lunar } = c;
      const alerts: Child[] = [];
      const swap = (key: keyof TuViRules, text: T) => h('span', {}, ' ', button(text, () => { st.rules[key] = !st.rules[key]; el.querySelector('form')!.requestSubmit(); }, 'ghost'));
      if (c.shiftedHours) alerts.push([`Clocks at that place ran on UTC+${7 - c.shiftedHours} then. The chart uses ${pad(c.time.h)}:${pad(c.time.mi)} on ${c.time.d}/${c.time.m}/${c.time.y} in UTC+7.`, `Vào thời điểm bạn sinh, nơi này còn dùng múi giờ UTC+${7 - c.shiftedHours}. Khi lập lá số, giờ sinh của bạn được đổi thành ${pad(c.time.h)}:${pad(c.time.mi)} ngày ${c.time.d}/${c.time.m}/${c.time.y} theo múi giờ UTC+7.`]);
      if (c.lateRat) alerts.push(h('span', {}, st.rules.keepLateDay ? ['Born after 23:00: this chart keeps the date you entered.', 'Bạn sinh sau 23 giờ, ở đây vẫn tính theo ngày sinh bạn đã nhập.'] : ['Born after 23:00: this chart counts the birth as the next day. Some sites keep the same date, which gives a different chart.', 'Bạn sinh sau 23 giờ nên ở đây tính sang ngày hôm sau. Có trang vẫn tính theo ngày bạn nhập nên lá số sẽ khác.'],
        swap('keepLateDay', st.rules.keepLateDay ? ['Use the next day', 'Tính sang ngày hôm sau'] : ['Keep the same day', 'Giữ nguyên ngày cũ'])));
      if (lunar.leap) alerts.push(h('span', {}, [`Born in leap month ${lunar.month}. This chart uses month ${c.chartMonth}.`, `Bạn sinh vào tháng ${lunar.month} nhuận, ở đây lấy tháng ${c.chartMonth} để an sao.`],
        lunar.day > 15 && [' From day 16 on, some sites count it as the next month and others keep the month.', ' Nếu bạn sinh từ ngày 16 trở đi, có trang tính sang tháng sau, có trang vẫn tính theo tháng cũ.'],
        lunar.day > 15 && swap('wholeLeap', st.rules.wholeLeap ? ['Use the next month', 'Tính sang tháng sau'] : [`Keep month ${lunar.month}`, `Giữ tháng ${lunar.month}`])));
      const edge = (c.time.h % 2 === 0 && c.time.mi >= 50) || (c.time.h % 2 === 1 && c.time.mi < 10);
      if (edge) alerts.push(['The birth time is within 10 minutes of a change of hour branch. If it is approximate, also try the neighbouring hour.', 'Giờ sinh của bạn cách lúc chuyển từ giờ địa chi này sang giờ kế tiếp không quá 10 phút. Nếu chỉ nhớ chừng chừng, bạn nên thử lập thêm một lá số theo giờ liền kề để so sánh.']);
      const center = h('div', { class: 'thienban' }, h('h3', {}, b.name || ['Tử Vi chart', 'Lá số Tử Vi']),
        h('p', { class: 'birth' }, [`${b.date.d} ${MONTHS[b.date.m - 1]![0]} ${b.date.y}, ${me.time}`, `Dương lịch ${b.date.d}/${b.date.m}/${b.date.y}, ${me.time}`]),
        h('p', { class: 'birth' }, [`Lunar day ${lunar.day}, month ${lunar.month}${lunar.leap ? ' (leap)' : ''}, ${lunar.year}`, `Âm lịch ${lunar.day}/${lunar.month}${lunar.leap ? ' nhuận' : ''}/${lunar.year}`]),
        h('p', { class: 'birth' }, [`Year ${pillarName(q.year)}, month ${pillarName(q.month)}`, `Năm ${pillarName(q.year)}, tháng ${pillarName(q.month)}`]), h('p', { class: 'birth' }, [`Day ${pillarName(q.day)}, hour ${pillarName(q.hour)}`, `Ngày ${pillarName(q.day)}, giờ ${pillarName(q.hour)}`]),
        h('p', {}, [`${c.yangYear ? 'Yang' : 'Yin'} ${c.gender === 'male' ? 'man' : 'woman'}, ${c.harmonious ? 'polarity in accord' : 'polarity reversed'}`, `${c.yangYear ? 'Dương' : 'Âm'} ${c.gender === 'male' ? 'nam' : 'nữ'}, âm dương ${c.harmonious ? 'thuận' : 'nghịch'} lý`]),
        h('p', {}, h('strong', {}, [`Destiny: ${c.destiny.name[0]}`, `Mệnh: ${c.destiny.name[1]}`])), h('p', {}, h('strong', {}, [`Cục: ${ELEMENT_NAMES[c.cuc.element][0]} ${c.cuc.number}`, `Cục: ${ELEMENT_NAMES[c.cuc.element][1]} ${['nhị', 'tam', 'tứ', 'ngũ', 'lục'][c.cuc.number - 2]} cục`])),
        h('p', {}, [`Lords: ${c.menhChu} (Mệnh), ${c.thanChu} (Thân)`, `Mệnh chủ ${c.menhChu}, Thân chủ ${c.thanChu}`]));
      const ordered = PALACES.map((n) => c.palaces.find((p) => p.name === n)!);
      const body = c.palaces[c.than]!;
      const scored = ordered.map((p) => ({ p, score: readPalace(c, p).score })).sort((a, b) => b.score - a.score);
      const [best, worst] = [scored[0]!.p, scored.at(-1)!.p];
      const spot = (label: T, p: Palace) => h('div', { class: 'part' }, h('h4', {}, label, ': ', palaceTitle(p), ' ', badge(readPalace(c, p).tone)), seats(c, p));
      const found = patterns(c);
      const decades = [...c.palaces].sort((a, b) => a.decadeStart - b.decadeStart).slice(0, 9).map((p) => {
        const live = now.decade === p;
        const tone = readPalace(c, p).tone;
        return h('li', { class: live ? 'now' : '' }, h('strong', {}, [`Ages ${p.decadeStart}-${p.decadeStart + 9}`, `${p.decadeStart}-${p.decadeStart + 9} tuổi`], live ? [' (now)', ' (hiện tại)'] : '', ' ', badge(tone)),
          h('span', { class: 'note' }, palaceTitle(p), ': ', topicOf(p)), (p.decadeStart < 10 ? [CHILDHOOD] : p.main.length ? p.main.map((x) => DECADE[x.name]!) : emptyDecade(c, p)).map((x) => h('span', {}, x)));
      });
      const bone = boneWeight({ year: c.pillars.year, month: c.lunar.month, day: c.lunar.day, hourBranch: c.pillars.hour.branch });
      const fate = boneReading(bone.total);
      const piece = (label: T, n: number) => h('li', {}, h('strong', {}, label, ': '), weigh(n));
      const yearly = (y: number) => { const w = periods(c, y); if (w.age < 1) return ''; return h('div', { class: 'part' },
        h('h4', {}, [`Lunar year ${y} (${pillarName(yearPillar(y))}), nominal age ${w.age}`, `Năm ${pillarName(yearPillar(y))} ${y}, ${w.age} tuổi mụ`]),
        h('ul', { class: 'steps' }, starLines(c, y, w.age), phase(['Focus of the year', 'Tiểu hạn'], w.minor), yearlyHoa(c, y).map(({ hoa, star, palace }) => h('li', {}, h('strong', {}, HOA_TITLE[hoa], ': ', palaceTitle(palace)), h('span', { class: 'note' }, `${star} → ${hoa}`), h('span', {}, HOA[hoa][palace.name]))))); };
      const phase = (label: T, p: Palace): HTMLElement => { const r = readPalace(c, p); return h('li', { class: 'now' }, h('strong', {}, label, ' ', badge(r.tone)), h('span', {}, [`Seated in ${palaceTitle(p)[0]}: ${PALACE_INFO[p.name].topic[0]} come to the front.`, `Hạn này rơi vào cung ${p.name} nên bạn sẽ phải để tâm nhiều hơn đến chuyện ${PALACE_INFO[p.name].topic[1]}.`]), h('span', {}, YEAR_TONE[r.tone])); };
      reveal(out,
        alerts.length ? h('ul', { class: 'warn' }, alerts.map((a) => h('li', {}, a))) : '',
        section(['Your chart in short', 'Tóm tắt lá số'], spot(['Who you are', 'Con người bạn'], c.palaces[c.menh]!), body.name !== 'Mệnh' && spot(['Who you become after about 30', 'Sau khoảng 30 tuổi'], body),
          spot(['Strongest area', 'Mảng mạnh nhất'], best), spot(['Hardest area', 'Mảng khó nhất'], worst), note(DESTINY[c.destinyVsCuc]),
          shareButton('la-so', () => { const me = c.palaces[c.menh]!; return { top: ['My Tử Vi chart', 'Lá số Tử Vi'], title: seatTexts(c, me).map((x) => x.star).join(', '), art: null, emblem: 'tu-vi', foot: FOOT,
            lines: [...seatTexts(c, me).map((x) => tr(x.text)), `${tr(['Strongest', 'Mạnh nhất'])}: ${tr(palaceTitle(best))}. ${tr(seatTexts(c, best)[0]!.text)}`, `${tr(['Hardest', 'Khó nhất'])}: ${tr(palaceTitle(worst))}. ${tr(seatTexts(c, worst)[0]!.text)}`] }; })),
        section(['Cân lượng: the weight of your birth', 'Cân lượng'], h('p', { class: 'weight' }, weigh(bone.total), ' ', badge(fate.tone)), h('p', {}, fate.text),
          note([`Heavier than about ${lighterThan(bone.total)}% of all possible birth times.`, `Tính theo ngày giờ sinh, số cân lượng của bạn cao hơn khoảng ${lighterThan(bone.total)}% các trường hợp trong bảng.`]),
          h('ul', { class: 'pieces birth' }, piece([`Year ${pillarName(c.pillars.year)}`, `Năm ${pillarName(c.pillars.year)}`], bone.year), piece([`Lunar month ${c.lunar.month}`, `Tháng ${c.lunar.month} âm lịch`], bone.month), piece([`Lunar day ${c.lunar.day}`, `Ngày ${c.lunar.day} âm lịch`], bone.day), piece([`Hour ${BRANCHES[c.pillars.hour.branch]!}`, `Giờ ${BRANCHES[c.pillars.hour.branch]!}`], bone.hour)),
          bone.chinese !== bone.total && note([`Chinese tables give ${weigh(bone.chinese)[0]} for this birth.`, `Nếu cân theo bảng của Trung Quốc, ngày sinh của bạn được ${weigh(bone.chinese)[1]}.`])),
        section(['Chart', 'Lá số'], h('div', { class: 'scroll', tabindex: 0, role: 'region', 'aria-label': ['Chart, scrolls sideways', 'Lá số, cuộn ngang được'] }, h('div', { class: 'laso' }, c.palaces.map((p) => cell(p, now)), center)),
          note(h('span', { class: 'on-screen' }, ['On a phone, swipe the chart sideways. ', 'Nếu dùng điện thoại, bạn vuốt ngang để xem hết lá số. ']), ['M, V, Đ, B, H = brightness from strongest to weakest. The number in each corner is the first nominal age of that ten-year period. Green border = current ten years.', 'M, V, Đ, B, H lần lượt là miếu, vượng, đắc, bình, hãm. Số ở góc mỗi cung cho biết bạn bắt đầu đại hạn đó năm bao nhiêu tuổi mụ. Cung có viền xanh là đại hạn bạn đang ở.'])),
        found.length > 0 && section(['Patterns in this chart', 'Cách cục trong lá số'], found.map((x) => h('div', { class: 'part' }, h('h4', {}, x.name, ' ', badge(x.tone)), h('p', {}, x.text)))),
        section(['What you were born with', 'Tứ hóa năm sinh'], h('ul', { class: 'steps' }, HOA_NAMES.map((n) => { const p = c.palaces.find((q) => q.minor.some((x) => x.name === n))!; return h('li', {}, h('strong', {}, HOA_TITLE[n], ': ', palaceTitle(p)), h('span', { class: 'note' }, n), h('span', {}, HOA[n][p.name])); }))),
        section(['The twelve palaces', 'Mười hai cung'], ordered.map((p) => reading(c, p))),
        section(['Ten years at a time', 'Từng đại hạn'], note(['Ages are nominal: one more than the usual count for most of the year.', 'Tính theo tuổi mụ.']), h('ul', { class: 'steps' }, decades)),
        section(['This year and next', 'Năm nay và năm tới'], yearly(year), yearly(year + 1),
          h('p', {}, h('a', { class: 'btn', href: '#/van-nam', onclick: () => { yearState.ran = true; } }, ['See the year month by month', 'Coi kỹ từng tháng trong năm']))),
        conclude(chartConclusion({ tones: ordered.map((p) => readPalace(c, p).tone), best: best.name, worst: worst.name, topics: PALACE_INFO, decade: next.decade && readPalace(c, next.decade).tone, year: readPalace(c, next.minor).tone, of: focus })),
        keepBlock({ id: 'tu-vi', title: ['Tử Vi birth chart', 'Lá số Tử Vi'], birth: birthLine(b.date, me.time) }));
    },
  });
  return h('div', {}, el, out);
}
