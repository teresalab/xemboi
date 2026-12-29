/**
 * The closing paragraph of each reading. Every function looks at the whole result:
 * what repeats, what pulls the other way, and one thing to do about it.
 */
import type { T } from '../i18n';
import type { Tone } from '../ui/dom';
import type { PalaceName } from '../lib/tuvi';
import type { Purpose } from '../lib/compat';
import type { ElementName } from './astrodeep';
import { FEATURES, type PhotoKind, type Picks } from './features';
import { BY_EYE } from './palmdeep';
import { type Suit } from './tarot';

export interface Conclusion { lines: T[]; todo: T }

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const join = (items: readonly T[]): T => [0, 1].map((k) => {
  const x = items.map((t) => lower(t[k]!));
  // "mouth and lips" is one feature, so a list holding it needs another joining word.
  const and = x.some((s) => s.includes(k ? ' và ' : ' and ')) ? (k ? ' cùng với ' : ' as well as ') : k ? ' và ' : ' and ';
  return x.length < 2 ? x.join('') : `${x.slice(0, -1).join(', ')}${and}${x.at(-1)}`;
}) as unknown as T;

/* ---------- Palm and face ---------- */
type Pole = 'bold' | 'careful' | 'warm' | 'cool' | 'logic' | 'dream' | 'steady' | 'shift';
/** What each option says about the person, main trait first. */
const POLES: Record<PhotoKind, Record<string, Record<string, readonly Pole[]>>> = {
  palm: {
    hand: { earth: ['steady', 'logic'], air: ['dream', 'warm'], fire: ['bold', 'shift'], water: ['dream', 'warm'] },
    heart: { index: ['warm', 'steady'], middle: ['warm', 'bold'], short: ['cool', 'logic'], broken: ['warm', 'shift'] },
    head: { straight: ['logic', 'steady'], curved: ['dream'], short: ['bold', 'logic'], broken: ['shift', 'careful'] },
    life: { wide: ['bold', 'warm'], close: ['careful'], faint: ['careful', 'logic'], broken: ['shift'] },
    fate: { clear: ['steady'], broken: ['shift', 'bold'], absent: ['shift', 'dream'] },
    marriage: { one: ['steady', 'warm'], many: ['warm'], fork: ['shift'], faint: ['cool'] },
    sun: { clear: ['bold'], several: ['shift', 'dream'], faint: ['careful'] },
    mount: { venus: ['warm'], jupiter: ['bold'], saturn: ['careful', 'steady'], apollo: ['dream', 'bold'], mercury: ['logic', 'shift'], moon: ['dream'] },
    sign: { m: ['logic', 'bold'], simian: ['steady', 'bold'], cross: ['dream'], star: ['bold'] },
    thumb: { supple: ['shift', 'warm'], firm: ['steady'] },
    gap: { tight: ['careful'], open: ['warm'] },
  },
  face: {
    shape: { oval: ['careful', 'warm'], round: ['warm'], square: ['steady', 'bold'], long: ['careful', 'cool'], heart: ['dream', 'shift'] },
    forehead: { high: ['logic'], medium: ['steady'], low: ['bold'] },
    brows: { thick: ['bold', 'warm'], thin: ['careful'], arched: ['warm'], straight: ['logic', 'cool'] },
    eyes: { large: ['warm', 'bold'], small: ['careful', 'logic'], almond: ['bold'], downturned: ['warm', 'careful'] },
    nose: { straight: ['steady', 'cool'], low: ['warm'], fleshy: ['warm', 'bold'], hooked: ['logic'], upturned: ['warm', 'shift'] },
    ears: { lobed: ['steady'], small: ['bold'], attached: ['bold'], protruding: ['dream'] },
    mouth: { full: ['warm'], thin: ['cool', 'logic'], wide: ['bold', 'warm'], small: ['careful'] },
    cheeks: { high: ['bold'], flat: ['warm'] },
    chin: { strong: ['steady'], round: ['warm'], pointed: ['dream', 'bold'], receding: ['shift'] },
  },
};
const OPPOSITE: Record<Pole, Pole> = { bold: 'careful', careful: 'bold', warm: 'cool', cool: 'warm', logic: 'dream', dream: 'logic', steady: 'shift', shift: 'steady' };
const POLE: Record<Pole, { main: T; also: T; todo: T }> = {
  bold: { main: ['When you see something that needs doing, you get on with it.', 'Nhìn chung, bạn là người dám làm, thấy việc cần thì xắn tay vào ngay chứ ít khi ngồi đợi.'],
    also: ['You’re also willing to go first when everyone else hesitates.', 'Bạn cũng khá gan dạ, dám đi đầu khi người khác còn ngần ngại.'],
    todo: ['Before you say yes again, count how many jobs you’ve taken on. Finish one first.', 'Bạn thử đếm xem mình đang ôm bao nhiêu việc. Dù có người nhờ thêm, bạn cũng nên làm cho xong một việc cũ rồi hãy nhận.'] },
  careful: { main: ['You’re careful by nature. You’d rather take your time than have to do it all twice.', 'Nhìn chung, bạn cẩn thận, thà chậm một chút còn hơn phải hối tiếc về sau.'],
    also: ['You’re cautious too, and usually look before you leap.', 'Bạn lại khá cẩn thận, hiếm khi làm gì mà chưa nhìn trước ngó sau.'],
    todo: ['Once you’re about seventy per cent ready, get started. Some things only become clear as you go.', 'Bạn chuẩn bị được bảy phần mười là có thể bắt tay vào làm rồi, vì ba phần còn lại có làm mới biết.'] },
  warm: { main: ['You tend to put the people you care about first.', 'Nhìn chung, bạn sống nặng tình cảm, làm gì cũng nghĩ tới những người quanh mình trước.'],
    also: ['People also notice how warm you are.', 'Bạn lại sống tình cảm, ai gần gũi với bạn lâu ngày đều biết.'],
    todo: ['Save some of that care for yourself. Tell people what you need instead of waiting for them to guess.', 'Bạn hay lo cho người khác đến quên cả mình. Khi cần ai giúp việc gì, bạn nên nói ra, đừng đợi người ta tự đoán.'] },
  cool: { main: ['You’re reserved by nature. You look calm, but there’s more on your mind than you let on.', 'Nhìn chung, bạn khá kín đáo. Trông bạn lúc nào cũng bình thản, ít ai biết trong lòng bạn còn bao nhiêu chuyện chưa nói ra.'],
    also: ['You also keep your distance, and few people know what you really feel.', 'Bạn cũng ít để ai đến quá gần, thành thử chẳng mấy người biết bạn đang vui hay buồn.'],
    todo: ['Tell one person you trust what is on your mind this week. They cannot read it from your face.', 'Tuần này, bạn thử đem chuyện đang nghĩ ngợi trong lòng kể cho một người mình tin cậy nghe. Nhìn nét mặt bạn thôi, người ta khó đoán ra lắm.'] },
  logic: { main: ['You like to think things through. If something doesn’t make sense, you’re unlikely to do it.', 'Nhìn chung, bạn thiên về lý trí, việc gì cũng phải thấy hợp lý mới chịu làm.'],
    also: ['You also keep a clear head. A few well-chosen words rarely sway you.', 'Bạn cũng khá tỉnh táo, chuyện gì còn nghi ngại thì ít khi tự kiếm cớ cho xuôi tai để làm liều.'],
    todo: ['In your next argument, ask how the other person feels before you explain why you are right.', 'Lần tới có tranh luận, bạn thử hỏi xem người kia có gì ấm ức rồi hãy phân trần vì sao mình cho là mình đúng.'] },
  dream: { main: ['You have a vivid imagination and often sense things long before you can explain them.', 'Nhìn chung, bạn giàu trí tưởng tượng, nhiều khi đã linh cảm được chuyện gì đó dù chưa giải thích được vì sao.'],
    also: ['Your imagination also helps you spot possibilities others miss.', 'Bạn lại giàu trí tưởng tượng nên hay nghĩ ra những cách làm người khác chưa nghĩ tới.'],
    todo: ['Pick your favourite idea and set a date to take the first small step. Otherwise it’s just a nice thought.', 'Trong mấy ý tưởng bạn đang ấp ủ, bạn thử chọn lấy một ý mình thích nhất rồi định ngày làm việc đầu tiên, dù chỉ là việc nhỏ. Để lâu, có khi bạn lại tiếc vì chưa làm.'] },
  steady: { main: ['Once you’ve made up your mind, you tend to see things through.', 'Nhìn chung, bạn là người bền bỉ, đã chọn điều gì thì theo điều ấy tới cùng.'],
    also: ['You’re persistent too. You rarely leave a job half done.', 'Bạn lại bền chí, ít khi để việc gì dở dang giữa chừng.'],
    todo: ['Once in a while, ask whether you still want this, or only keep going because you started.', 'Lâu lâu bạn nên tự hỏi mình còn muốn làm việc ấy nữa không, hay chỉ tiếc công đã bỏ ra nên cố làm cho xong.'] },
  shift: { main: ['You adapt easily and soon find your feet when things change.', 'Nhìn chung, bạn là người linh hoạt, hoàn cảnh thay đổi thì bạn cũng mau tìm được cách xoay xở.'],
    also: ['You change course easily as well, which helps when plans fall through.', 'Bạn cũng khéo xoay xở, lỡ việc không thành như dự tính thì vẫn nghĩ ra cách khác.'],
    todo: ['Pick one thing and stay with it for three months before judging whether it works.', 'Bạn thử chọn một việc rồi làm đều đặn suốt ba tháng xem kết quả ra sao.'] },
};
/** What each side of an inner tension sounds like: "X wants to ..., while Y ...". */
const PULL: Record<Pole, T> = {
  bold: ['push ahead', 'muốn lao tới ngay'], careful: ['hold back', 'muốn chậm lại'], warm: ['open up', 'muốn mở lòng'], cool: ['keep things in', 'muốn giữ kín lòng mình'],
  logic: ['think it through', 'muốn suy xét cho thấu đáo'], dream: ['follow a hunch', 'muốn nghe theo linh cảm'], steady: ['stay the course', 'muốn theo hướng đã định'], shift: ['try something else', 'muốn thử hướng khác'],
};

