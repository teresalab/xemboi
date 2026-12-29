/** Compatibility for love, marriage and business. Each factor is scored in the open, from -2 to 2. */
import type { T } from '../i18n';
import { ANIMALS, BRANCHES, ELEMENT_NAMES, STEMS, mod, napAm, relate, stemElement, yearPillar } from './canchi';
import { SIGNS, sunSignOfDay } from './astro';
import { lifePath, reduce } from './numerology';
import { solarToLunar } from './lunar';

export type Purpose = 'love' | 'marriage' | 'business';
export interface CompatPerson { y: number; m: number; d: number; zone: string; gender: 'male' | 'female' }
export interface CompatFactor { key: FactorKey; title: T; score: number; weight: number; detail: T }
export type FactorKey = 'branch' | 'stem' | 'napam' | 'kua' | 'sun' | 'life';
export interface CompatResult { purpose: Purpose; percent: number; factors: CompatFactor[]; summary: T; advice: T[] }

const WEIGHTS: Record<Purpose, Record<FactorKey, number>> = {
  love: { branch: 2, stem: 1, napam: 1, kua: 0, sun: 3, life: 3 },
  marriage: { branch: 3, stem: 2, napam: 2, kua: 3, sun: 1, life: 1 },
  business: { branch: 3, stem: 2, napam: 3, kua: 0, sun: 1, life: 2 },
};

/* ---------- Animal branches ---------- */
export type BranchRelation = 'tamHop' | 'lucHop' | 'xung' | 'hai' | 'hinh' | 'tuHanhXung' | 'same' | 'neutral';
const HAI = [7, 6, 5, 4, 3, 2, 1, 0, 11, 10, 9, 8];
const HINH: Record<number, number[]> = { 0: [3], 3: [0], 2: [5, 8], 5: [2, 8], 8: [2, 5], 1: [10, 7], 10: [1, 7], 7: [1, 10], 4: [4], 6: [6], 9: [9], 11: [11] };
export function branchRelations(a: number, b: number): BranchRelation[] {
  const gap = mod(a - b, 12);
  const out: BranchRelation[] = [];
  if (gap === 4 || gap === 8) out.push('tamHop');
  if (mod(a + b, 12) === 1) out.push('lucHop');
  if (gap === 6) out.push('xung');
  if (HAI[a] === b) out.push('hai');
  if (HINH[a]!.includes(b)) out.push('hinh');
  if (gap === 3 || gap === 9) out.push('tuHanhXung');
  if (a === b) out.push('same');
  return out.length ? out : ['neutral'];
}
const BRANCH_INFO: Record<BranchRelation, { score: number; text: T }> = {
  tamHop: { score: 2, text: ['With a three-harmony trine (tam hợp), you tend to think alike and work well together. Sometimes neither of you thinks to object.', 'Hai tuổi thuộc Tam hợp nên thường cùng nghĩ tới một chuyện, bắt tay vào làm cũng ăn ý. Cái dở là có lúc người này nói gì người kia cũng gật, tới chừng cần có người lên tiếng bàn ra thì chẳng ai nghĩ tới.'] },
  lucHop: { score: 2, text: ['As a six-harmony pair (lục hợp), you know when to lend a hand. It’s easy to get used to having one.', 'Hai tuổi thuộc Lục hợp nên người này cần giúp một tay, người kia thường biết ngay, ít khi phải đợi nhờ. Có điều, được giúp riết cũng dễ sinh ỷ lại.'] },
  xung: { score: -2, text: ['A direct clash (lục xung) means you often react in opposite ways to the same thing and end up arguing.', 'Hai tuổi phạm Lục xung nên gặp cùng một chuyện, hai người thường có cách xử trí trái hẳn nhau, thành ra hay cãi nhau ra mặt.'] },
  hai: { score: -1, text: ['With the six harms (lục hại), little things you both leave unsaid can build into lasting resentment.', 'Hai tuổi phạm Lục hại nên đôi khi chỉ một chuyện nhỏ cũng đủ làm người này chạnh lòng vì tưởng người kia coi nhẹ mình. Cả hai có gì bực lại ngại nói ra, lâu ngày dễ sinh oán giận.'] },
  hinh: { score: -1, text: ['With punishment (hình), you can hit each other’s sore spots quite by accident.', 'Hai tuổi gặp thế Tương hình nên có khi người này vô tình nói một câu lại trúng ngay chuyện người kia đang buồn lòng.'] },
  tuHanhXung: { score: -1, text: ['Your signs belong to the same clash group (tứ hành xung) without clashing directly. It takes a little effort to get in step.', 'Hai tuổi cùng nhóm tứ hành xung nhưng không xung trực tiếp với nhau. Đôi lúc hai người không ăn ý, chịu khó nhường nhau một chút là ổn.'] },
  same: { score: 0, text: ['Sharing an animal sign makes it easy to understand each other. Unfortunately, you tend to miss the same things.', 'Hai người cùng con giáp nên dễ hiểu nhau, có điều chuyện gì người này sơ ý bỏ qua thì người kia thường cũng không để ý tới.'] },
  neutral: { score: 0, text: ['These two signs neither attract nor clash.', 'Hai tuổi không có điểm hợp hay xung nào đặc biệt.'] },
};

