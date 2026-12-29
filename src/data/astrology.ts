import type { T } from '../i18n';
import type { AspectKind, Dignity, Point } from '../lib/astro';

export const SIGN_SYMBOLS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'].map((s) => s + '\uFE0E');
export const SIGN_TRAITS: readonly { good: T; bad: T }[] = [
  { good: ['you’re frank, brave and quick to act', 'bạn thẳng tính, gan dạ, nghĩ xong là làm ngay'], bad: ['you’re impatient, pick fights and soon lose interest', 'bạn hay nóng vội, dễ gây chuyện, làm gì cũng mau chán'] },
  { good: ['you’re steady, enjoy life and know how to hold on to money', 'bạn vững vàng, biết hưởng thụ mà cũng khéo giữ của'], bad: ['you’re stubborn, possessive and hard to budge', 'bạn bướng tính, làm gì cũng chậm, muốn giữ riêng cho mình cả người mình thương lẫn của cải mình có'] },
  { good: ['you’re curious, witty and quick to adapt', 'bạn ham tìm hiểu, lanh lợi, ở đâu cũng mau quen'], bad: ['you lose focus, change your tune and talk round awkward subjects', 'bạn dễ xao nhãng, hay nói vòng vo, nay nói thế này mai lại nói thế khác'] },
  { good: ['you look after your own and have a long memory', 'bạn biết chăm lo, che chở cho người nhà, chuyện gì đã qua cũng nhớ rất lâu'], bad: ['you’re moody, get defensive and cling to the past', 'bạn vui buồn thất thường, hay đề phòng người khác và khó quên chuyện cũ'] },
  { good: ['you’re warm, confident and generous', 'bạn ấm áp, tự tin và hào phóng với mọi người'], bad: ['you crave praise and make a fuss over slights', 'bạn kiêu tính, thích được tung hô và đôi khi làm quá lên'] },
  { good: ['you’re precise, helpful and sensible', 'bạn kỹ tính, tỉnh táo và sẵn lòng giúp người khác'], bad: ['you fret over small faults and lose sight of the bigger picture', 'bạn hay mải bắt lỗi, lo chuyện nhỏ đến quên cả chuyện lớn'] },
  { good: ['you’re fair, charming and easy to work with', 'bạn có duyên, biết cư xử công bằng và khéo làm việc chung với người khác'], bad: ['you dither for fear of upsetting anyone', 'bạn hay lưỡng lự, nhiều khi sợ mất lòng ai nên chiều theo ý người đó'] },
  { good: ['you’re deep, loyal and strong-willed', 'bạn sâu sắc, trung thành và có ý chí rất mạnh'], bad: ['you’re jealous, secretive and bear grudges', 'bạn hay ghen, kín tiếng và có thù thì muốn trả'] },
  { good: ['you’re upbeat, open and keen to find the truth', 'bạn lạc quan, cởi mở và luôn muốn biết đâu là sự thật'], bad: ['you’re tactless, restless and promise too much', 'bạn khó ngồi yên một chỗ, đôi khi lỡ lời hoặc hứa cả những việc quá sức mình'] },
  { good: ['you’re disciplined, patient and responsible', 'bạn sống có kỷ luật, kiên nhẫn và có trách nhiệm'], bad: ['you seem cold, value status and expect the worst', 'bạn lạnh lùng, quá coi trọng địa vị và hay nghĩ chuyện gì rồi cũng sẽ xấu đi'] },
  { good: ['you think for yourself and care about fairness', 'bạn có nét riêng, tự chủ và coi trọng lẽ phải'], bad: ['you keep your distance, buck trends and dig your heels in', 'bạn ít để ai tới gần, thích làm ngược với số đông và hay khăng khăng cho mình là đúng'] },
  { good: ['you’re empathetic, imaginative and forgiving', 'bạn dễ cảm thông, giàu trí tưởng tượng và biết bao dung'], bad: ['you dodge problems, stay vague and can’t say no', 'bạn hay né tránh chuyện trước mắt, nói năng mập mờ và khó nói rõ với người khác chuyện gì mình chấp nhận được, chuyện gì không'] },
];
export const POINT_INFO: Record<Point, { symbol: string; name: T; domain: T }> = {
  Sun: { symbol: '☉', name: ['Sun', 'Mặt Trời'], domain: ['Core self', 'Cái tôi cốt lõi'] },
  Moon: { symbol: '☽', name: ['Moon', 'Mặt Trăng'], domain: ['Emotions and needs', 'Cảm xúc, nhu cầu'] },
  Mercury: { symbol: '☿', name: ['Mercury', 'Sao Thủy'], domain: ['Thinking and speech', 'Tư duy, lời nói'] },
  Venus: { symbol: '♀', name: ['Venus', 'Sao Kim'], domain: ['Love and taste', 'Tình yêu, gu thẩm mỹ'] },
  Mars: { symbol: '♂', name: ['Mars', 'Sao Hỏa'], domain: ['Drive and anger', 'Động lực, cơn giận'] },
  Jupiter: { symbol: '♃', name: ['Jupiter', 'Sao Mộc'], domain: ['Growth and luck', 'Mở rộng, may mắn'] },
  Saturn: { symbol: '♄', name: ['Saturn', 'Sao Thổ'], domain: ['Limits and duty', 'Giới hạn, trách nhiệm'] },
  Uranus: { symbol: '♅', name: ['Uranus', 'Sao Thiên Vương'], domain: ['Sudden change (shared by a generation)', 'Thay đổi bất ngờ (chung cả thế hệ)'] },
  Neptune: { symbol: '♆', name: ['Neptune', 'Sao Hải Vương'], domain: ['Dreams (shared by a generation)', 'Mơ mộng (chung cả thế hệ)'] },
  Pluto: { symbol: '♇', name: ['Pluto', 'Sao Diêm Vương'], domain: ['Power (shared by a generation)', 'Quyền lực (chung cả thế hệ)'] },
  Node: { symbol: '☊', name: ['North Node (mean)', 'Nút Bắc (trung bình)'], domain: ['Direction of growth', 'Hướng phát triển'] },
};
export const DIGNITY_INFO: Record<Dignity, { good: boolean; name: T; text: T }> = {
  domicile: { good: true, name: ['domicile', 'miếu'], text: ['it’s at home here and works well', 'đúng sở trường, dễ phát huy'] },
  exaltation: { good: true, name: ['exaltation', 'vượng'], text: ['it’s at its best here, sometimes to excess', 'rất mạnh, đôi khi quá đà'] },
  detriment: { good: false, name: ['detriment', 'tù'], text: ['it’s out of place and has to work harder', 'lạc chỗ, phải cố nhiều'] },
  fall: { good: false, name: ['fall', 'suy'], text: ['it’s at its weakest and easily overlooked', 'yếu nhất, dễ bị xem nhẹ'] },
};
export const ASPECT_INFO: Record<AspectKind, { symbol: string; tone: 'good' | 'mixed' | 'hard'; name: T; text: T }> = {
  conjunction: { symbol: '☌', tone: 'mixed', name: ['conjunction', 'trùng tụ'], text: ['their effects combine, for better or worse', 'hai sao hợp sức, khiến cả mặt hay lẫn mặt dở đều nổi bật'] },
  sextile: { symbol: '⚹', tone: 'good', name: ['sextile', 'lục hợp'], text: ['an opportunity you have to seize', 'có cơ hội nhưng phải tự nắm lấy'] },
  square: { symbol: '□', tone: 'hard', name: ['square', 'vuông góc'], text: ['inner friction that pushes you to act', 'bạn thấy trong lòng giằng co đến mức phải làm gì đó'] },
  trine: { symbol: '△', tone: 'good', name: ['trine', 'tam hợp'], text: ['a natural gift that’s easy to waste', 'tài trời cho, dễ bỏ phí'] },
  opposition: { symbol: '☍', tone: 'hard', name: ['opposition', 'đối đỉnh'], text: ['a tug-of-war, often played out with other people', 'lúc trò chuyện với người khác, bạn thường để lộ ra mình đang phân vân giữa hai phía'] },
};