export function photoConclusion(kind: PhotoKind, picks: Picks): Conclusion | null {
  const seen = [...FEATURES[kind], ...BY_EYE[kind]].flatMap((f) => { const p = POLES[kind][f.id]?.[picks[f.id] ?? '']; return p ? [{ name: f.name, poles: p }] : []; });
  if (seen.length < 2) return null;
  const score = new Map<Pole, number>();
  for (const { poles } of seen) poles.forEach((p, i) => score.set(p, (score.get(p) ?? 0) + (i ? 1 : 1.5)));
  const [top, ...rest] = [...score].sort((a, b) => b[1] - a[1]).map(([p]) => p) as [Pole, ...Pole[]];
  const by = (p: Pole) => seen.filter((x) => x.poles.includes(p)).map((x) => x.name);
  const lines: T[] = [POLE[top].main];
  const proof = by(top);
  if (proof.length > 1) { const j = join(proof); lines[0] = [`${POLE[top].main[0]} It shows in your ${j[0]}.`, `${POLE[top].main[1]} Xem thêm ${j[1]} cũng thấy bạn có nét tính ấy.`]; }
  const second = rest.find((p) => p !== OPPOSITE[top]);
  if (second) lines.push(POLE[second].also);
  // One real contradiction makes the portrait honest: name the two features that disagree.
  const clash = [top, ...rest].find((p) => score.has(OPPOSITE[p]));
  if (clash) {
    const [a, b] = (['bold', 'warm', 'logic', 'steady'] as Pole[]).includes(clash) ? [clash, OPPOSITE[clash]] : [OPPOSITE[clash], clash];
    const [x, y] = [by(a)[0]!, by(b).find((n) => n !== by(a)[0]) ?? by(b)[0]!];
    if (x !== y) lines.push([`There’s a difference of opinion here. Your ${lower(x[0])} says to ${PULL[a][0]}, while your ${lower(y[0])} says to ${PULL[b][0]}. No wonder you sometimes argue with yourself.`,
      `Xem ${lower(x[1])} thì thấy bạn ${PULL[a][1]}, xem đến ${lower(y[1])} lại thấy bạn ${PULL[b][1]}. Thảo nào có lúc bạn phân vân mãi, chẳng biết nên theo bên nào.`]);
  }
  return { lines, todo: POLE[top].todo };
}

