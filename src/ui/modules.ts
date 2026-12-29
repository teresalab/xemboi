import { READY } from '../data/words';
import type { T } from '../i18n';
type Page = { default: () => Node };
export type Group = 'fun' | 'ask' | 'birth' | 'body' | 'days';
export interface Module { id: string; group?: Group; name: T; about: T; load: () => Promise<Page>; hidden?: boolean }
export const MODULES: readonly Module[] = [
  { id: 'hoi-thay', group: 'fun', name: ['Ask the two masters', 'Hỏi hai thầy'], about: ['Love, work, money, relatives. One master panics, the other pours the tea, and you leave with an answer.', 'Tình duyên, công việc, tiền bạc, Tết nhất. Một thầy la làng, một thầy rót trà, cãi xong là có câu trả lời.'], load: () => import('./pages/ask') },
  { id: 'bat-bai', group: 'fun', name: ['The masters find your card', 'Thầy bắt bài'], about: ['Choose a card in your head and tell nobody. They will turn it over.', 'Nhớ thầm một lá, đừng nói ai nghe. Hai thầy lật đúng lá đó cho coi.'], load: () => import('./pages/trick') },
  { id: 'tarot', group: 'ask', name: ['Tarot', 'Tarot'], about: ['Pick your own cards from 78 lacquer paintings.', 'Tự tay rút bài từ bộ 78 lá vẽ theo lối sơn mài.'], load: () => import('./pages/tarot') },
  { id: 'xin-xam', group: 'ask', name: ['Fortune sticks', 'Xin xăm'], about: ['Shake the tube, serious or funny.', 'Lắc ống xăm, nghe thầy phán nghiêm túc hoặc hài hước.'], load: () => import('./pages/sticks') },
  { id: 'i-ching', group: 'ask', name: ['I Ching', 'Kinh Dịch'], about: ['Cast three coins six times.', 'Gieo ba đồng xu sáu lần.'], load: () => import('./pages/iching') },
  { id: 'thay-de', group: 'ask', name: ['Master Goat', 'Thầy Dê'], about: ['Tết jokes: answers for nosy relatives and the Kitchen God’s report.', 'Tết này, xem cách đáp lời họ hàng hay hỏi khó và đọc sớ Táo Quân.'], load: () => import('./pages/goat') },
  ...(READY.length ? [{ id: 'xin-chu', group: 'ask' as const, name: ['Ask for a word', 'Xin chữ'] as const, about: ['A brush-written word for the year, chosen by chance.', 'Thầy cho chữ thư pháp, con trúng chữ nào là có duyên với chữ đó.'] as const, load: () => import('./pages/blessing') }] : []),
  { id: 'cau-doi', group: 'ask', name: ['Tết couplets', 'Câu đối Tết'], about: ['Two masters write on red paper for your door.', 'Chữ hai thầy cho, bạn đem dán cửa hay làm hình nền đều được.'], load: () => import('./pages/couplets') },
  { id: 'van-nam', group: 'birth', name: ['Year ahead', 'Vận năm'], about: ['Your whole year, month by month, with the two masters.', 'Hai thầy coi cho bạn từng tháng trong năm.'], load: () => import('./pages/year') },
  { id: 'tu-vi', group: 'birth', name: ['Tử Vi', 'Tử Vi'], about: ['Twelve-palace birth chart, birth weight and the star of your year.', 'Lá số mười hai cung, cân lượng và sao hạn từng năm.'], load: () => import('./pages/tuvi') },
  { id: 'astrology', group: 'birth', name: ['Astrology', 'Chiêm tinh'], about: ['Sun sign and full natal chart.', 'Cung hoàng đạo và bản đồ sao lúc sinh.'], load: () => import('./pages/astrology') },
  { id: 'numerology', group: 'birth', name: ['Numerology', 'Thần số học'], about: ['Numbers from your birth date and name, and your year month by month.', 'Xem các con số từ ngày sinh và họ tên, cùng vận từng tháng trong năm.'], load: () => import('./pages/numerology') },
  { id: 'compatibility', group: 'birth', name: ['Compatibility', 'Hợp tuổi'], about: ['Two people, for love, marriage or business.', 'Xem hai người có hợp nhau để yêu đương, cưới hỏi hay làm ăn chung.'], load: () => import('./pages/compat') },
  { id: 'palm', group: 'body', name: ['Palm reading', 'Xem chỉ tay'], about: ['From a photo, or pick the lines yourself.', 'Chụp lòng bàn tay hoặc tự chọn đường chỉ tay.'], load: () => import('./pages/palm') },
  { id: 'face', group: 'body', name: ['Face reading', 'Xem tướng mặt'], about: ['Ears, nose, eyes and more, from a photo or by hand.', 'Bạn có thể xem tướng qua ảnh hoặc tự chọn từng nét trên mặt.'], load: () => import('./pages/face') },
  { id: 'moles', group: 'body', name: ['Moles', 'Nốt ruồi'], about: ['On the face or the body. Tap where it is, no photo.', 'Bạn chạm vào vị trí nốt ruồi trên mặt hay trên người để xem lời luận.'], load: () => import('./pages/moles') },
  { id: 'calendar', group: 'days', name: ['Lunar calendar', 'Lịch âm'], about: ['Vietnamese lunar dates, day pillars and auspicious hours, UTC+7.', 'Âm lịch Việt Nam, can chi, giờ hoàng đạo, theo giờ UTC+7.'], load: () => import('./pages/calendar') },
  { id: 'good-days', group: 'days', name: ['Good days', 'Ngày tốt'], about: ['Find dates for a wedding, an opening, a move, with every reason shown.', 'Dù chọn ngày cưới, khai trương hay chuyển nhà, bạn đều xem được vì sao ngày ấy tốt hay xấu.'], load: () => import('./pages/gooddays') },
  { id: 'about', name: ['About', 'Giới thiệu'], about: ['How it works, what is private, whose code helped.', 'Cách tính, quyền riêng tư, mã nguồn.'], load: () => import('./pages/about'), hidden: true },
];
