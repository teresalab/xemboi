import type { T } from '../i18n';
export interface NumberText { title: T; good: T; bad: T }
const RAW = `
1|Leader|Người mở đường|You think for yourself and dare to go first.|Bạn tự lập, có cách nghĩ riêng và thường là người bắt tay vào làm trước.|You’re impatient and often too proud to accept help.|Cái tôi của bạn khá lớn, tính lại hay nóng ruột. Ngay cả khi có người muốn giúp, bạn cũng ngại nhận.
2|Peacemaker|Người hòa giải|You read people well and know when to lend a hand.|Bạn cư xử khéo léo, giỏi đoán ý người khác và sẵn lòng đỡ họ một tay.|You take things to heart, avoid conflict and crave approval.|Vì quá nhạy cảm, bạn thường né những chuyện dễ gây bất hòa và rất cần người khác công nhận mình.
3|Communicator|Người giỏi giao tiếp|You put fresh ideas across with wit.|Bạn có nhiều ý tưởng mới, biết cách nói cho người khác hiểu ý mình, lại hay pha trò rất có duyên.|You take on too much, finish little and joke your way out of trouble.|Bạn hay ôm đồm nên việc nào cũng làm qua loa cho xong. Gặp chuyện khó, bạn thường pha trò một câu rồi lảng sang chuyện khác.
4|Builder|Người xây nền|You’re organised and reliable, with patience for fine detail.|Việc lớn việc nhỏ bạn đều làm kỹ lưỡng, đâu ra đó nên ai giao việc cho bạn cũng yên tâm.|You’re set in your ways and take on too much work.|Bạn hay cứng nhắc, chậm thay đổi và thường làm việc quá sức.
5|Explorer|Người khám phá|You’re curious, welcome change and adapt quickly.|Tính bạn ham tìm hiểu nên chẳng ngại thay đổi, tới chỗ lạ cũng mau quen.|You’re restless, erratic and prone to excess.|Bạn hay bồn chồn, làm việc lúc thế này lúc thế khác, có khi còn đi quá đà.
6|Caretaker|Người chăm sóc|Your family can count on you to make home feel warm.|Ở nhà hay ở chỗ làm, bạn đều lo tròn phần việc của mình và biết để ý xem ai cần giúp đỡ.|You take over in the name of care, then play the martyr.|Có khi bạn lo cho người ta đến mức chuyện gì cũng muốn quyết giùm, rồi lại tủi thân vì đã hy sinh quá nhiều.
7|Seeker|Người tìm tòi|You dig into the details and value truth above all.|Bạn có tài phân tích cho ra ngọn ngành mọi chuyện và luôn coi trọng sự thật.|You’re reserved, sceptical and tend to learn the hard way.|Tính bạn khá kín đáo, ít gần gũi ai, lại hay nghi ngờ. Có những chuyện phải tự mình trả giá bạn mới thấm.
8|Achiever|Người làm lớn|You’re ambitious and good at managing people and money.|Bạn có nhiều tham vọng, giỏi xoay xở tiền bạc và biết dùng quyền mình có để lo liệu công việc.|You chase status, speak bluntly and work too much.|Bạn coi trọng địa vị, ăn nói có phần thẳng thừng. Đã mải làm là bạn quên cả nghỉ ngơi.
9|Humanitarian|Người vì cộng đồng|You’re generous, idealistic and see the big picture.|Bạn sống có lý tưởng, có tầm nhìn rộng và hào phóng với mọi người.|You preach, overstep the mark and struggle to let go.|Bạn hay lên giọng dạy đời, đôi khi xen quá sâu vào chuyện của người khác. Đến lúc cần dứt khoát cho xong một chuyện, bạn lại lúng túng.
11|Intuitive (master 11)|Người giàu trực giác (11)|You’re intuitive and inspire others to act.|Bạn tinh ý, chuyện nhỏ mấy cũng dễ nhận ra. Nghe bạn nói, người khác thường có thêm hứng thú để bắt tay vào làm.|Under stress, you often show only the traits of a 2.|Bạn dễ căng thẳng, lại hay mắc những cái tật của người mang số 2 là quá nhạy cảm và ngại va chạm.
22|Master builder (22)|Người kiến tạo (22)|You turn big ideas into things people can use.|Bạn có tài nghĩ ra những việc lớn rồi làm nên những công trình có ích cho mọi người.|Your own standards overwhelm you, so you often end up acting like a 4.|Có lúc bạn đòi hỏi ở mình nhiều quá, mới nghĩ tới những việc phải làm đã thấy ngợp. Bởi vậy, bạn thường chỉ làm được đến mức của người mang số 4.
33|Master teacher (33)|Người thầy (33)|When you care about someone, you pitch in.|Đã thương ai, thấy người ta cần gì là bạn xắn tay vào giúp ngay.|You neglect yourself and often act like a 6.|Bạn mải lo cho người khác đến quên cả mình, thành thử thường chỉ làm được đến mức của người mang số 6.
`;
export const NUMBERS: Record<number, NumberText> = Object.fromEntries(RAW.trim().split('\n').map((r) => {
  const [n, a, b, c, d, e, f] = r.split('|') as string[];
  return [Number(n), { title: [a!, b!], good: [c!, d!], bad: [e!, f!] }];
}));

