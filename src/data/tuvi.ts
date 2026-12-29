/** Tử Vi readings. Star names stay in Vietnamese in both languages; English adds a gloss. */
import type { T } from '../i18n';
import type { Brightness, Palace, PalaceName, TuViChart } from '../lib/tuvi';

export const PALACE_INFO: Record<PalaceName, { en: string; topic: T }> = {
  'Mệnh': { en: 'Self', topic: ['character and overall path', 'tính cách, đường đời'] },
  'Phụ mẫu': { en: 'Parents', topic: ['parents and superiors', 'cha mẹ, cấp trên'] },
  'Phúc đức': { en: 'Fortune', topic: ['inner peace and family luck', 'sự bình an, phúc phần gia đình'] },
  'Điền trạch': { en: 'Property', topic: ['home and real estate', 'nhà cửa, đất đai'] },
  'Quan lộc': { en: 'Career', topic: ['work and position', 'công việc, chức vụ'] },
  'Nô bộc': { en: 'Friends', topic: ['friends, colleagues, staff', 'bạn bè, đồng nghiệp, người dưới quyền'] },
  'Thiên di': { en: 'Travel', topic: ['life outside the home', 'ra ngoài, đi xa'] },
  'Tật ách': { en: 'Adversity', topic: ['stress and setbacks', 'áp lực, trắc trở'] },
  'Tài bạch': { en: 'Wealth', topic: ['earning and spending', 'kiếm tiền, giữ tiền'] },
  'Tử tức': { en: 'Children', topic: ['children and projects', 'con cái và những gì mình gây dựng'] },
  'Phu thê': { en: 'Spouse', topic: ['marriage and partners', 'hôn nhân, bạn đời'] },
  'Huynh đệ': { en: 'Siblings', topic: ['siblings and peers', 'anh chị em, người cùng vai vế'] },
};
export const BRIGHTNESS: Record<Brightness, { short: string; name: T; weight: number }> = {
  M: { short: 'M', name: ['miếu, brightest', 'miếu địa'], weight: 2 }, V: { short: 'V', name: ['vượng, bright', 'vượng địa'], weight: 2 },
  D: { short: 'Đ', name: ['đắc, adequate', 'đắc địa'], weight: 1 }, B: { short: 'B', name: ['bình, neutral', 'bình hòa'], weight: 0 },
  H: { short: 'H', name: ['hãm, dim', 'hãm địa'], weight: -2 },
};

