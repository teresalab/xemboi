import type { T } from '../i18n';
import { type Card, DECK, type Suit } from '../data/tarot';
import { type Rng, cryptoRng, shuffle } from './random';

export type SpreadId = 'one' | 'three' | 'love' | 'decision' | 'cross';
/** Each slot: its name, and the question the card answers there. */
export interface Slot { name: T; asks: T }
const slot = (en: string, vi: string, askEn: string, askVi: string): Slot => ({ name: [en, vi], asks: [askEn, askVi] });
export const SPREADS: Record<SpreadId, { name: T; slots: readonly Slot[] }> = {
  one: { name: ['One card', 'Một lá'], slots: [slot('Message', 'Thông điệp', 'What should I look at now?', 'Lúc này mình nên để ý điều gì?')] },
  three: { name: ['Past, present, near future', 'Quá khứ, hiện tại, sắp tới'], slots: [
    slot('Past', 'Quá khứ', 'What led here?', 'Chuyện gì đã dẫn tới đây?'), slot('Present', 'Hiện tại', 'What is really happening?', 'Thật ra đang có chuyện gì?'),
    slot('Near future', 'Sắp tới', 'Where does this lead if nothing changes?', 'Cứ đà này thì đi về đâu?')] },
  love: { name: ['Relationship', 'Tình cảm'], slots: [
    slot('You', 'Bạn', 'What do you bring into this?', 'Bạn góp gì vào mối quan hệ này?'), slot('The other person', 'Người kia', 'What may they be bringing?', 'Người kia có thể góp gì vào mối quan hệ này?'),
    slot('What helps', 'Điểm tựa', 'What can you both lean on?', 'Hai người có thể dựa vào đâu?'), slot('What hurts', 'Trở ngại', 'What gets in the way?', 'Điều gì đang cản trở hai người?'),
    slot('Direction', 'Hướng đi', 'Where is it heading for now?', 'Mối quan hệ này đang đi về đâu?')] },
  decision: { name: ['Decision', 'Quyết định'], slots: [
    slot('The real question', 'Vấn đề cốt lõi', 'What is this decision really about?', 'Thật ra bạn đang phải quyết chuyện gì?'), slot('If you do it', 'Nếu làm', 'What comes with yes?', 'Nếu đồng ý thì chuyện gì sẽ xảy ra?'),
    slot('If you do not', 'Nếu không làm', 'What comes with no?', 'Nếu từ chối thì chuyện gì sẽ xảy ra?'), slot('What you overlook', 'Điều bạn bỏ sót', 'What have you left out of the sum?', 'Bạn quên tính tới cái gì?')] },
  cross: { name: ['Celtic Cross, 10 cards', 'Celtic Cross, 10 lá'], slots: [
    slot('The heart of it', 'Trọng tâm', 'What is this about?', 'Chuyện chính ở đây là gì?'), slot('What crosses it', 'Trở ngại', 'What works against it, or pulls at it?', 'Điều gì đang cản trở hoặc khiến chuyện này đi chệch hướng?'),
    slot('The root', 'Gốc rễ', 'What lies underneath?', 'Gốc rễ chuyện này là gì?'), slot('Behind you', 'Phía sau', 'What is leaving?', 'Điều gì đang lùi xa?'),
    slot('Above you', 'Phía trên', 'What do you aim for?', 'Bạn đang nhắm tới điều gì?'), slot('Before you', 'Phía trước', 'What comes next?', 'Sắp tới là gì?'),
    slot('Yourself', 'Chính bạn', 'How do you stand in this?', 'Bạn giữ lập trường nào trong chuyện này?'), slot('Around you', 'Xung quanh', 'What do other people bring?', 'Người xung quanh góp phần gì?'),
    slot('Hopes and fears', 'Mong và sợ', 'What do you want and dread at once?', 'Điều gì khiến bạn vừa mong vừa sợ?'), slot('Where it leads', 'Đi về đâu', 'What is the likely result on this path?', 'Cứ đi theo hướng này thì kết quả sẽ ra sao?')] },
};
export interface Drawn { card: Card; reversed: boolean }

/** The whole deck face down in random order; every card has an even chance of being reversed. */
export const shuffled = (rng: Rng = cryptoRng): Drawn[] => shuffle(DECK, rng).map((card) => ({ card, reversed: rng(2) === 1 }));
/** Draw without replacement. */
export const draw = (spread: SpreadId, rng: Rng = cryptoRng): Drawn[] => shuffled(rng).slice(0, SPREADS[spread].slots.length);

const HARD_UPRIGHT = new Set(['The Devil', 'The Tower', 'The Moon', 'Five of Wands', 'Ten of Wands', 'Five of Cups', 'Four of Cups', 'Three of Swords', 'Five of Swords',
  'Seven of Swords', 'Eight of Swords', 'Nine of Swords', 'Ten of Swords', 'Two of Swords', 'Five of Pentacles', 'Seven of Cups']);