/* ---------- Cung phi (Bát trạch) ---------- */
export const KUA_NAMES: Record<number, T> = {
  1: ['Kan / Water', 'Khảm'], 2: ['Kun / Earth', 'Khôn'], 3: ['Zhen / Thunder', 'Chấn'], 4: ['Xun / Wind', 'Tốn'],
  6: ['Qian / Heaven', 'Càn'], 7: ['Dui / Lake', 'Đoài'], 8: ['Gen / Mountain', 'Cấn'], 9: ['Li / Fire', 'Ly'],
};
export function kua(lunarYear: number, gender: 'male' | 'female'): number {
  const r = reduce(lunarYear, false);
  const k = gender === 'male' ? 11 - r : 4 + r;
  const n = k > 9 ? k - 9 : k;
  return n === 5 ? (gender === 'male' ? 2 : 8) : n;
}
/** Trigram lines, bit 0 = bottom, 1 = yang. */
const KUA_BITS: Record<number, number> = { 1: 0b010, 2: 0b000, 3: 0b001, 4: 0b110, 6: 0b111, 7: 0b011, 8: 0b100, 9: 0b101 };
/** Index = lines that differ between the two trigrams. */
const EIGHT_MANSIONS: readonly { name: string; score: number; text: T }[] = [
  { name: 'Phục vị', score: 1, text: ['steady and calm, a little short on spark', 'yên ổn, đều đều, hơi thiếu lửa'] },
  { name: 'Họa hại', score: -1, text: ['petty quarrels and small losses', 'hay cãi vặt, dễ hao hụt đôi chút'] },
  { name: 'Tuyệt mệnh', score: -2, text: ['the hardest pairing in this system: deep differences that do not fade by themselves', 'cặp khó hòa hợp nhất trong Bát trạch, có chuyện bất hòa sâu sắc thì để lâu cũng khó tự êm'] },
  { name: 'Thiên y', score: 2, text: ['mutual care in difficult times', 'biết chăm nhau, đỡ nhau lúc khó'] },
  { name: 'Sinh khí', score: 2, text: ['energy to grow together', 'tiếp sức cho nhau, cùng tiến bộ'] },
  { name: 'Lục sát', score: -1, text: ['blurred boundaries, jealousy and gossip', 'dễ ghen tuông và mang tiếng vì không nói rõ với nhau chuyện qua lại với người khác'] },
  { name: 'Ngũ quỷ', score: -2, text: ['quick tempers and mistrust', 'dễ nóng nảy, nghi ngờ nhau'] },
  { name: 'Diên niên', score: 2, text: ['lasting and loyal', 'bền lâu, thủy chung'] },
];
export const eightMansions = (a: number, b: number) => EIGHT_MANSIONS[KUA_BITS[a]! ^ KUA_BITS[b]!]!;

/* ---------- Sun signs and life paths ---------- */
const SIGN_GAP: readonly { score: number; text: T }[] = [
  { score: 1, text: ['same sign, instant understanding and twice the bad habits', 'cùng cung: gặp là hiểu, tật xấu cũng nhân đôi'] },
  { score: 0, text: ['neighbouring signs: different priorities, much to learn', 'hai cung kề nhau, mỗi người coi trọng một chuyện nên còn học được ở nhau nhiều điều'] },
  { score: 1, text: ['sextile, a friendly match that makes teamwork easy', 'lục hợp (60°): thân thiện, dễ phối hợp'] },
  { score: -2, text: ['square, strong attraction and two stubborn streaks', 'vuông góc (90°), rất hút nhau nhưng hễ bất đồng là chẳng ai chịu nhường'] },
  { score: 2, text: ['trine: same element, natural ease, and sometimes complacency', 'tam hợp (120°): cùng nguyên tố, thoải mái, đôi khi chủ quan'] },
  { score: -1, text: ['quincunx, a constant need for small adjustments', 'lệch 150°, hai người thường phải sửa đổi đôi chút cho hợp ý nhau'] },
  { score: 0, text: ['opposite signs: attraction and tug-of-war in equal parts', 'đối cung, vừa hút nhau vừa giằng co'] },
];
/** Groups used in numerology: mind 1-5-7, business 2-4-8, creative 3-6-9. */
const LIFE_GROUP: Record<number, number> = { 1: 0, 5: 0, 7: 0, 2: 1, 4: 1, 8: 1, 3: 2, 6: 2, 9: 2 };
const LIFE_CLASH = new Set(['4-5', '1-8', '7-8', '3-4', '5-6', '2-5', '3-7']);

