/** Master Goat (Thầy Dê): jokes for Tết. Nothing here is a reading. */
import type { T } from '../i18n';

/** Three answers each: polite, cheeky, and "no longer invited". */
export const QUESTIONS: readonly { ask: T; answers: readonly [T, T, T] }[] = [
  { ask: ['When are you getting married?', 'Bao giờ cưới?'], answers: [['When the right person turns up, you will be the first to know.', 'Dạ, khi nào gặp đúng người, con báo cho cô chú biết trước nhất ạ.'], ['I am waiting for a good day. The app says 2041.', 'Con đang coi ngày. App bảo tới năm 2041 mới có ngày đẹp.'], ['Sponsor the banquet and I will marry this afternoon.', 'Cô bao tiệc thì chiều nay con cưới.']] },
  { ask: ['How much do you earn?', 'Lương tháng nhiêu?'], answers: [['Enough to live on and buy you tea, thank you.', 'Dạ đủ sống, đủ mua trà biếu cô chú ạ.'], ['It arrives, we hug, it leaves.', 'Lương vừa về ôm con một cái là đi ngay.'], ['Shall we open our banking apps together, on three?', 'Đếm tới ba, cô cháu mình cùng mở app ngân hàng nha?']] },
  { ask: ['Why so fat lately?', 'Dạo này mập vậy con?'], answers: [['Home cooking is too good to refuse.', 'Dạ tại cơm nhà ngon quá, con không nỡ từ chối.'], ['This is not fat, it is savings.', 'Dạ, con đang tích sản. Chủ yếu ở bụng ạ.'], ['I ate the last person who asked.', 'Dạ, người trước cũng hỏi vậy. Con ăn luôn rồi ạ.']] },
  { ask: ['When will you have children?', 'Bao giờ có con?'], answers: [['We will share news when there is news. Thank you for caring.', 'Dạ, con cảm ơn cô đã hỏi thăm. Chừng nào có tin vui, tụi con sẽ báo cô hay ạ.'], ['We are still raising ourselves.', 'Tụi con còn chưa nuôi nổi bản thân nữa.'], ['Are you free for night shifts, Monday to Sunday?', 'Dạ, cô thức đêm trông em bé giùm tụi con từ thứ Hai tới Chủ nhật được không ạ?']] },
  { ask: ['The neighbour’s kid just bought a house. And you?', 'Con nhà bên mua nhà rồi, còn con?'], answers: [['Good for them. I am working on mine step by step.', 'Dạ, con mừng cho bạn ấy. Con cũng đang ráng từng ngày.'], ['I bought one too. In a game. Two floors.', 'Con cũng mua rồi. Trong game. Hai lầu.'], ['Adopt them, then. I will sign the papers.', 'Hay cô nhận bạn ấy làm con luôn đi, con ký làm chứng.']] },
  { ask: ['Still at that job?', 'Vẫn làm chỗ cũ hả?'], answers: [['Yes, I am still learning a lot there.', 'Dạ, con vẫn học được nhiều ở đó ạ.'], ['Yes. They know where I live.', 'Dạ. Công ty biết nhà con rồi, trốn không được.'], ['Yes. And your son, has he started his?', 'Dạ. Còn con trai cô đi làm chưa ạ?']] },
  { ask: ['What marks did you get?', 'Năm nay học được mấy điểm?'], answers: [['I am doing my best, and maths needs more work.', 'Dạ, con đang ráng, riêng môn Toán con còn phải học thêm ạ.'], ['Enough to pass, not enough to discuss.', 'Đủ qua môn, chưa đủ để đem ra kể.'], ['I will show mine if you show yours from 1989.', 'Cô cho con coi học bạ năm 1989 của cô trước nha.']] },
  { ask: ['Drink up! Just one more glass.', 'Uống đi! Một ly nữa thôi!'], answers: [['I am driving, so I will toast with tea.', 'Dạ, lát nữa con còn chạy xe, con xin phép nâng ly trà mời chú ạ.'], ['My doctor, my wallet and my motorbike all say no.', 'Bác sĩ, cái ví với chiếc xe máy đều không cho con uống.'], ['Fine, but you are paying the traffic fine.', 'Được, mà chú đóng tiền phạt nồng độ cồn giùm con nha.']] },
];
export const LEVELS: readonly T[] = [['Polite', 'Ngoan'], ['Cheeky', 'Cà khịa nhẹ'], ['Not invited again', 'Ra Giêng khỏi về quê']];