/* ---------- Moles ---------- */
type Area = 'money' | 'love' | 'home' | 'work' | 'talk';
const AREA_OF: Record<string, Area> = {
  hairline: 'home', forehead: 'work', templeSide: 'work', browAbove: 'money', browIn: 'work', glabella: 'work', eyelid: 'home', eyeCorner: 'love', underEye: 'home', bridge: 'love', noseMid: 'money', noseTip: 'money',
  nostril: 'money', cheekbone: 'work', cheek: 'talk', philtrum: 'home', upperLip: 'talk', lip: 'talk', lowerLip: 'home', chin: 'work', jaw: 'talk', ear: 'home',
};
const AREA: Record<Area, { name: T; todo: T }> = {
  money: { name: ['money', 'tiền bạc'], todo: ['Put money aside the day it arrives, before anyone asks you for it.', 'Tiền vừa về, bạn nên cất riêng một phần ngay hôm đó, trước khi có ai kịp hỏi mượn.'] },
  love: { name: ['love', 'tình cảm'], todo: ['Talk about where you stand with each other early on, while it’s still easy to bring up.', 'Bạn nên sớm hỏi xem người kia coi hai người là gì của nhau, để lâu lại khó mở lời.'] },
  home: { name: ['family and home', 'gia đình, nhà cửa'], todo: ['Find a quiet moment to talk over a family worry you’ve been keeping to yourself.', 'Chuyện trong nhà còn vướng chỗ nào, bạn đợi lúc mọi người bình tĩnh rồi cùng bàn cách giải quyết, đừng ôm hết vào mình.'] },
  work: { name: ['work and ambition', 'công việc, chí hướng'], todo: ['Write down what you most want to do this year. Turn down one thing that would get in the way.', 'Bạn viết ra việc mình muốn làm nhất năm nay, rồi thử từ chối một việc không giúp ích gì cho dự định đó.'] },
  talk: { name: ['dealing with people', 'giao tiếp với mọi người'], todo: ['When you’re itching to fire back, sleep on it first.', 'Khi nóng lòng muốn trả lời ngay, bạn thử đợi tới sáng hôm sau xem mình còn muốn nói như vậy không.'] },
};
export function moleConclusion(moles: readonly { id: string; omen: Tone; area?: Area }[]): Conclusion | null {
  if (!moles.length) return null;
  const sum = moles.reduce((n, m) => n + (m.omen === 'good' ? 1 : m.omen === 'hard' ? -1 : 0), 0);
  const tone: T = sum > 0 ? ['On balance, these moles are a good sign. They point to more help than trouble.', 'Nhìn chung, bạn có tướng nốt ruồi khá tốt, hay được người khác giúp đỡ và ít gặp trắc trở.']
    : sum < 0 ? ['There’s plenty to watch out for here. Most of what you get, you earn the hard way.', 'Xem tướng nốt ruồi thì bạn có khá nhiều chuyện phải lo, muốn có được thứ gì cũng thường phải vất vả mới kiếm ra.']
      : ['The good and bad are evenly matched. How you live can tip the balance.', 'Xem chung các nốt ruồi này thì thấy chuyện may và chuyện rủi gần ngang nhau.'];
  const count = new Map<Area, number>();
  for (const m of moles) { const a = m.area ?? AREA_OF[m.id]!; count.set(a, (count.get(a) ?? 0) + 1); }
  const [area, n] = [...count].sort((a, b) => b[1] - a[1])[0]!;
  const { name, todo } = AREA[area];
  const line: T = moles.length === 1 ? [`This mole has most to say about ${name[0]}.`, `Nốt ruồi này chủ yếu nói về chuyện ${name[1]}.`]
    : n > 1 ? [`${n} out of ${moles.length} moles point to ${name[0]}. Start there.`, `Trong số ${moles.length} nốt ruồi có tới ${n} nốt cùng nói về chuyện ${name[1]}, nên bạn cần để ý chuyện này trước tiên.`]
      : [`They each touch a different part of life. Start with ${name[0]}.`, `Mỗi nốt ruồi nói về một chuyện riêng, bạn có thể xem phần ${name[1]} trước.`];
  return { lines: [tone, line], todo };
}

/* ---------- Compatibility ---------- */
const MATCH: Record<Purpose, readonly [T, T, T]> = {
  love: [['You two suit each other. This is worth pursuing, so spend time together and skip the loyalty tests.', 'Hai người vốn hợp nhau, mối này đáng để vun vén. Có thì giờ thì dành cho nhau, đừng bày trò thử lòng.'],
    ['Take your time getting to know each other. Your first real row may tell you more than the first few dates.', 'Hai người nên thong thả tìm hiểu nhau thêm. Phải có lần giận nhau ra trò mới biết hai người hợp nhau tới đâu.'],
    ['Love alone won’t carry you through. You both need to give ground. One person doing it all soon wears thin.', 'Ngoài chuyện thương nhau, hai người còn phải xem mình có chịu nhường nhịn nhau không rồi hãy tính chuyện lâu dài.']],
  marriage: [['You’ve got a good foundation for a home together. Talk early about money and what each family expects of you.', 'Hai người khá hợp để nên vợ nên chồng. Chuyện tiền nong và bổn phận với hai bên gia đình, hai người bàn với nhau sớm thì sau này dễ sống chung hơn.'],
    ['This could be a good marriage if you talk through what’s bothering you before the wedding.', 'Hai người vẫn có thể sống hạnh phúc với nhau, miễn là bàn cho ra lẽ những chuyện còn vướng trước ngày cưới.'],
    ['Don’t rush into marriage. See how you handle a rough patch together before you decide.', 'Hai người khoan tính chuyện cưới, đợi xem lúc gặp khó khăn có cùng nhau lo liệu được không rồi hãy quyết.']],
  business: [['Good partners. Put the split of work and profit on paper and start.', 'Hai người khá hợp làm ăn với nhau. Trước khi bắt tay vào làm, hai người nên ghi rõ ai lo việc gì, tiền lời chia ra sao.'],
    ['Try one small deal together before putting in real money.', 'Trước hết, hai người nên làm chung một vụ nhỏ, thấy êm xuôi rồi hãy bỏ vốn lớn.'],
    ['You’re better suited to friendship than business. Shared funds and shared authority are both likely sore points.', 'Hai người làm bạn thì hợp hơn làm ăn chung. Nếu buộc phải làm chung, tốt nhất là tiền ai nấy giữ, việc ai người ấy tự quyết.']],
};
export function matchConclusion(purpose: Purpose, percent: number, factors: readonly { title: T; score: number }[]): Conclusion {
  const sorted = [...factors].filter((f) => f.score).sort((a, b) => b.score - a.score);
  const [best, worst] = [sorted[0], sorted.at(-1)];
  const lines: T[] = [];
  if (best && best.score > 0) lines.push([`Your strongest bond comes from ${best.title[0]}.`, `Hai người hợp nhau nhất về ${lower(best.title[1])}.`]);
  if (worst && worst.score < 0) lines.push([`The likeliest source of friction is ${worst.title[0]}.`, `Hai người dễ bất hòa nhất về ${lower(worst.title[1])}.`]);
  if (!lines.length) lines.push(['Nothing here binds you strongly or drives you apart.', 'Giữa hai người chưa có nhiều ràng buộc, cũng ít có chuyện khiến đôi bên xa cách.']);
  return { lines, todo: MATCH[purpose][percent >= 58 ? 0 : percent >= 42 ? 1 : 2] };
}