export const PERSONAL_YEARS: Record<number, T> = {
  1: ['Something new starts, possibly on your own. Results may take a while.', 'Năm này bạn nên bắt tay vào việc mới, dù có khi phải tự làm lấy một mình. Những việc bạn khởi sự trong năm phải đợi ít lâu mới thấy kết quả.'],
  2: ['Much depends on others in a year like this. Patience helps. Pushing too hard can backfire.', 'Việc gì trong năm này cũng tiến triển khá chậm. Chuyện có thành hay không phần lớn tùy vào cách bạn cư xử với người ta. Bạn chịu khó chờ một chút, thúc ép quá dễ hỏng chuyện.'],
  3: ['It’s a year of fun and fresh ideas. You may also overspend and spread yourself too thin.', 'Năm này bạn gặp gỡ nhiều người, nghĩ ra lắm ý hay. Bạn dễ vung tay quá trán, lại hay ôm một lúc nhiều việc quá nên khó chú tâm vào việc nào cho lâu.'],
  4: ['The work you put in is tiring, but it lays the foundations for later.', 'Bạn phải làm lụng khá vất vả trong năm này. Bù lại, về sau bạn có thể dựa vào những gì mình gây dựng được trong năm.'],
  5: ['Change and travel help you out of a rut. Lasting commitments are trickier.', 'Năm này có nhiều thay đổi, bạn lại hay đi đây đi đó. Đây là dịp tốt để bạn thử làm khác mọi khi, còn tính chuyện gắn bó lâu dài thì chưa thuận lắm.'],
  6: ['Family duties bring real warmth, but they weigh on you if you can’t say no.', 'Năm này bạn phải gánh vác khá nhiều việc trong nhà. Bạn vui lòng lo cho người thân, chỉ ngại ai nhờ gì bạn cũng nhận rồi làm không xuể.'],
  7: ['It’s a year for study, rest and reflection. Money may be slow.', 'Năm này bạn nên dành thời giờ học thêm và nghỉ ngơi. Muốn kiếm ra tiền, bạn phải chịu khó đợi thêm ít lâu.'],
  8: ['This year brings the financial results of past choices into view, debts included.', 'Năm này bạn thấy rõ nhất công sức bấy lâu của mình đáng giá bao nhiêu, nhất là khi tính ra tiền. Mấy món nợ cũ cũng đến lúc phải tính cho xong.'],
  9: ['Some things come to an end. Letting go can hurt, even when it’s time.', 'Có những chuyện trong năm này dù xót lòng, bạn vẫn phải cho qua. Đợi khi nào thôi vương vấn chuyện cũ, bạn hãy tính chuyện mới.'],
};
export const CHALLENGES: Record<number, T> = {
  0: ['no single test; you choose which weakness to work on', 'không có thử thách cố định, bạn tự chọn điểm yếu để sửa'],
  1: ['standing your ground without steamrolling others', 'giữ lập trường mà không lấn át'], 2: ['taking things to heart and worrying what others think', 'quá nhạy cảm, sợ người khác đánh giá'],
  3: ['speaking up without putting yourself down', 'dám thể hiện, bớt tự chê'], 4: ['staying disciplined without becoming rigid', 'kỷ luật, hoặc cứng nhắc quá'],
  5: ['freedom without running away', 'tự do mà không bỏ chạy'], 6: ['expecting perfection in love and family life', 'cầu toàn trong tình cảm, gia đình'],
  7: ['trusting others and letting them in', 'tin người, bớt cô lập'], 8: ['giving money and power too much weight', 'quá coi trọng tiền bạc và quyền lực'],
};
export const GRID_LINES: Record<string, { full: T; empty: T }> = {
  '123': { full: ['Planning: thinks things through', 'Kế hoạch: tính trước tính sau'], empty: ['', ''] },
  '456': { full: ['Willpower: hard to knock off course', 'Ý chí: khó bị lung lay'], empty: ['Frustration: high hopes in others lead to disappointment', 'Hay hụt hẫng vì kỳ vọng nhiều ở người khác'] },
  '789': { full: ['Activity: acts on ideas', 'Hoạt động: nghĩ là làm'], empty: ['Hesitation: good ideas stay in the drawer', 'Trì hoãn: ý hay mà để đó'] },
  '147': { full: ['Practical: good with your hands, sometimes too materialistic', 'Thực tế: khéo tay, coi chừng thực dụng'], empty: ['', ''] },
  '258': { full: ['Emotional balance: sensitive and expressive', 'Cảm xúc cân bằng: nhạy và biết thể hiện'], empty: ['Hides or misreads feelings', 'Giấu hoặc hiểu nhầm cảm xúc'] },
  '369': { full: ['Intellect: a good memory and plenty of ideas', 'Trí tuệ: nhớ tốt, nhiều ý'], empty: ['You rely on notes and routines to remember', 'Muốn nhớ lâu, nên tập thói quen ghi chép'] },
  '159': { full: ['Determination: sees things through, sometimes to a fault', 'Quyết tâm: làm tới cùng, đôi khi cố chấp'], empty: ['Drifts without a deadline', 'Không có hạn chót thì dễ lơ là'] },
  '357': { full: ['Empathy: experience gives you insight into others', 'Thấu cảm: sâu sắc nhờ từng trải'], empty: ['Scepticism: wants proof for everything', 'Hoài nghi: cái gì cũng đòi bằng chứng'] },
};