export function lifeScore(a: number, b: number): { score: number; text: T } {
  const [x, y] = [reduce(a, false), reduce(b, false)].sort((p, q) => p - q) as [number, number];
  if (x === y) return { score: 1, text: ['same number: shared values, shared weaknesses', 'cùng số, coi trọng những điều giống nhau và có chung điểm yếu'] };
  if (LIFE_GROUP[x] === LIFE_GROUP[y]) return { score: 2, text: ['same group of numbers, similar ways of thinking', 'cùng nhóm số: cách nghĩ gần nhau'] };
  if (LIFE_CLASH.has(`${x}-${y}`)) return { score: -2, text: ['a tricky pair, with one needing exactly what the other avoids', 'cặp số dễ xung khắc, người này muốn làm gì thì người kia hay phản đối chuyện đó'] };
  return { score: 0, text: ['different but not opposed', 'khác nhau nhưng không đối nghịch'] };
}

const clamp = (n: number) => Math.max(-2, Math.min(2, n));
/** Five classic stem pairs (Giáp-Kỷ, Ất-Canh...) and the clashes four or six steps apart. */
export function stemScore(a: number, b: number): { score: number; text: T } {
  const names = `${STEMS[a]} – ${STEMS[b]}`;
  const gap = Math.abs(a - b);
  if (gap === 5) return { score: 2, text: [`${names}: harmonious stems, a natural liking for each other`, `${names}: thiên can hợp, mới gặp đã dễ có cảm tình với nhau`] };
  const r = relate(stemElement(a), stemElement(b));
  if (gap === 6 || gap === 4) return { score: -2, text: [`${names}: clashing stems, both want the last word`, `${names}: thiên can xung khắc, ai cũng muốn thắng`] };
  if (r === 'feeds' || r === 'fedBy') return { score: 1, text: [`${names}: one element feeds the other`, `${names}: hai can tương sinh`] };
  if (r === 'same') return { score: 0, text: [`${names}: same element, equal footing`, `${names}: cùng hành, ngang vai`] };
  return { score: -1, text: [`${names}: a slight clash between the elements`, `${names}: hai can tương khắc nhẹ`] };
}