/* ---------- Numerology ---------- */
const PATH_TODO: Record<number, T> = {
  1: ['Let someone help you with one thing this month, and let them do it their way.', 'Tháng này, có ai ngỏ ý giúp bạn một tay thì thử nhận lời, để họ tự liệu xem làm cách nào.'],
  2: ['Say no once this week. One sentence of explanation is plenty.', 'Tuần này, gặp việc không muốn nhận, bạn thử từ chối một lần xem sao, chỉ cần nói gọn lý do trong một câu.'],
  3: ['See one idea through before you start telling people about the next.', 'Bạn làm cho xong việc mình đã nghĩ ra rồi hãy kể cho người khác nghe mình định làm gì tiếp theo.'],
  4: ['Leave one day a week unplanned. Even your calendar could use a day off.', 'Mỗi tuần, bạn thử chừa ra một ngày không tính trước sẽ làm gì, tới hôm đó muốn làm gì thì làm.'],
  5: ['Stick to one habit for a hundred days. Even a wanderer needs somewhere to come back to.', 'Dù có thích bay nhảy đến đâu, bạn thử chọn một việc rồi làm đều đặn mỗi ngày cho đủ một trăm ngày.'],
  6: ['Ask people whether they want help before you give it.', 'Trước khi lo giùm ai việc gì, bạn hỏi xem họ có cần không đã.'],
  7: ['Share a thought while it is still unfinished. People get closer that way.', 'Có chuyện gì còn đang nghĩ dở, bạn thử đem ra tâm tình với người thân xem, biết đâu hai bên lại hiểu nhau hơn.'],
  8: ['Decide how much is enough, write the number down, and stop there.', 'Bạn tính trước xem bao nhiêu là đủ với mình rồi ghi con số đó ra giấy, tới mức ấy thì dừng.'],
  9: ['Let go of one thing that ended long ago.', 'Chuyện đã qua lâu rồi mà bạn vẫn còn để bụng, lần này bạn thử bỏ qua xem sao.'],
  11: ['Give yourself a little quiet time each day. If a hunch is still there the next morning, act on it.', 'Mỗi ngày, bạn dành chút thì giờ ngồi yên cho đầu óc thư thả. Lúc ấy, nếu vẫn còn linh cảm như lúc đầu thì hãy làm theo.'],
  22: ['Pick one part of your big plan you can finish in a week.', 'Dù việc lớn đến đâu, bạn cũng thử bắt đầu từ một phần mình có thể làm xong trong một tuần.'],
  33: ['Look after yourself first today. Others can wait an hour.', 'Hôm nay bạn dành một tiếng lo việc của mình trước, chuyện của người khác để sau một tiếng cũng được.'],
};
const YEAR_WORD: Record<number, T> = {
  1: ['start something', 'bắt đầu việc mới'], 2: ['be patient and work with others', 'tập kiên nhẫn khi làm việc chung với người khác'], 3: ['create things and see friends', 'sáng tạo và gặp gỡ mọi người'],
  4: ['lay the groundwork', 'gây dựng nền tảng'], 5: ['change what has gone stale', 'thay đổi những gì đã cũ'], 6: ['look after home and family', 'chăm lo cho gia đình'],
  7: ['learn and rest', 'học thêm và nghỉ ngơi'], 8: ['reap the rewards of your work', 'hưởng thành quả bao lâu nay mình gây dựng'], 9: ['tie up loose ends', 'làm nốt những việc còn dang dở rồi cho qua'],
};
export function numberConclusion(numbers: readonly number[], titles: Record<number, { title: T }>, year: number, personalYear: number): Conclusion {
  const path = numbers[0]!;
  const same = numbers.filter((n) => n === path).length;
  const t = titles[path]!.title;
  const lines: T[] = [same > 1 ? [`${t[0]} (${path}) comes up ${same} times, making it your most pronounced trait.`, `Số ${path} xuất hiện tới ${same} lần, nên nét tính cách nổi bật nhất của bạn là ${lower(t[1])}.`]
    : [`Your defining number is ${path}, the ${lower(t[0])}.`, `Số chủ đạo của bạn là ${path}, ứng với ${lower(t[1])}.`]];
  const [soul, face] = [numbers[3], numbers[4]];
  if (soul && face) lines.push(soul === face ? ['What people see in you matches what you really want, so you’re easy to read.', 'Trong lòng muốn gì, bạn thường để lộ ra hết nên người khác dễ đoán được ý bạn.']
    : [`People first see the ${lower(titles[face]!.title[0])} in you, while inside you are closer to the ${lower(titles[soul]!.title[0])}. New friends may need time to notice.`, `Mới gặp, người ta thường thấy bạn giống ${lower(titles[face]!.title[1])}. Có khi quen nhau một thời gian rồi họ mới nhận ra tính tình thật của bạn lại giống ${lower(titles[soul]!.title[1])} hơn.`]);
  lines.push([`${year} is a year to ${YEAR_WORD[personalYear]![0]}.`, `Năm ${year} thích hợp để ${YEAR_WORD[personalYear]![1]}.`]);
  return { lines, todo: PATH_TODO[path]! };
}