/** Hard cards ease when reversed; the others weaken. */
export const isHard = ({ card, reversed }: Drawn) => HARD_UPRIGHT.has(card.name[0]) !== reversed;

/** The same card for everyone on a given calendar day: a small hash, not a prediction. */
export function cardOfDay(y: number, m: number, d: number): Card {
  let x = (y * 372 + m * 31 + d) >>> 0;
  x = Math.imul(x ^ (x >>> 15), 0x2c1b3c6d); x = Math.imul(x ^ (x >>> 12), 0x297a2d39); x ^= x >>> 15;
  return DECK[(x >>> 0) % DECK.length]!;
}

/** Quintessence: add the card numbers (court cards count 0) and reduce to one of the 22 major cards. */
export function quintessence(cards: readonly Drawn[]): Card {
  let n = cards.reduce((sum, { card }) => sum + (card.suit !== 'major' && card.rank > 10 ? 0 : card.rank), 0);
  while (n > 21) n = [...String(n)].reduce((sum, c) => sum + Number(c), 0);
  return DECK[n]!;
}

// Two major cards that change each other's meaning when they appear together.
const PAIRS: readonly (readonly [string, string, T])[] = [
  ['The Tower', 'The Star', ['The Tower with The Star: the fall and the healing belong to the same story. Do not judge it halfway.', 'Tòa Tháp gặp Ngôi Sao, đổ vỡ và hồi phục là hai phần của cùng một câu chuyện. Đừng vội kết luận giữa chừng.']],
  ['The Lovers', 'The Devil', ['The Lovers with The Devil: strong attraction. Ask what is love here and what is need.', 'Tình Nhân gặp Ác Quỷ, hai người hút nhau rất mạnh. Thử hỏi đâu là yêu, đâu là cần nhau.']],
  ['The Moon', 'The Sun', ['The Moon with The Sun: what frightens you now looks ordinary in daylight.', 'Mặt Trăng gặp Mặt Trời, điều đang làm bạn sợ hóa ra cũng bình thường khi nhìn dưới ánh ban ngày.']],
  ['Death', 'The Fool', ['Death with The Fool: one door closes and another is open the same day. Travel light.', 'Cái Chết gặp Chàng Khờ, cửa này đóng thì cửa kia mở ngay trong ngày. Đi cho nhẹ hành trang.']],
  ['The Emperor', 'The Empress', ['The Emperor with The Empress: rules and care side by side. The question is who does which, and whether both agreed.', 'Hoàng Đế gặp Hoàng Hậu, giữ nề nếp đi đôi với chăm lo cho nhau. Ai lo phần nào, hai bên đã đồng ý chưa?']],
  ['The Hermit', 'The Lovers', ['The Hermit with The Lovers: wanting closeness and wanting to be left alone, at the same time.', 'Ẩn Sĩ gặp Tình Nhân: vừa muốn gần, vừa muốn được yên một mình.']],
  ['Justice', 'Judgement', ['Justice with Judgement: an old account is being settled. Bring facts, and some mercy.', 'Công Lý gặp Phán Xét, đã tới lúc giải quyết món nợ cũ. Cứ dựa vào sự thật mà xét, cũng nhớ rộng lòng một chút.']],
  ['The Magician', 'The High Priestess', ['The Magician with The High Priestess: one acts, one knows. Do not act before listening.', 'Pháp Sư gặp Nữ Tư Tế: một bên làm, một bên biết. Nghe xong hãy làm.']],
  ['The Chariot', 'The Hanged Man', ['The Chariot with The Hanged Man: one foot on the pedal, one on the brake.', 'Cỗ Xe gặp Người Treo Ngược: một chân đạp ga, một chân đạp thắng.']],
  ['Wheel of Fortune', 'The World', ['Wheel of Fortune with The World: a full circle. The lesson of last time applies.', 'Bánh Xe Số Phận gặp Thế Giới: trọn một vòng. Bài học lần trước vẫn dùng được.']],
  ['Strength', 'The Devil', ['Strength with The Devil: the habit loses to patience, not to anger at yourself.', 'Sức Mạnh gặp Ác Quỷ, muốn bỏ thói quen thì phải kiên nhẫn. Tự mắng mình chẳng giúp được gì.']],
  ['The Tower', 'Death', ['The Tower with Death: a hard mix, a sudden end and a necessary one. Lean on people this time.', 'Tòa Tháp gặp Cái Chết là một cặp nặng. Chuyện kết thúc đột ngột nhưng cần thiết. Lần này nhớ dựa vào người khác.']],
];
const NAMES: Record<Exclude<Suit, 'major'>, T> = { wands: ['Wands', 'Gậy'], cups: ['Cups', 'Cốc'], swords: ['Swords', 'Kiếm'], pentacles: ['Pentacles', 'Tiền'] };
const MISSING: Record<Exclude<Suit, 'major'>, T> = {
  wands: ['who will actually do something', 'ai sẽ thật sự bắt tay làm'], cups: ['what anybody feels', 'cảm xúc của những người trong cuộc'],
  swords: ['clear thinking and plain words', 'suy nghĩ cho rõ và nói cho thẳng'], pentacles: ['money, time and the practical side', 'tiền bạc, thời gian và những việc thực tế'],
};