export function compatibility(a: CompatPerson, b: CompatPerson, purpose: Purpose): CompatResult {
  const [la, lb] = [a, b].map((p) => solarToLunar(p.y, p.m, p.d)) as [ReturnType<typeof solarToLunar>, ReturnType<typeof solarToLunar>];
  const [pa, pb] = [yearPillar(la.year), yearPillar(lb.year)];
  const w = WEIGHTS[purpose];
  const factors: CompatFactor[] = [];
  const add = (key: FactorKey, title: T, score: number, detail: T) => { if (w[key]) factors.push({ key, title, score, weight: w[key], detail }); };

  const rel = branchRelations(pa.branch, pb.branch);
  add('branch', ['Animal signs', 'Địa chi (con giáp)'], clamp(rel.reduce((s, r) => s + BRANCH_INFO[r].score, 0)), [0, 1].map((k) =>
    `${k ? `${BRANCHES[pa.branch]} – ${BRANCHES[pb.branch]}` : `${ANIMALS[pa.branch]![0]} – ${ANIMALS[pb.branch]![0]}`}. ${rel.map((r) => BRANCH_INFO[r].text[k]).join(' ')}`) as unknown as T);

  const st = stemScore(pa.stem, pb.stem);
  add('stem', ['Year stems', 'Thiên can'], st.score, st.text);

  const [na, nb] = [napAm(pa), napAm(pb)];
  const nr = relate(na.element, nb.element);
  const napScore = { same: 1, feeds: 2, fedBy: 2, controls: -2, controlledBy: -2 }[nr];
  const napText: Record<typeof nr, T> = {
    same: ['same element: stable, few surprises', 'tỷ hòa: ổn định, ít bất ngờ'],
    feeds: ['the first supports the second, with the first doing more of the giving', 'mệnh người 1 sinh mệnh người 2, hai bên nâng đỡ nhau nhưng người 1 cho nhiều hơn'],
    fedBy: ['the second supports the first, with the second doing more of the giving', 'mệnh người 2 sinh mệnh người 1, hai bên nâng đỡ nhau nhưng người 2 cho nhiều hơn'],
    controls: ['the first tends to dominate the second, which can lead to power struggles', 'mệnh người 1 khắc mệnh người 2, hai người dễ ép nhau làm theo ý mình và giành quyền quyết định'],
    controlledBy: ['the second tends to dominate the first, which can lead to power struggles', 'mệnh người 2 khắc mệnh người 1, hai người dễ ép nhau làm theo ý mình và giành quyền quyết định'],
  };
  add('napam', ['Destiny elements (nạp âm)', 'Mệnh ngũ hành (nạp âm)'], napScore, [
    `${na.name[0]} (${ELEMENT_NAMES[na.element][0]}) – ${nb.name[0]} (${ELEMENT_NAMES[nb.element][0]}): ${napText[nr][0]}`,
    `${na.name[1]} – ${nb.name[1]}: ${napText[nr][1]}`]);

  const [ka, kb] = [kua(la.year, a.gender), kua(lb.year, b.gender)];
  const em = eightMansions(ka, kb);
  add('kua', ['Eight Mansions (cung phi)', 'Cung phi Bát trạch'], em.score, [
    `${KUA_NAMES[ka]![0]} – ${KUA_NAMES[kb]![0]} gives ${em.name}: ${em.text[0]}`, `${KUA_NAMES[ka]![1]} – ${KUA_NAMES[kb]![1]} ra ${em.name}: ${em.text[1]}`]);

  const [sa, sb] = [sunSignOfDay(a.y, a.m, a.d, a.zone).sign, sunSignOfDay(b.y, b.m, b.d, b.zone).sign];
  const gap = Math.min(mod(sa - sb, 12), mod(sb - sa, 12));
  const sg = SIGN_GAP[gap]!;
  add('sun', ['Sun signs', 'Cung hoàng đạo'], sg.score, [`${SIGNS[sa]![0]} – ${SIGNS[sb]![0]}, ${sg.text[0]}`, `${SIGNS[sa]![1]} – ${SIGNS[sb]![1]}, ${sg.text[1]}`]);

  const [fa, fb] = [lifePath(a.y, a.m, a.d), lifePath(b.y, b.m, b.d)];
  const ls = lifeScore(fa, fb);
  add('life', ['Life path numbers', 'Số chủ đạo'], ls.score, [`${fa} – ${fb}, ${ls.text[0]}`, `${fa} – ${fb}, ${ls.text[1]}`]);

  const total = factors.reduce((s, f) => s + f.score * f.weight, 0);
  const max = factors.reduce((s, f) => s + 2 * f.weight, 0);
  const percent = Math.round(50 + (total / max) * 50);
  return { purpose, percent, factors, summary: summary(percent), advice: advice(factors, purpose) };
}

function summary(p: number): T {
  if (p >= 75) return ['You’re well matched and rarely clash. A little care on both sides could take you a long way.', 'Hai người rất hợp nhau, ít khi có chuyện va chạm. Chỉ cần để ý chăm sóc nhau thêm chút nữa là tình cảm đã đằm thắm hơn nhiều.'];
  if (p >= 58) return ['You agree more often than you clash, though a few differences deserve attention.', 'Hai người hợp nhau nhiều hơn khắc, có điều vẫn còn vài chuyện bất đồng đáng để hai người ngồi lại bàn cho kỹ.'];
  if (p >= 42) return ['You click in some ways and clash in others. The two roughly balance out.', 'Có chuyện hai người rất tâm đầu ý hợp, có chuyện lại khắc nhau ra mặt. Tính ra, hợp với khắc gần ngang nhau.'];
  if (p >= 25) return ['You clash more often than you agree. It could work if you both make an effort.', 'Hai người khắc nhau nhiều hơn hợp. Muốn ăn ở với nhau lâu dài cho êm ấm, cả hai phải chịu khó tìm hiểu tính nhau và nhường nhịn nhau.'];
  return ['You’re poorly matched and liable to clash over almost anything. Much depends on how you treat each other.', 'Hai người khá kỵ nhau, đụng chuyện gì cũng dễ bất hòa. Có gắn bó được lâu dài hay không còn tùy cách hai người đối xử với nhau.'];
}