/* ---------- Tử Vi ---------- */
const PALACE_TODO: Record<PalaceName, T> = {
  'Mệnh': ['Work on one habit of yours that has cost you before. Nobody else can do that part.', 'Bạn thử nhớ xem mình từng chịu thiệt vì thói quen nào rồi tự sửa dần thói quen đó.'],
  'Phụ mẫu': ['Bring up problems with your parents or your boss early and tactfully, before the problems pile up.', 'Có gì khó nói với cha mẹ hay cấp trên, bạn nên lựa lời thưa chuyện sớm, đừng để dồn lại.'],
  'Phúc đức': ['Protect your sleep and keep one quiet hour a week. Your peace of mind needs looking after.', 'Bạn nhớ ngủ cho đúng giờ và mỗi tuần dành riêng một tiếng ở chỗ yên tĩnh cho đầu óc được nghỉ ngơi.'],
  'Điền trạch': ['Read property papers twice and do not borrow to the limit for a house.', 'Giấy tờ nhà đất, bạn nên đọc kỹ hai lượt. Nếu phải vay tiền mua nhà, bạn đừng vay tới mức tối đa.'],
  'Quan lộc': ['Pick one skill and get really good at it before chasing titles.', 'Bạn chọn lấy một việc trong nghề mà học cho thật giỏi rồi hãy tính chuyện lên chức.'],
  'Nô bộc': ['Be slow to lend and to share secrets, even with people you like.', 'Dù quý ai tới đâu, bạn cũng đừng vội cho mượn tiền hay kể chuyện riêng tư.'],
  'Thiên di': ['Prepare more than usual before trips and before working with strangers.', 'Mỗi lần đi xa hay làm việc với người lạ, bạn nên chuẩn bị kỹ hơn thường ngày một chút.'],
  'Tật ách': ['Do not wait until you are worn out. Rest while things still feel fine.', 'Bạn nên dành thì giờ nghỉ ngơi ngay cả khi còn khỏe, đừng đợi tới lúc hết hơi mới chịu nghỉ.'],
  'Tài bạch': ['Save first, spend what is left, and stay out of quick-profit schemes.', 'Có tiền, bạn nên để dành một phần trước rồi mới tiêu. Ai rủ làm ăn mà hứa mau giàu thì bạn nên tránh xa.'],
  'Tử tức': ['Children and long-term projects have something in common. A little time every day beats the occasional grand gesture.', 'Dù là chăm con hay lo công việc lâu dài, bạn chịu khó dành thì giờ mỗi ngày một ít vẫn hơn lâu lâu mới dồn hết sức vào một bữa.'],
  'Phu thê': ['Talk about the small annoyances while they are small.', 'Người thương có làm gì khiến bạn bực mình, bạn nên nói ra ngay khi chuyện còn nhỏ.'],
  'Huynh đệ': ['Money can complicate things between siblings. Let old grievances go.', 'Anh chị em trong nhà nên rõ ràng với nhau về tiền nong, chuyện cũ bỏ qua được thì bạn nên bỏ qua.'],
};
const PHASE: Record<Tone, Record<Tone, T>> = {
  good: { good: ['Both your ten-year cycle and {y} look favourable. It’s a good time for that big plan you’ve been sitting on.', 'Đại hạn đang tốt, năm {y} lại thuận lợi, bạn có ấp ủ việc lớn gì bấy lâu nay thì nên làm trong năm này.'],
    mixed: ['Your ten-year cycle looks favourable, though {y} has a few bumps. Stay on course and slow down a little.', 'Đại hạn đang tốt, riêng năm {y} bạn gặp vài trắc trở. Việc đang làm, bạn cứ tiếp tục, thong thả hơn một chút là được.'],
    hard: ['Your ten-year cycle looks favourable, but {y} is a tough year. A pause needn’t mean you’ve taken a wrong turn.', 'Đại hạn đang tốt, riêng năm {y} lại khá nặng. Bạn có thể tạm nghỉ một thời gian, đừng thấy một năm khó khăn mà vội cho là mình đã tính sai.'] },
  mixed: { good: ['Your ten-year cycle has its ups and downs, but {y} looks promising. Take the chances that come your way.', 'Đại hạn này có lúc được lúc mất, may mà năm {y} khá thuận lợi, bạn gặp dịp tốt thì đừng bỏ lỡ.'],
    mixed: ['Both your ten-year cycle and {y} look mixed. Take things one small step at a time.', 'Cả đại hạn lẫn năm {y} đều có chuyện hay chuyện dở, bạn nên chia việc ra làm từng phần nhỏ, mỗi ngày làm một ít.'],
    hard: ['Your ten-year cycle is uneven, and {y} looks like one of the harder years. Focus on keeping what you have.', 'Đại hạn này lúc được lúc mất, năm {y} lại có phần khó khăn nên trước hết bạn phải lo giữ những gì mình đang có.'] },
  hard: { good: ['{y} offers a breather in a demanding ten-year cycle. There’s room to mend what’s broken and build up a reserve.', 'Trong đại hạn vất vả này, năm {y} bạn được dễ thở hơn đôi chút. Bạn nên tranh thủ sửa những chỗ mình còn làm chưa tốt và để dành thêm ít tiền.'],
    mixed: ['Your ten-year cycle is demanding, but {y} looks manageable. Think twice before taking on more.', 'Đại hạn này vất vả, năm {y} tuy tạm ổn nhưng bạn cũng đừng nhận thêm việc nặng vào mình.'],
    hard: ['Both your ten-year cycle and {y} look tough. Lean on those close to you and give things time. Even a difficult cycle has an end.', 'Cả đại hạn lẫn năm {y} đều nặng, lúc khó khăn bạn nên nhờ người thân đỡ đần. Trong lúc chờ qua hạn, bạn chịu khó dè sẻn chi tiêu một chút.'] },
};
export function chartConclusion(o: { tones: readonly Tone[]; best: PalaceName; worst: PalaceName; topics: Record<PalaceName, { topic: T }>; decade: Tone | null; year: Tone; /** The lunar year that `year` speaks of. */ of: number }): Conclusion {
  const [good, hard] = [o.tones.filter((t) => t === 'good').length, o.tones.filter((t) => t === 'hard').length];
  const n: T = !hard ? [`Of the twelve palaces, ${good || 'none'} stand out as strong and none is really weak.`, good ? `Trong 12 cung trên lá số của bạn có ${good} cung tốt, không có cung nào quá xấu.` : 'Trong 12 cung trên lá số của bạn, không có cung nào tốt hẳn, cũng không có cung nào quá xấu.']
    : [`Of the twelve palaces, ${good || 'none'} are strong and ${hard} are weak.`, good ? `Trong 12 cung trên lá số của bạn có ${good} cung tốt và ${hard} cung báo nhiều trắc trở.` : `Trong 12 cung trên lá số của bạn, không có cung nào tốt hẳn, lại có ${hard} cung báo nhiều trắc trở.`];
  const lean: T = good - hard >= 3 ? ['Overall this is a chart with plenty of support.', 'Nhìn chung, lá số cho thấy bạn được nâng đỡ khá nhiều.']
    : hard - good >= 3 ? ['Your chart suggests you’ll have to earn most things through your own efforts.', 'Nhìn chung, bạn phải tự lực là chính, muốn gì cũng phải bỏ công mới có.']
      : ['The two sides are nearly even, so your choices carry a lot of weight.', 'Nhìn chung, chuyện thuận lợi và chuyện khó khăn gần ngang nhau, thành ra được hay mất còn tùy nhiều vào cách bạn tính toán.'];
  const [b, w] = [o.topics[o.best].topic, o.topics[o.worst].topic];
  const lines: T[] = [[`${n[0]} ${lean[0]}`, `${n[1]} ${lean[1]}`],
    [`Your greatest strength lies in ${b[0]}. Take particular care with ${w[0]}.`, `Bạn gặp thuận lợi nhất về ${b[1]}, riêng chuyện ${w[1]} thì bạn phải cẩn thận hơn cả.`]];
  if (o.decade) lines.push(PHASE[o.decade][o.year].map((x) => x.replaceAll('{y}', String(o.of))) as unknown as T);
  return { lines, todo: PALACE_TODO[o.worst] };
}