/** An honest overview: built only from what is on the table. */
export function overview(cards: readonly Drawn[]): T[] {
  const out: T[] = [];
  const hard = cards.filter(isHard).length;
  out.push([`${cards.length - hard} supportive, ${hard} challenging.`, `${cards.length - hard} lá báo chuyện tốt, ${hard} lá báo chuyện khó.`]);
  if (cards.length < 3) return out;
  const majors = cards.filter((c) => c.card.suit === 'major').length;
  if (majors * 2 > cards.length) out.push(['Mostly major cards: larger forces are at play than daily habits.', 'Đa số là lá Ẩn chính nên chuyện này còn chịu ảnh hưởng của những điều lớn hơn cả nếp sống hằng ngày.']);
  if (!majors) out.push(['No major card: this is everyday life, and your own small choices weigh the most.', 'Không có lá Ẩn chính nào. Đây là chuyện thường ngày, những lựa chọn nhỏ của bạn có ảnh hưởng lớn nhất.']);
  const count = (s: Suit) => cards.filter((c) => c.card.suit === s).length;
  const themes = { wands: ['Wands dominate: this is about drive and work.', 'Gậy chiếm đa số, trọng tâm là động lực và công việc.'], cups: ['Cups dominate: feelings steer this.', 'Nhiều Cốc: cảm xúc đang cầm lái.'],
    swords: ['Swords dominate: overthinking or conflict is the core.', 'Kiếm chiếm đa số, gốc rễ là nghĩ quá nhiều hoặc có xung đột.'], pentacles: ['Pentacles dominate: practical and money matters come first.', 'Bộ Tiền chiếm đa số, chủ yếu là chuyện tiền bạc và những việc thiết thực.'] } as const;
  const suits = ['wands', 'cups', 'swords', 'pentacles'] as const;
  for (const s of suits) if (count(s) * 2 > cards.length) out.push(themes[s]);
  const reversed = cards.filter((c) => c.reversed).length;
  if (reversed * 3 >= cards.length * 2) out.push(hard * 2 < cards.length
    ? [`${reversed} of ${cards.length} cards are reversed: the good news is real, but it comes late or needs a knot untied first.`, `Trong ${cards.length} lá có ${reversed} lá ngược. Chuyện tốt vẫn tới, có điều tới chậm hoặc phải gỡ xong chỗ vướng đã.`]
    : [`${reversed} of ${cards.length} cards are reversed: much of this is blocked, delayed or kept inside.`, `Trong ${cards.length} lá có ${reversed} lá ngược. Nhiều chuyện đang bế tắc, bị trì hoãn hoặc chưa được nói ra.`]);
  const missing = suits.filter((s) => !count(s));
  if (cards.length >= 5) for (const s of missing.slice(0, 2)) out.push([`No ${NAMES[s][0]}: nobody has mentioned ${MISSING[s][0]}.`, `Không có lá ${NAMES[s][1]} nào: chưa ai nhắc tới chuyện ${MISSING[s][1]}.`]);
  const ranks = new Map<number, number>();
  for (const { card } of cards) if (card.suit !== 'major') ranks.set(card.rank, (ranks.get(card.rank) ?? 0) + 1);
  const courts = cards.filter((c) => c.card.suit !== 'major' && c.card.rank > 10).length;
  if (courts >= 3) out.push([`${courts} court cards: many people have a say in this. Which voice is yours?`, `Có ${courts} lá nhân vật, nghĩa là nhiều người có tiếng nói trong chuyện này. Còn ý bạn thì sao?`]);
  for (const [r, n] of ranks) if (n >= 2 && r <= 10) out.push([`${n} cards with the number ${r}: that stage repeats, so read its number twice.`, `Có ${n} lá cùng số ${r}. Giai đoạn này lặp lại, nên bạn đọc kỹ lại ý nghĩa con số ấy.`]);
  const has = (n: string) => cards.some((c) => c.card.name[0] === n);
  for (const [a, b, text] of PAIRS) if (has(a) && has(b)) out.push(text);
  return out;
}