const FIXES: Record<FactorKey, Record<Purpose, T>> = {
  branch: {
    love: ['Agree on how to cool off after a row while you’re still on speaking terms.', 'Lúc còn vui vẻ, hai người nên bàn trước xem khi cãi nhau thì làm cách nào để cả hai nguôi giận. Đợi đến lúc nóng rồi mới tính thì khó lắm.'],
    marriage: ['Split household decisions by area so that one person has the final say in each.', 'Với từng chuyện trong nhà, hai người nên bàn trước xem ai sẽ quyết định sau cùng.'],
    business: ['Write down who decides what and how you’ll settle a deadlock.', 'Hai người nên ghi rõ ai được quyền quyết việc gì và sẽ tính sao nếu gặp chuyện chẳng ai chịu nhường ai.'],
  },
  stem: {
    love: ['On the little things, take turns having the last word.', 'Chuyện nhỏ thì hai người nhường nhau một chút, hơn thua làm gì.'],
    marriage: ['Set pride aside when talking about money or either family.', 'Bàn chuyện tiền bạc hay chuyện hai bên nội ngoại, hai người nên nghe nhau nói cho hết, đừng ai cũng khăng khăng theo ý mình.'],
    business: ['Use numbers, not seniority, to settle disputes.', 'Khi bất đồng, hai người nên đem số liệu ra đối chiếu, đừng lấy vai vế ra phân xử đúng sai.'],
  },
  napam: {
    love: ['Watch who always gives in; swap roles on purpose.', 'Nếu lâu nay người kia hay nhịn bạn thì lần tới, bạn nên nhường họ trước.'],
    marriage: ['You both need a little money and space to call your own.', 'Mỗi người nên có khoản tiền riêng và có lúc được ở một mình.'],
    business: ['Fix equity and exit terms in a contract from day one.', 'Ngay từ đầu, hai người nên ghi rõ trong hợp đồng mỗi bên góp bao nhiêu phần vốn và khi nào được rút.'],
  },
  kua: {
    love: ['Let trust grow before you make big commitments.', 'Đợi đến khi hai người thật sự tin nhau rồi hãy hứa hẹn những chuyện lớn.'],
    marriage: ['Live through one hard season together before big commitments such as a shared loan.', 'Hai người nên đợi đến khi đã cùng nhau trải qua một phen khó khăn rồi hãy tính chuyện lớn như cùng đứng tên vay tiền.'],
    business: ['Try working together on one small project first.', 'Hai người nên thử làm chung một việc nhỏ xem có ăn ý không rồi hãy tính chuyện lớn.'],
  },
  sun: {
    love: ['Ask what the other needs instead of assuming it is what you need.', 'Bạn nên hỏi thẳng xem người kia cần gì, đừng tưởng mình cần gì thì họ cũng cần thứ đó.'],
    marriage: ['Take some time apart now and then. You unwind in different ways.', 'Thỉnh thoảng hai người nên dành thời giờ nghỉ ngơi theo ý riêng, vì cách nghỉ của người này chưa chắc đã giúp người kia đỡ mệt.'],
    business: ['Match tasks to temperament, not to title.', 'Khi chia việc, hai người nên xem tính mỗi người hợp với việc gì, đừng chỉ căn cứ vào chức danh.'],
  },
  life: {
    love: ['Talk early about what a good life means to each of you.', 'Ngay từ đầu, hai người nên nói cho nhau nghe sau này mỗi người muốn sống ra sao.'],
    marriage: ['Once a year, check whether you still want the same things. Priorities can drift.', 'Mỗi năm hai người nên ngồi lại bàn xem có còn muốn làm những việc đã tính với nhau không. Để lâu, có khi mỗi người đã tính một đằng.'],
    business: ['Agree on the growth pace and the acceptable loss.', 'Hai người cần bàn cho rõ muốn mở mang công việc nhanh đến đâu và nếu làm ăn thua lỗ thì mỗi bên chịu được bao nhiêu.'],
  },
};
function advice(factors: CompatFactor[], purpose: Purpose): T[] {
  const weak = factors.filter((f) => f.score < 0).sort((a, b) => a.score * a.weight - b.score * b.weight);
  if (weak.length) return weak.slice(0, 3).map((f) => FIXES[f.key][purpose]);
  return [['No factor here is negative, so the main risk is taking each other for granted.', 'Hai người không có điểm nào xấu, chỉ sợ hợp nhau quá nên lâu ngày lại coi những gì người kia làm cho mình là chuyện đương nhiên.']];
}