/* ---------- Astrology ---------- */
const ELEMENT: Record<ElementName, { trait: T; todo: T }> = {
  fire: { trait: ['drive', 'sự hăng hái'], todo: ['Do one thing this week without waiting to feel ready, and move your body every day.', 'Tuần này, có việc gì còn ngần ngại vì chưa chuẩn bị xong, bạn thử bắt tay vào làm xem sao. Mỗi ngày bạn nhớ dành chút thì giờ vận động.'] },
  earth: { trait: ['practical sense', 'tính thực tế'], todo: ['Put numbers and dates on your plans. A simple budget would help more than another idea.', 'Định làm việc gì, bạn nên ghi rõ con số cụ thể và hạn chót. Lúc này, ngồi tính xem sẽ thu bao nhiêu, chi bao nhiêu còn có ích hơn nghĩ thêm việc mới.'] },
  air: { trait: ['clear thinking', 'đầu óc sáng suốt'], todo: ['Before you decide, talk it over with someone who isn’t involved.', 'Trước khi quyết, bạn thử bàn kỹ chuyện đó với một người ngoài cuộc.'] },
  water: { trait: ['feeling', 'sự nhạy cảm'], todo: ['Ask people how they are and wait for the real answer. Ask yourself too.', 'Khi hỏi thăm ai, bạn chịu khó chờ cho họ nói hết nỗi lòng. Đến lượt mình, bạn thử ngẫm xem trong lòng thật sự muốn nói gì.'] },
};
const ORDER: readonly ElementName[] = ['fire', 'earth', 'air', 'water'];
export function skyConclusion(o: { sun: number; moon: number | null; signs: readonly T[]; elements: readonly number[]; easy: number; tense: number }): Conclusion {
  const lines: T[] = [];
  const [a, b] = [o.signs[o.sun]!, o.moon === null ? null : o.signs[o.moon]!];
  if (b && o.moon !== null) {
    const gap = Math.abs((o.sun % 4) - (o.moon % 4));
    lines.push(o.sun === o.moon ? [`Your Sun and Moon are both in ${a[0]}. What you want matches what you need, so people get a clear sense of who you are.`, `Mặt Trời và Mặt Trăng của bạn cùng ở ${a[1]}. Điều bạn mong muốn thường cũng là điều bạn cần, nên người ngoài dễ nhận ra tính tình thật của bạn.`]
      : gap === 0 ? [`Your Sun in ${a[0]} and Moon in ${b[0]} speak the same language, so head and heart rarely quarrel.`, `Mặt Trời ở ${a[1]} và Mặt Trăng ở ${b[1]} khá đồng điệu, nên lý trí và tình cảm của bạn ít khi mâu thuẫn.`]
        : gap === 2 ? [`Your Sun in ${a[0]} and Moon in ${b[0]} differ but get along: one supplies what the other lacks.`, `Mặt Trời ở ${a[1]} và Mặt Trăng ở ${b[1]} khá hợp nhau, chỗ nào bên này còn thiếu đã có bên kia bù vào.`]
          : [`Your Sun in ${a[0]} and Moon in ${b[0]} want different things. Sometimes you get exactly what you wanted and still feel something’s missing.`, `Với Mặt Trời ở ${a[1]} và Mặt Trăng ở ${b[1]}, có lúc bạn nghĩ một đằng, lòng lại muốn một nẻo. Bởi vậy có khi đạt được điều mình nhắm tới rồi, bạn vẫn không vui như đã tưởng.`]);
  } else lines.push([`At the core you are ${a[0]}.`, `Tính cách bạn mang đậm nét của cung ${a[1]}.`]);
  const top = Math.max(...o.elements);
  const main = o.elements[o.sun % 4] === top ? ORDER[o.sun % 4]! : ORDER[o.elements.indexOf(top)]!;
  const least = ORDER[o.elements.indexOf(Math.min(...o.elements))]!;
  lines.push([`Your greatest strength is ${ELEMENT[main].trait[0]}. You’re shortest on ${ELEMENT[least].trait[0]}.`, `Điểm mạnh nhất của bạn là ${ELEMENT[main].trait[1]}, còn điều bạn thiếu nhất là ${ELEMENT[least].trait[1]}.`]);
  lines.push(o.easy + o.tense === 0 ? ['The sky is leaving you in peace for now. It’s a good time to stick to your usual routine.', 'Dạo này mọi chuyện khá yên ổn, bạn cứ sinh hoạt như thường ngày.']
    : o.tense > o.easy ? ['The stars are putting more pressure on you than usual. Take on a little less.', 'Dạo này bạn phải lo nghĩ nhiều, ít gặp thuận lợi nên tốt hơn hết là bớt nhận việc.']
      : o.easy > o.tense ? ['The odds are in your favour at the moment. Go ahead with what you’ve planned.', 'Thuận lợi đang nhiều hơn khó khăn, việc gì bạn đã chuẩn bị đâu vào đó rồi thì cứ làm.']
        : ['You’ve got as much working against you as for you right now. Pick one thing and do it well.', 'Dạo này bạn gặp nhiều dịp thuận lợi mà cũng có lắm chuyện phải lo, nên chọn một việc để làm cho tới nơi tới chốn.']);
  return { lines, todo: ELEMENT[least].todo };
}