interface StarText { gloss: string; good: T; bad: T; love: T; work: T }
const S = (gloss: string, good: T, bad: T, love: T, work: T): StarText => ({ gloss, good, bad, love, work });
export const MAIN_STARS: Record<string, StarText> = {
  'Tử vi': S('Emperor', ['dignified, able to lead and protect', 'đĩnh đạc, biết dẫn dắt, che chở'], ['proud, wants deference, lonely at the top', 'tự cao, thích được nể, dễ cô đơn'],
    ['a capable partner who expects respect', 'bạn đời giỏi, cần được tôn trọng'], ['fits management; poor at taking orders', 'hợp quản lý, khó làm dưới quyền']),
  'Thiên cơ': S('Strategist', ['clever, plans well, learns fast', 'mưu trí, giỏi tính toán, học nhanh'], ['overthinks, changes mind, anxious', 'nghĩ nhiều, hay đổi ý, lo âu'],
    ['needs talk and mental spark; changeable', 'cần người nói chuyện hợp ý, tình cảm dễ đổi thay'], ['analysis, planning, technical work', 'hợp việc phân tích, lập kế hoạch, kỹ thuật']),
  'Thái dương': S('Sun', ['generous, open, works for others', 'rộng rãi, cởi mở, hay lo cho người khác'], ['gives until empty, hot-headed, showy', 'lo cho người khác đến kiệt sức, nóng nảy, ưa khoe'],
    ['warm but often busy elsewhere', 'ấm áp nhưng hay bận chuyện bên ngoài'], ['public roles, teaching; fame before money', 'hợp dạy học và làm việc trước công chúng, thường nổi tiếng trước khi kiếm được tiền']),
  'Vũ khúc': S('Finance', ['decisive, disciplined, good with money', 'quyết đoán, có kỷ luật, giỏi quản tiền'], ['blunt, dry, solitary', 'cộc tính, khô khan, dễ cô độc'],
    ['loyal but poor at sweet words', 'chung thủy nhưng vụng nói lời ngọt ngào'], ['finance, engineering, command', 'hợp tài chính, kỹ thuật, chỉ huy']),
  'Thiên đồng': S('Contentment', ['easygoing, kind, brings luck', 'hiền hòa, tốt bụng, đem lại may mắn'], ['lazy, dependent, drops things halfway', 'lười, ỷ lại, bỏ dở'],
    ['gentle; avoids serious talks', 'dịu dàng, hay lảng tránh khi bàn chuyện nghiêm túc'], ['service and creative work; needs a push', 'hợp nghề dịch vụ, sáng tạo, cần người đốc thúc']),
  'Liêm trinh': S('Integrity', ['principled, magnetic, competitive', 'có nguyên tắc, cuốn hút, dám cạnh tranh'], ['touchy, jealous, close to disputes', 'hay tự ái, hay ghen, dễ vướng tranh chấp'],
    ['intense, with jealousy to manage', 'yêu mãnh liệt, khó kiềm cơn ghen'], ['politics, law, security; follow the rules', 'hợp chính trị, luật, an ninh; đừng lách luật']),
  'Thiên phủ': S('Treasury', ['steady, good at keeping and managing', 'vững vàng, giỏi trông coi tài sản'], ['conservative, comfort-first, vain', 'bảo thủ, ưa an nhàn, sĩ diện'],
    ['stable and materially secure', 'ổn định, đủ đầy về vật chất'], ['administration, asset keeping', 'hợp quản trị, giữ tài sản']),
  'Thái âm': S('Moon', ['refined, caring, saves well', 'tinh tế, chu đáo, biết tích lũy'], ['moody, passive, broods', 'buồn vui thất thường, thụ động, hay nghĩ ngợi'],
    ['romantic, needs reassurance', 'lãng mạn, cần được vỗ về'], ['real estate, design, care work', 'hợp nhà đất, thiết kế, chăm sóc']),
  'Tham lang': S('Desire', ['versatile, sociable, ambitious', 'đa tài, giao thiệp rộng, tham vọng'], ['greedy, distracted by pleasure', 'tham, dễ sa vào hưởng lạc'],
    ['strong attraction, needs clear boundaries', 'rất có duyên, cần biết giữ ý khi giao thiệp'], ['sales, entertainment, networking', 'hợp bán hàng, giải trí, tạo dựng quan hệ']),
  'Cự môn': S('Debate', ['eloquent, investigative, sees flaws', 'hoạt ngôn, hay tìm tòi, giỏi bắt lỗi'], ['quarrelsome, suspicious, words that wound', 'hay cãi, đa nghi, dễ nói những lời làm người khác đau lòng'],
    ['arguments are the main risk', 'đáng ngại nhất là chuyện cãi vã'], ['law, teaching, media', 'hợp nghề luật, dạy học, làm truyền thông']),
  'Thiên tướng': S('Minister', ['fair, helpful, presentable', 'công bằng, hay giúp người, làm gì cũng chỉn chu'], ['relies on others, cares too much for appearance', 'hay dựa dẫm, quá coi trọng vẻ ngoài'],
    ['considerate; may stay for the sake of appearances', 'chu đáo, có khi ở lại chỉ vì thể diện'], ['assistant to power, administration', 'hợp làm trợ lý cấp cao hoặc làm hành chính']),
  'Thiên lương': S('Elder', ['principled, protective, gets through trouble', 'chính trực, hay che chở cho người khác, gặp nạn thường qua khỏi'], ['preachy, aloof, meddling', 'hay dạy đời, khó gần, thích xen vào chuyện người khác'],
    ['acts like a parent; an age gap may help', 'hay coi người yêu như con, yêu người chênh tuổi có khi lại hợp'], ['health, education, supervision', 'hợp làm trong ngành y, ngành giáo dục hoặc làm công việc giám sát']),
  'Thất sát': S('Warrior', ['bold, independent, handles crisis', 'gan dạ, tự lập, gặp chuyện nguy cấp biết cách xoay xở'], ['impulsive, harsh, sharp ups and downs', 'bốc đồng, gay gắt, cuộc đời lắm thăng trầm'],
    ['passionate and abrupt; do not rush in', 'dễ phải lòng nhau, yêu say đắm nên càng phải coi chừng hấp tấp'], ['ventures, military, surgery, high pressure', 'hợp tự gây dựng cơ nghiệp, theo binh nghiệp, làm bác sĩ phẫu thuật hoặc làm việc chịu nhiều sức ép']),
  'Phá quân': S('Vanguard', ['breaks old ground, daring, renews', 'táo bạo, dám bỏ cách làm cũ để thử cách mới'], ['wasteful, unstable, burns bridges', 'hoang phí, thất thường, hay tự chặn đường lui của mình'],
    ['turbulent; often better after a first failure', 'tình duyên nhiều sóng gió, sau lần đổ vỡ đầu thường êm ấm hơn'], ['change-heavy fields, start from scratch', 'hợp nghề hay thay đổi, có tài gây dựng lại từ đầu']),
};

