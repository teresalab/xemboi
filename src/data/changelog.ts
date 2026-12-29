/** What changed, newest day first (Vietnam dates). Only things a visitor can notice. Update updated.ts too. */
import type { T } from '../i18n';

export const CHANGELOG: readonly { day: string; title: T; items: readonly T[] }[] = [
  { day: '2026-12-29', title: ['Sharper palm photos', 'Ảnh chỉ tay rõ hơn'], items: [
    ['Palm: the camera takes sharper pictures, keeps the clearest of several frames and looks at your palm up close, so the lines are easier to read.', 'Chỉ tay: máy ảnh chụp nét hơn, tự chọn khung hình rõ nhất và soi sát lòng bàn tay để đọc các đường chỉ dễ hơn.'],
    ['Palm: a close-up of your hand now sits under the drawing, so you can check each line and correct it.', 'Chỉ tay: có thêm ảnh soi gần ngay dưới hình vẽ, bạn dò lại từng đường rồi sửa cho đúng.'],
  ] },
  { day: '2026-12-28', title: ['The masters start bickering', 'Hai thầy bắt đầu cãi nhau'], items: [
    ['New: Ask the two masters. Pick from forty questions about love, money, work and Tết, and let them argue it out.', 'Mục mới Hỏi hai thầy: có 40 câu hỏi về tình duyên, tiền bạc, công việc, Tết nhất. Bạn chọn một câu rồi ngồi nghe hai thầy cãi nhau.'],
    ['New: a card trick in which the master reads your mind, with twelve different endings.', 'Mục mới Thầy bắt bài: thầy đoán lá bài trong đầu bạn, có 12 kiểu kết khác nhau.'],
    ['Xin chữ: the master now writes slowly, stroke by stroke.', 'Xin chữ: thầy viết chậm lại, từng nét một, giống ghì tay viết thật.'],
    ['Tarot: all 78 cards have their own love and work readings when they come up reversed.', 'Tarot: đủ 78 lá đều có lời riêng về tình cảm và công việc khi rút trúng lá ngược.'],
    ['Good days: taboo years and the first days of Tết now lower a day’s score, and the advice leaves you time to prepare.', 'Ngày tốt: năm Kim lâu, Tam tai, Hoang ốc và mấy ngày đầu Tết đều bị trừ điểm. Phần kết luận cũng chừa thời gian cho bạn chuẩn bị.'],
    ['Tử Vi: star readings follow the gender you entered, and ten-year periods without a main star borrow from the palace opposite.', 'Tử Vi: lời luận sao hạn theo đúng nam nữ, đại hạn không có chính tinh thì xem nhờ sao ở cung đối diện.'],
    ['The site opens in Vietnamese on phones in Vietnam, even when the phone itself is set to English.', 'Điện thoại ở Việt Nam mở trang là thấy tiếng Việt, dù máy đang để tiếng Anh.'],
    ['The Vietnamese was proofread from top to bottom.', 'Câu chữ tiếng Việt được rà lại từ đầu tới cuối.'],
  ] },
  { day: '2026-12-27', title: ['A big day of building', 'Ngày sửa sang lớn'], items: [
    ['The site moved to its own address, xemboi.app.', 'Trang có tên miền riêng: xemboi.app.'],
    ['New: Year ahead, with twelve months to look through and a word from each master.', 'Mục mới Vận năm: coi kỹ từng tháng trong năm, có lời phán của cả hai thầy.'],
    ['New: Tết couplets, and Xin chữ with 48 paintings, 24 words in each master’s hand.', 'Mục mới Câu đối Tết và Xin chữ: 48 bức thư pháp, mỗi thầy viết 24 chữ.'],
    ['Every reading ends with a conclusion. Results can be saved as a picture, and the long ones as a PDF.', 'Phần nào cũng có kết luận. Xem xong bạn lưu kết quả thành ảnh được, bài dài thì lưu cả PDF.'],
    ['Palm and face: a camera with an outline to line up with, and a drawing beside your photo that you can correct.', 'Chỉ tay và tướng mặt: máy ảnh có khung canh sẵn, có hình vẽ bên cạnh ảnh để bạn so rồi sửa lại cho đúng.'],
    ['Moles: readings for the body as well as the face.', 'Nốt ruồi: xem được cả nốt ruồi trên người, không chỉ trên mặt.'],
    ['Numerology: choose the year, then read its twelve months, four topics and the letters of your name.', 'Thần số học: chọn được năm muốn xem, có đủ 12 tháng, bốn chủ đề và các chữ trong tên bạn.'],
    ['Tử Vi: birth weight and the star of the year added, and four star seats corrected.', 'Tử Vi: thêm cân lượng, sao hạn, và chỉnh lại vị trí của bốn sao.'],
    ['A sun and moon switch, new pictures, and a feedback button at the foot of the page.', 'Có nút mặt trời, mặt trăng để đổi nền, thêm tranh mới và nút góp ý ở cuối trang.'],
  ] },
  { day: '2026-12-26', title: ['The stall opens', 'Khai trương sạp'], items: [
    ['First version: tarot, fortune sticks, I Ching, Tử Vi, astrology, numerology, compatibility, good days and the lunar calendar, in Vietnamese and English.', 'Bản đầu tiên có tarot, xin xăm, Kinh Dịch, Tử Vi, chiêm tinh, thần số học, hợp tuổi, ngày tốt và lịch âm, đọc được cả tiếng Việt lẫn tiếng Anh.'],
    ['Master Goat arrives with his cheeky fortune sticks.', 'Thầy Dê ra mắt cùng bộ xăm hài hước.'],
    ['The watercolour look, and an original lacquer-style tarot deck of 78 cards.', 'Trang khoác nền màu nước, bộ tarot 78 lá vẽ riêng theo lối sơn mài.'],
  ] },
];