/* ---------- I Ching ---------- */
const TREND: Record<Tone, Record<Tone, T>> = {
  good: { good: ['It looks good now and later. Go ahead.', 'Việc này bạn làm được, quẻ báo từ giờ về sau đều thuận lợi.'], mixed: ['It starts well, but keeping it going gets harder. Act early and settle the details while everyone still agrees.', 'Lúc đầu mọi việc khá suôn sẻ, càng về sau càng khó được như vậy. Bạn nên bắt tay vào làm ngay và bàn cho xong từng khoản lúc mọi người còn đồng lòng.'],
    hard: ['The start looks promising, but the ending gives cause for concern. Leave yourself a way out.', 'Việc này thoạt đầu có vẻ thuận lợi nhưng về sau e khó được như ý. Bạn chỉ nên làm phần nào mình nắm chắc, đừng dốc hết vào đó.'] },
  mixed: { good: ['Things are uncertain now but look brighter later. Give it time before you decide.', 'Bây giờ bạn còn đôi chỗ chưa yên tâm, về sau mọi chuyện sẽ khá dần. Bạn cứ làm tiếp một thời gian rồi hãy xét xem sao.'], mixed: ['The hexagram gives no clear yes or no. Much depends on how you handle it, so take small steps.', 'Quẻ này chưa rõ tốt xấu, việc thành hay không còn tùy cách bạn làm. Bạn nên làm thử từng phần nhỏ trước.'],
    hard: ['Things are uncertain now and look harder further on. Stop here or change your approach.', 'Lúc này chưa rõ sự thể ra sao, chỉ e càng về sau bạn càng gặp khó. Bạn nên dừng ở đây hoặc tìm cách khác để làm.'] },
  hard: { good: ['It’s hard going now, but the outlook improves. Stick with it a little longer.', 'Bạn ráng vượt qua quãng khó khăn trước mắt, về sau mọi chuyện sẽ khá hơn.'], mixed: ['It’s difficult now, and things only ease a little later. Expect less if you carry on.', 'Trước mắt bạn gặp khó khăn, về sau cũng chỉ đỡ được phần nào. Muốn làm tiếp, bạn nên tính cách giảm bớt rủi ro trước đã.'],
    hard: ['It looks difficult all the way through. Avoid this route for now.', 'Quẻ báo bây giờ đã khó, về sau cũng không dễ hơn, nên lúc này bạn chưa nên làm theo cách đó.'] },
};
const STILL: Record<Tone, T> = {
  good: ['The signs are favourable and steady. Go ahead at your own pace.', 'Quẻ này tốt, ít có biến động nên việc bạn hỏi cứ thong thả mà làm.'],
  mixed: ['Nothing much is changing. There’s no need to decide today.', 'Mọi chuyện lúc này vẫn như cũ, bạn chưa cần phải quyết ngay hôm nay.'],
  hard: ['This is a tight spot, and waiting alone is unlikely to help. Try changing your approach before pushing harder.', 'Để vậy e khó khá hơn, bạn thử đổi cách làm của mình trước xem sao, đừng cố thúc ép.'],
};
interface Hex { name: T; omen: Tone; advice: T }
export function hexConclusion(primary: Hex, changed: Hex | null, moving: number): Conclusion {
  // From four moving lines on, the changed hexagram carries the answer.
  const lead = changed && moving > 3 ? changed : primary;
  return { lines: [changed ? TREND[primary.omen][changed.omen] : STILL[primary.omen],
    changed ? [`The reading moves from ${primary.name[0]} to ${changed.name[0]}. Of the two, ${lead.name[0]} carries more weight.`, `Quẻ ${primary.name[1]} biến thành quẻ ${changed.name[1]}. Khi xem việc bạn hỏi, phải xét quẻ ${lead.name[1]} kỹ hơn vì quẻ này có ảnh hưởng lớn hơn.`]
      : [`Everything rests on ${primary.name[0]}.`, `Việc bạn hỏi chỉ cần xem quẻ ${primary.name[1]} là đủ.`]], todo: lead.advice };
}

/* ---------- Fortune sticks ---------- */
export const STICK_END: Record<'serious' | 'funny', Record<Tone, T>> = {
  serious: { good: ['What you’ve asked about looks promising. Keep going, and don’t get complacent if things go well.', 'Việc bạn hỏi có nhiều khả năng sẽ thành, bạn cứ làm tiếp. Đến lúc mọi chuyện đã xuôi chèo mát mái, bạn nhớ đừng chủ quan.'],
    mixed: ['What you’ve asked about could work, though it may take time. Start with the part that’s holding things up.', 'Việc bạn hỏi vẫn có thể thành, có điều phải mất thời gian. Bạn cần sửa được chỗ còn yếu thì công việc mới tiến tới được.'],
    hard: ['Not now. Hold on to what you have, wait a while, then ask again when something has changed.', 'Lúc này bạn chưa nên làm việc đó. Trước mắt, bạn lo giữ những gì đang có, đợi một thời gian xem tình hình có gì thay đổi rồi hãy hỏi lại.'] },
  funny: { good: ['Master Goat gives a brisk nod. A good stick, my child. Do what it says, skip what it warns about, and he takes his thanks in grass.', 'Thầy Dê gật đầu cái rụp: xăm này ngon đó con. Cứ theo lời xăm mà làm, chỗ nào xăm dặn tránh thì tránh. Xong việc nhớ mang cho thầy bó cỏ.'],
    mixed: ['Master Goat chews this over at length. Possibly. Much depends on whether you intend to get out of bed.', 'Thầy Dê nhai cỏ hồi lâu rồi phán: cũng được, mà cũng không. Chủ yếu là coi con có chịu ra khỏi giường không.'],
    hard: ['Master Goat shakes his beard. Not today, my child. Have a bite to eat and come back when you’re less stubborn than he is.', 'Thầy Dê lắc râu. Bữa nay thôi nghen con. Đi ăn miếng gì đi, chừng nào hết lì như dê thì quay lại.'] },
};