/** Weighted minor stars that shape a palace. The rest are shown on the chart but not scored. */
export const KEY_MINOR: Record<string, { gloss: string; weight: number; text: T }> = {
  'Lộc tồn': { gloss: 'Stored wealth', weight: 2, text: ['steady resources, somewhat stingy or lonely', 'nguồn thu ổn định, hơi keo kiệt hoặc cô đơn'] },
  'Hóa lộc': { gloss: 'Prosperity', weight: 2, text: ['gains and good will', 'lộc tới, được lòng người'] },
  'Hóa quyền': { gloss: 'Power', weight: 1, text: ['authority, with a controlling edge', 'có quyền, hay bắt người khác theo ý mình'] },
  'Hóa khoa': { gloss: 'Fame', weight: 2, text: ['good name; eases trouble', 'có tiếng tốt, bớt gặp rắc rối'] },
  'Hóa kỵ': { gloss: 'Obstruction', weight: -2, text: ['blocks, gossip, obsession', 'trắc trở, thị phi, dễ bị ám ảnh'] },
  'Tả phù': { gloss: 'Left aide', weight: 1, text: ['help from others', 'có người giúp'] }, 'Hữu bật': { gloss: 'Right aide', weight: 1, text: ['help from others', 'có người giúp'] },
  'Văn xương': { gloss: 'Scholar', weight: 1, text: ['study and clarity', 'sáng dạ, học hành thuận lợi'] }, 'Văn khúc': { gloss: 'Artist', weight: 1, text: ['eloquence and art', 'khéo nói, có khiếu nghệ thuật'] },
  'Thiên khôi': { gloss: 'Day noble', weight: 1, text: ['mentors step in', 'gặp quý nhân'] }, 'Thiên việt': { gloss: 'Night noble', weight: 1, text: ['quiet backing', 'được nâng đỡ ngầm'] },
  'Kình dương': { gloss: 'Blade', weight: -1, text: ['conflict, forceful moves', 'va chạm, quyết liệt'] }, 'Đà la': { gloss: 'Drag', weight: -1, text: ['delays and entanglement', 'dây dưa, chậm trễ'] },
  'Hỏa tinh': { gloss: 'Fire', weight: -1, text: ['sudden outbursts', 'dễ nổi nóng bất chợt'] }, 'Linh tinh': { gloss: 'Bell', weight: -1, text: ['smouldering tension', 'căng thẳng âm ỉ'] },
  'Địa không': { gloss: 'Void', weight: -2, text: ['plans that come to nothing; gain and loss at once', 'tính chuyện gì cũng dễ hụt, được đó rồi mất đó'] },
  'Địa kiếp': { gloss: 'Robbery', weight: -2, text: ['sudden loss; avoid gambling on luck', 'dễ mất mát bất ngờ, chớ nên đánh liều'] },
};

export interface PalaceReading { tone: 'good' | 'mixed' | 'hard'; score: number; borrowed: boolean; good: T[]; bad: T[]; notes: T[] }

export function readPalace(c: TuViChart, p: Palace): PalaceReading {
  const opposite = c.palaces[(p.branch + 6) % 12]!;
  const borrowed = p.main.length === 0;
  const stars = borrowed ? opposite.main : p.main;
  let score = 0;
  const good: T[] = [];
  const bad: T[] = [];
  const notes: T[] = [];
  const field = p.name === 'Phu thê' ? 'love' : p.name === 'Quan lộc' || p.name === 'Tài bạch' ? 'work' : null;

  for (const s of stars) {
    const t = MAIN_STARS[s.name]!;
    const b = s.brightness ?? 'B';
    score += BRIGHTNESS[b].weight * (borrowed ? 0.5 : 1);
    const head = [`${s.name} (${t.gloss})`, s.name] as const;
    good.push([`${head[0]}: ${t.good[0]}`, `${head[1]}: ${t.good[1]}`]);
    bad.push([`${head[0]}${b === 'H' ? ', dim here, so this side shows more' : ''}: ${t.bad[0]}`, `${head[1]}${b === 'H' ? ' hãm địa nên mặt này lộ rõ hơn' : ''}: ${t.bad[1]}`]);
    if (field) notes.push([`${s.name}: ${t[field][0]}`, `${s.name}: ${t[field][1]}`]);
  }
  for (const s of p.minor) {
    const k = KEY_MINOR[s.name];
    if (!k) continue;
    // Malefics that are well placed lose half their bite.
    score += k.weight < 0 && s.brightness && s.brightness !== 'H' ? k.weight / 2 : k.weight;
    (k.weight > 0 ? good : bad).push([`${s.name} (${k.gloss}): ${k.text[0]}`, `${s.name}: ${k.text[1]}`]);
  }
  if (borrowed) notes.push(['No main star here (vô chính diệu): stars are borrowed from the opposite palace at half strength, so this area depends more on circumstances.',
    'Cung này vô chính diệu nên khi luận phải mượn sao ở cung đối diện. Các sao mượn về chỉ có ảnh hưởng bằng một nửa, thành ra chuyện ở cung này còn tùy hoàn cảnh nhiều lắm.']);
  if (p.tuan || p.triet) {
    score /= 2;
    const n = p.tuan && p.triet ? 'Tuần, Triệt' : p.tuan ? 'Tuần' : 'Triệt';
    notes.push([`${n} covers this palace: both the good and the bad are damped.`, `Có ${n} án ngữ ở cung này nên chuyện tốt bớt tốt đôi chút, chuyện xấu cũng nhẹ đi phần nào.`]);
  }
  return { tone: score >= 2 ? 'good' : score <= -1.5 ? 'hard' : 'mixed', score, borrowed, good, bad, notes };
}