/** The Kitchen God's report. `sin` adds to the final verdict. */
export const REPORT: readonly { ask: T; options: readonly { label: T; line: T; sin: number }[] }[] = [
  { ask: ['Sleep this year', 'Giấc ngủ năm qua'], options: [
    { label: ['Before midnight', 'Trước nửa đêm'], line: ['Sleeps before midnight. Suspected of being a robot.', 'Ngày nào cũng ngủ trước nửa đêm, thần nghi người này là người máy ạ.'], sin: 0 },
    { label: ['2 a.m. with my phone', '2 giờ sáng ôm điện thoại'], line: ['Says good night at eleven, still scrolling at two.', 'Mười một giờ chúc ngủ ngon, hai giờ sáng còn lướt.'], sin: 1 },
    { label: ['What is sleep?', 'Ngủ là gì?'], line: ['Has met more sunrises than the rooster.', 'Người này đón bình minh còn nhiều lần hơn cả gà trống.'], sin: 2 }] },
  { ask: ['Money', 'Tiền bạc'], options: [
    { label: ['Saved some', 'Có để dành'], line: ['Saved real money. The kitchen applauded.', 'Năm nay để dành được tiền thiệt. Cả gian bếp vỗ tay.'], sin: 0 },
    { label: ['Payday rich, day 10 poor', 'Giàu ngày lương, nghèo mùng 10'], line: ['Lives like a king on payday and on instant noodles by the tenth.', 'Ngày lương làm vua, mùng mười ăn mì gói.'], sin: 1 },
    { label: ['The courier knows my dog', 'Shipper biết tên chó nhà tôi'], line: ['The courier visits more often than the family does.', 'Anh giao hàng ghé nhà nhiều hơn họ hàng.'], sin: 2 }] },
  { ask: ['Love', 'Tình cảm'], options: [
    { label: ['Happily together', 'Đang yên ấm'], line: ['Happily in love, and posts about it more than needed.', 'Tình cảm êm ấm, đăng hình hơi nhiều.'], sin: 0 },
    { label: ['Single and fine', 'Độc thân vui vẻ'], line: ['Single and cheerful; cries only at other people’s weddings.', 'Độc thân vui vẻ, chỉ khóc ở đám cưới người ta.'], sin: 0 },
    { label: ['Still checking the ex', 'Vẫn soi người yêu cũ'], line: ['Claims to have moved on, yet knows what the ex had for lunch.', 'Nói đã quên, mà biết người cũ trưa nay ăn gì.'], sin: 2 }] },
  { ask: ['Exercise', 'Tập thể dục'], options: [
    { label: ['Regularly', 'Đều đặn'], line: ['Exercised regularly, and told everyone.', 'Dạ, ngày nào cũng nghe kể chuyện đi tập. Cả xóm chưa ai thấy đi.'], sin: 0 },
    { label: ['Paid for a gym', 'Có đóng tiền gym'], line: ['Donated a year’s fee to the gym and visited twice.', 'Ủng hộ phòng gym nguyên năm, ghé đúng hai lần.'], sin: 1 },
    { label: ['To the fridge and back', 'Ra tủ lạnh rồi về'], line: ['Trains daily on the bed-to-fridge route.', 'Ngày nào cũng đi bộ mấy vòng, từ giường ra tủ lạnh rồi về giường.'], sin: 2 }] },
  { ask: ['New Year promises', 'Lời hứa đầu năm'], options: [
    { label: ['Kept most', 'Giữ được gần hết'], line: ['Kept most promises. This servant checked twice.', 'Người này giữ được gần hết lời hứa, thần tưởng đọc lộn nên phải coi lại lần nữa.'], sin: 0 },
    { label: ['Reused last year’s', 'Dùng lại của năm trước'], line: ['Reuses the same promises each year, for the environment.', 'Tái sử dụng lời hứa năm ngoái để bảo vệ môi trường.'], sin: 1 },
    { label: ['Which promises?', 'Hứa gì cơ?'], line: ['Remembers no promises. No evidence, no crime.', 'Không nhớ đã hứa gì, không chứng cứ, không có tội.'], sin: 2 }] },
];
export const VERDICTS: readonly { max: number; text: T }[] = [
  { max: 1, text: ['Verdict: suspiciously good. Send an inspector.', 'Ngọc Hoàng phê: tốt bất thường, cử người xuống kiểm tra.'] },
  { max: 4, text: ['Verdict: ordinary human. Renew for one more year.', 'Ngọc Hoàng phê: đúng là người trần. Cho làm người trần thêm một năm.'] },
  { max: 7, text: ['Verdict: needs work. Assign extra dishwashing.', 'Ngọc Hoàng phê: còn phải rèn thêm. Cho rửa chén vài bữa nữa.'] },
  { max: 10, text: ['Verdict: a legend. Frame this report.', 'Ngọc Hoàng phê: ngàn năm có một. Đem sớ đi đóng khung!'] },
];
export const verdict = (sins: number): T => VERDICTS.find((v) => sins <= v.max)!.text;