/* ---------- Tarot ---------- */
const SUIT_TODO: Record<Suit, T> = {
  wands: ['Do one small part of it today, while you still feel like it.', 'Hôm nay bạn làm luôn một phần nhỏ, tranh thủ lúc còn hứng.'], cups: ['Tell the person involved how you feel, in one honest sentence.', 'Bạn chỉ cần nói một câu cho người trong cuộc biết trong lòng mình đang cảm thấy thế nào.'],
  swords: ['Make two lists, one of things you know and one of things you fear. Base your decision on the first.', 'Bạn chia tờ giấy làm đôi, một bên ghi những gì mình biết chắc, một bên ghi những chuyện mình lo sẽ xảy ra. Lúc quyết, bạn chỉ dựa vào những gì đã biết chắc.'], pentacles: ['Count the money and the time it takes before you say yes.', 'Trước khi gật đầu, bạn tính xem việc này tốn bao nhiêu tiền và bao nhiêu thời gian.'],
  major: ['You’re at a turning point. Sleep on it, then take the first step yourself.', 'Việc này có thể làm cuộc đời bạn thay đổi nhiều, đừng vội vàng quá. Bạn cứ ngủ một giấc, sáng mai tự tay làm việc đầu tiên.'],
};
interface Laid { suit: Suit; name: T; hard: boolean }
export function tarotConclusion(cards: readonly Laid[], spread: 'one' | 'three' | 'love' | 'decision' | 'cross'): Conclusion {
  const hard = cards.filter((c) => c.hard).length;
  const share = hard / cards.length;
  const lines: T[] = [cards.length === 1 ? (hard ? ['This card says slow down: something here needs fixing first.', 'Theo lá bài này, bạn khoan làm tiếp vì còn có chỗ cần sửa trước đã.'] : ['This card is on your side: carry on.', 'Bạn rút được lá bài tốt, việc đang làm cứ tiếp tục.'])
    : share === 0 ? ['Every card is on your side. If you were waiting for a sign, this is it.', 'Bạn rút được toàn lá tốt. Nếu còn đợi xem có điềm lành nào để yên tâm làm tiếp thì đây rồi.']
      : share < .5 ? ['The cards lean your way, with a warning or two worth hearing.', 'Phần lớn các lá bạn rút được đều tốt, chỉ có một hai lá báo chuyện cần lưu ý.']
        : share === .5 ? ['The cards are split down the middle, so the choice is really yours.', 'Bạn rút được bao nhiêu lá tốt thì cũng có bấy nhiêu lá báo khó, thành thử làm hay không vẫn tùy bạn quyết.']
          : share < 1 ? ['The cards lean toward caution. It can still work, but not the way you are doing it now.', 'Phần lớn các lá bài đều nhắc bạn phải cẩn thận hơn. Việc này vẫn có thể thành nếu bạn chịu đổi cách làm.']
            : ['Every card is a warning. Stop here and look again before you go on.', 'Lá nào bạn rút được cũng báo có chuyện đáng ngại, bạn nên tạm dừng để xem xét cho kỹ rồi hãy làm tiếp.']];
  if (spread === 'decision') {
    const [yes, no] = [cards[1]!, cards[2]!];
    lines.push(yes.hard === no.hard ? (yes.hard ? ['Either choice comes at a price. Pick the one you can live with.', 'Làm hay không làm, đằng nào bạn cũng chịu thiệt đôi chút. Bạn thử tính xem mình chấp nhận được phần thiệt nào rồi hãy chọn.'] : ['Both ways are open. Choose the one you would regret less.', 'Cả hai đường bạn đều đi được, cứ nghĩ xem sau này chọn đường nào mình sẽ ít tiếc hơn.'])
      : yes.hard ? [`Holding off looks like the easier option (${no.name[0]} versus ${yes.name[0]}).`, `Xét cả hai đường, bạn không làm thì đỡ vất vả hơn (${no.name[1]} so với ${yes.name[1]}).`] : [`Going ahead looks like the better option (${yes.name[0]} versus ${no.name[0]}).`, `Xét cả hai đường, bạn làm việc này thì tốt hơn (${yes.name[1]} so với ${no.name[1]}).`]);
  } else if (spread !== 'one') {
    const [first, last] = [cards[0]!, cards.at(-1)!];
    lines.push(last.hard ? [`The last card is ${last.name[0]}. Things look difficult ahead if you carry on as you are.`, `Lá cuối là ${last.name[1]}. Nếu cứ làm như hiện giờ thì kết quả sẽ không tốt.`]
      : first.hard ? [`The spread opens with ${first.name[0]} and closes with ${last.name[0]}. The hardest part comes first, then things ease up.`, `Lá đầu là ${first.name[1]}, lá cuối là ${last.name[1]}. Bạn sẽ vất vả nhất lúc đầu, về sau công việc nhẹ dần.`]
        : [`The last card is ${last.name[0]}, a sign you’re heading in the right direction.`, `Lá cuối là ${last.name[1]}, vậy là bạn đang đi đúng hướng.`]);
  }
  const count = new Map<Suit, number>();
  for (const c of cards) count.set(c.suit, (count.get(c.suit) ?? 0) + 1);
  return { lines, todo: SUIT_TODO[[...count].sort((a, b) => b[1] - a[1])[0]![0]] };
}
