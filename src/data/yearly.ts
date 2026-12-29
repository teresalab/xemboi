import type { T } from '../i18n';
import type { PalaceName } from '../lib/tuvi';
import type { Traveller } from '../lib/yearly';
import type { Tone } from '../ui/dom';

/** Name of a year by its leading palace. */
export const YEAR_NAME: Record<PalaceName, T> = {
  'Mệnh': ['A year about you', 'Năm của chính bạn'], 'Phụ mẫu': ['A year of elders and bosses', 'Năm của bề trên'], 'Phúc đức': ['A year to rest your mind', 'Năm dưỡng tâm'],
  'Điền trạch': ['A year about home', 'Năm của nhà cửa'], 'Quan lộc': ['A year of work', 'Năm của sự nghiệp'], 'Nô bộc': ['A year of friends', 'Năm của bạn bè'],
  'Thiên di': ['A year on the road', 'Năm của những chuyến đi'], 'Tật ách': ['A year to pace yourself', 'Năm biết giữ sức'], 'Tài bạch': ['A year of money', 'Năm của tiền bạc'],
  'Tử tức': ['A year of new growth', 'Năm gieo hạt'], 'Phu thê': ['A year for two', 'Năm của chuyện đôi lứa'], 'Huynh đệ': ['A year of siblings', 'Năm của anh em'],
};

/** Opening line of the year: tone of the leading palace, then of the year's place in the decade. */
export const YEAR_LEAD: Record<Tone, T> = {
  good: ['The wind is behind you this year. What you prepared earlier starts to move.', 'Năm này nhìn chung bạn khá thuận lợi. Mấy việc bạn lo liệu từ trước nay bắt đầu có kết quả.'],
  mixed: ['This year gives with one hand and tests you with the other. The order you do things in matters.', 'Năm này có việc bạn làm dễ như chơi, có việc lại trầy trật. Bạn phải khéo sắp xếp việc nào làm trước, việc nào làm sau thì mới đỡ vất vả.'],
  hard: ['This year asks for patience. Hold what you have, choose fewer things and finish them.', 'Năm này bạn phải kiên nhẫn hơn mọi khi. Những gì đang có, bạn nên giữ cho chắc, việc mới chỉ nên nhận chừng nào làm xuể.'],
};

export const TRAVELLER_TEXT: Record<Traveller, { good: boolean; text: T }> = {
  'Lộc tồn': { good: true, text: ['Money and support gather here.', 'Bạn có lộc tiền bạc, lại được người ta giúp đỡ.'] },
  'Thiên mã': { good: true, text: ['Things speed up: trips, moves, quick replies.', 'Bạn hay phải đi lại, có khi còn đổi chỗ ở hoặc chỗ làm. Tin tức mong ngóng cũng sớm có.'] },
  'Hồng loan': { good: true, text: ['Happy news, a wedding or someone new.', 'Chuyện cưới hỏi dễ có tin vui, hoặc bạn có thể gặp được người mới.'] },
  'Đào hoa': { good: true, text: ['You attract attention, welcome or not.', 'Bạn được nhiều người để ý, thích thì có thích, đôi lúc cũng thấy phiền.'] },
  'Thái tuế': { good: false, text: ['Rules, papers and arguments ask for care.', 'Giấy tờ gì bạn cũng nên coi kỹ, làm đúng lệ và tránh đôi co với người khác.'] },
  'Kình dương': { good: false, text: ['Sharp edges: haste makes trouble.', 'Bạn dễ va chạm với người khác vì nóng vội, nhất là lúc chạy xe hay cãi nhau.'] },
  'Đà la': { good: false, text: ['Delays and tangles. Leave extra time.', 'Công việc hay gặp trục trặc, nên bạn hẹn ai cũng nhớ trừ hao vài ngày.'] },
  'Tang môn': { good: false, text: ['A heavier mood, or a farewell.', 'Bạn khó vui được như mọi khi, có khi còn phải chia tay một người.'] },
  'Bạch hổ': { good: false, text: ['Pressure and quick tempers.', 'Ai nấy đều có chuyện phải lo nên dễ nổi nóng với nhau.'] },
  'Thiên khốc': { good: false, text: ['Small sorrows. Talk to someone.', 'Có chuyện buồn dù nhỏ, bạn cũng nên tìm người tâm sự.'] },
  'Thiên hư': { good: false, text: ['Expect less from promises.', 'Người ta hứa gì, bạn cũng đừng vội tin hết.'] },
};

/** What a month is like when it falls in each palace: good, mixed, hard. */
const ROWS = `
Mệnh|You feel like yourself again and people notice. Start the thing with your name on it.|Tháng này bạn khỏe khoắn trở lại, ai gặp cũng nhận ra. Có việc gì bạn định đứng tên hoặc tự mình cáng đáng thì đây là lúc nên bắt đầu.
|You want to change something about yourself. Change one thing and give it the whole month.|Bạn muốn thay đổi đôi chút trong tháng này. Thử chọn lấy một việc rồi làm theo nếp mới suốt tháng xem sao.
|Your energy dips and small remarks sting. Keep decisions about yourself for next month.|Tháng này bạn hay mệt, ai nói gì cũng dễ chạnh lòng. Chuyện lớn của riêng mình, bạn nên để sang tháng hãy quyết.
Phụ mẫu|A parent, teacher or boss speaks up for you. It is a good month to ask for a signature.|Tháng này có người lớn, thầy cô hoặc cấp trên nói giúp nên bạn xin chữ ký hay trình việc gì lên cũng dễ được duyệt.
|Elders give advice you did not ask for, and half of it is useful. Find out which half.|Bạn chưa kịp hỏi, người lớn đã góp ý cả chục điều. Nghe kỹ thì cũng có đến một nửa đáng để bạn làm theo.
|You and someone above you see things differently. Say it in private and keep it short.|Bạn với người trên không cùng ý kiến. Nếu cần phân trần, bạn nên gặp riêng và nói gọn những ý chính.
Phúc đức|Sleep comes easily and good luck feels quiet. Visit family, light incense, do little.|Tháng này bạn ngủ ngon, lại gặp may cả trong những chuyện chẳng trông mong gì. Bạn nên bớt việc, dành ít hôm về thăm nhà, thắp nhang cho ông bà.
|Your mind wanders between plans and memories. Write things down before you act.|Đang tính chuyện sắp tới, bạn lại nghĩ lan man sang chuyện cũ. Muốn làm việc gì, bạn nên ghi ra giấy cho rõ rồi hãy bắt tay vào.
|You worry more than the facts deserve. Go outside every day and call an old friend.|Chuyện chưa đến nỗi nào mà bạn đã lo xa. Mỗi ngày bạn nên ra ngoài một lát, gọi điện hỏi thăm một người bạn cũ.
Điền trạch|Good for repairs, moving, buying things that last. Home feels lighter afterwards.|Tháng này bạn sửa nhà, dọn sang chỗ mới hay sắm đồ dùng lâu dài đều thuận. Lo xong mấy việc ấy, bạn ở nhà cũng thấy dễ chịu hơn.
|The house wants money and attention at once. Fix what leaks before what is ugly.|Chuyện nhà cửa tháng này tốn của bạn khá nhiều công sức và tiền bạc. Mái dột thì lo sửa trước, chuyện sơn phết để sau cũng được.
|Papers, neighbours or a broken pipe will test you. Do not sign a lease or a deed in a rush.|Tháng này bạn dễ bực mình vì chuyện giấy tờ, chuyện hàng xóm, có khi chỉ vì cái ống nước hư. Riêng hợp đồng nhà đất, bạn đừng vội ký.
Quan lộc|Your work gets seen. Show results, ask for the role or send that application.|Tháng này người ta đã để ý đến thành quả của bạn. Nếu muốn xin đảm nhận công việc mới hay nộp hồ sơ xin việc, bạn nhớ cho họ xem những gì mình đã làm được.
|More work arrives along with more trust. Agree on what comes off your plate.|Người ta tin bạn nên giao thêm việc. Mỗi lần nhận thêm một việc, bạn nên xin chuyển bớt một việc cũ cho người khác.
|Deadlines collide and blame looks for an owner. Keep messages in writing.|Nhiều việc đến hạn cùng một lúc, lỡ có sai sót lại chẳng ai chịu nhận. Bạn nên bàn việc qua tin nhắn để sau này còn có cái đối chiếu.
Nô bộc|A friend or colleague opens a door. Say yes to an invitation you would normally skip.|Tháng này bạn có cơ hội làm ăn hoặc làm việc mới nhờ bạn bè hay đồng nghiệp giới thiệu. Có lời mời nào mọi khi bạn hay từ chối, lần này thử nhận xem sao.
|Plenty of company, not all of it useful. Notice who stays to clean up.|Bạn bè đông, đến lúc cần người phụ một tay mới biết nhờ được mấy ai. Bạn để ý xem tan tiệc rồi ai còn ở lại dọn dẹp.
|Someone lets you down or borrows too easily. Lend only what you can forget.|Có người làm bạn thất vọng, cũng có người mở miệng là mượn tiền. Bạn chỉ nên cho mượn một khoản vừa đủ để lỡ họ quên trả, mình vẫn bỏ qua được.
Thiên di|Luck is outside. Travel, meet clients, change the scenery.|Tháng này bạn ra ngoài nhiều sẽ gặp may hơn ngồi nhà. Có chuyến đi xa hay hẹn gặp khách thì nên nhận.
|You are on the move a lot. The trip is worth it if you know why you are going.|Bạn phải đi lại khá nhiều trong tháng này. Trước mỗi chuyến, bạn nên tính xem cần giải quyết việc gì cho đáng công.
|Journeys drag on and plans slip. Leave early, bring a spare charger and some patience.|Tháng này bạn đi đâu cũng dễ trễ, có khi phải đổi cả lịch trình. Bạn nhớ đi sớm, đem theo sạc dự phòng, lỡ phải chờ lâu cũng đừng sốt ruột.
Tật ách|An old problem finally loosens. Clear it while you have the strength.|Chuyện làm bạn vướng bận bấy lâu nay đã có cách giải quyết. Nhân lúc còn khỏe, bạn nên lo cho xong.
|Your body keeps the score of the last few months. Sleep first, then plan.|Mấy tháng liền làm quá sức, đến giờ bạn mới thấm mệt. Bạn nên ngủ cho đủ giấc rồi hãy tính chuyện làm thêm.
|Tired and tense, and it shows. Cancel something without feeling guilty.|Tháng này bạn mệt mỏi, căng thẳng đến nỗi ai gặp cũng nhận ra. Bạn bớt đi một việc, chẳng có gì phải áy náy cả.
Tài bạch|Money comes in, perhaps from more than one place. Put some away the same day.|Tháng này bạn có tiền về, có khi từ mấy nguồn liền. Nhận được hôm nào, bạn nên để dành một ít ngay hôm đó.
|In and out at the same speed. Look at the small regular payments first.|Bạn vừa có tiền đã tiêu gần hết. Muốn biết tiền đi đâu, bạn thử cộng mấy khoản nhỏ tháng nào cũng phải trả xem.
|A bill you forgot, or a deal that looks too good. Sleep on every purchase.|Có thể bạn quên trả một hóa đơn hoặc gặp người chào bán món đồ rẻ đến khó tin. Có muốn mua mấy, bạn cũng nên để sáng mai hãy quyết.
Tử tức|Children bring good news, or a project of yours starts to walk by itself.|Bạn có tin vui về con cái, hoặc việc bạn gây dựng nay đã đâu vào đấy, không cần bạn trông nom suốt ngày.
|New ideas need feeding. Pick the one you would still like in winter.|Bạn đang có mấy ý tưởng mới. Bạn thử nghĩ xem đến cuối năm mình vẫn còn hào hứng với ý tưởng nào thì chọn ý tưởng đó để theo đuổi.
|A child or a project will not listen. Give it space and hold the line on one rule.|Tháng này con trẻ trong nhà hay làm trái ý bạn, công việc cũng có thể không như bạn tính. Bạn nên du di đôi chút, chỉ giữ cho nghiêm một điều quan trọng nhất.
Phu thê|Warm month for two: a date, a promise, a proper talk. Single people meet someone.|Tháng này hai người rất tâm đầu ý hợp. Nhân một buổi hẹn hò, bạn có thể ngồi lại bàn chuyện lâu dài với người ta. Nếu còn độc thân, bạn dễ gặp người mới.
|Close one day, distant the next. Ask what the other person is tired of.|Hai người hôm nay còn quấn quýt, hôm sau đã thấy xa cách. Bạn thử hỏi xem người kia có chuyện gì mệt lòng.
|Old arguments want another round. Decide what you need before you speak.|Hai người dễ cãi nhau lần nữa vì chuyện cũ. Trước khi nhắc lại, bạn nên nghĩ cho rõ mình muốn người kia làm gì.
Huynh đệ|A brother, sister or close friend is a real help. Do something together.|Tháng này bạn được anh chị em hoặc bạn thân giúp đỡ rất nhiều. Có việc gì định làm chung, bạn nên rủ họ cùng làm ngay trong tháng.
|You are asked to take sides. Offer dinner instead.|Hai bên đều muốn bạn bênh mình. Bạn thử mời cả hai ngồi ăn chung một bữa cơm xem sao.
|Money and siblings do not mix well now. Keep the talk, skip the loan.|Tháng này anh em dễ mất lòng nhau vì tiền bạc. Gặp nhau trò chuyện cho vui, bạn nên tránh chuyện vay mượn.
`.trim().split('\n').map((l) => l.split('|'));
export const MONTH_TEXT = Object.fromEntries(Array.from({ length: ROWS.length / 3 }, (_, i) => {
  const [g, m, b] = ROWS.slice(i * 3, i * 3 + 3).map((r): T => [r[1]!, r[2]!]);
  return [ROWS[i * 3]![0]!, { good: g!, mixed: m!, hard: b! }];
})) as Record<PalaceName, Record<Tone, T>>;

export const ASPECTS: readonly { palace: PalaceName; name: T; text: Record<Tone, T> }[] = [
  { palace: 'Tài bạch', name: ['Money', 'Tiền bạc'], text: {
    good: ['Income has room to grow, and a second source may appear. Decide in advance how much you will keep.', 'Năm này bạn có thể kiếm được nhiều tiền hơn, có khi còn có thêm một nguồn thu. Bạn nên tính trước xem mỗi tháng sẽ để dành bao nhiêu.'],
    mixed: ['Enough comes in, and something always comes up. A simple budget earns more than a clever investment.', 'Bạn kiếm đủ tiền, chỉ ngặt nỗi hết khoản này lại đến khoản khác phải chi. Năm này chịu khó ghi sổ chi tiêu có khi còn lợi hơn bỏ tiền vào một mối đầu tư nghe rất hay.'],
    hard: ['Money is tight or slips away. Clear debts first and stay away from anything that promises fast profit.', 'Năm này bạn hơi túng thiếu hoặc hay phải chi những khoản ngoài dự tính. Bạn nên lo trả nợ trước, ai rủ bỏ vốn kiếm lời nhanh thì tránh.'] } },
  { palace: 'Quan lộc', name: ['Work', 'Công việc'], text: {
    good: ['A good year to step up: a new role, a bigger client, an exam. People back you.', 'Năm này bạn có dịp tiến xa hơn trong công việc, có thể được giao trọng trách mới hoặc có thêm khách hàng lớn hơn. Nếu định đi thi, bạn cũng gặp thuận lợi. Có người sẵn lòng ủng hộ bạn.'],
    mixed: ['Plenty to do, uneven thanks. Choose the task that will still matter next year.', 'Bạn làm nhiều mà đôi khi chẳng mấy ai biết đến công sức của bạn. Năm này bạn nên dành sức cho những việc sang năm vẫn còn có ích.'],
    hard: ['Work pushes back: slow approvals, changing bosses, extra load. Keep learning and do not quit in anger.', 'Năm này công việc dễ gặp trở ngại, khi phải chờ duyệt quá lâu, khi đổi sếp hoặc bị giao thêm việc. Bạn nên tranh thủ học thêm, có giận mấy cũng đừng nghỉ ngang.'] } },
  { palace: 'Phu thê', name: ['Love', 'Tình cảm'], text: {
    good: ['Warmth comes easily. Couples can plan something big, single people meet someone worth a second date.', 'Năm này chuyện tình cảm của bạn khá êm ấm. Nếu đã có đôi, hai người có thể tính chuyện lâu dài. Còn độc thân thì bạn dễ gặp người khiến mình mới hẹn một lần đã muốn gặp lần nữa.'],
    mixed: ['Good days and silent days. Time together helps more than gifts.', 'Hai người có hôm nói cười rôm rả, có hôm chẳng ai buồn mở miệng. Bạn nên dành thêm thời gian ở bên người ấy, được vậy còn quý hơn mua quà.'],
    hard: ['Misunderstandings pile up quickly. Speak early and softly, and do not let a third person carry messages.', 'Hai người dễ hiểu lầm nhau hết chuyện này đến chuyện khác. Có gì bạn nên lựa lời nói sớm với người ấy, đừng nhờ ai chuyển lời giùm.'] } },
  { palace: 'Tật ách', name: ['Energy', 'Sức lực'], text: {
    good: ['You recover well and old worries lose weight. A good year to build a habit.', 'Năm này bạn mau lại sức, cũng dần thấy nhẹ lòng về mấy chuyện trước kia hay lo nghĩ. Đây là dịp thuận lợi để bạn tập một thói quen tốt.'],
    mixed: ['Fine as long as you rest on time. You tend to notice too late.', 'Sức khỏe của bạn năm này khá ổn, miễn là bạn biết nghỉ đúng lúc. Bạn hay làm đến khi mệt rã rời mới chịu nghỉ.'],
    hard: ['You run low sooner than you expect. Guard your sleep and leave gaps in the calendar.', 'Năm này bạn mau đuối sức hơn mình tưởng. Bạn nhớ ngủ cho đủ giấc, đừng xếp việc kín cả ngày.'] } },
];

/** The two masters comment on the year: the white goat by tone, the black goat by leading palace. */
export const DUC_SAYS: Record<Tone, T> = {
  good: ['A fine year, my child. Do not spend it all explaining to people why it is fine.', 'Năm tốt đó con. Lo mà làm, đừng dành cả năm đi khoe là năm này tốt.'],
  mixed: ['Some sun, some rain. Carry an umbrella and stop asking me which day.', 'Có nắng có mưa. Con cứ mang theo cây dù, đừng hỏi thầy mưa ngày nào.'],
  hard: ['Not your easiest year, and I would rather tell you now. Eat well, spend less, and come back at Tết.', 'Năm này hơi vất vả, thầy nói trước cho con biết. Con ăn uống cho đàng hoàng, bớt tiêu pha, Tết ghé lại thầy.'],
};
export const THANH_SAYS: Record<PalaceName, T> = {
  'Mệnh': ['You will want to become a new person by the third of January. Start with waking up.', 'Mùng 3 là con đòi làm con người mới rồi. Trước mắt dậy sớm được một bữa đi đã.'],
  'Phụ mẫu': ['Your boss will say “just a quick question”. Cancel dinner.', 'Sếp mà nhắn “hỏi nhanh xíu” thì con hủy luôn bữa tối đi là vừa.'],
  'Phúc đức': ['You promise to meditate. Ten minutes in, you are choosing curtains.', 'Con hứa với thầy mỗi ngày ngồi thiền mười phút. Mới tới phút thứ ba, con đã lựa xong bộ rèm cửa trên mạng.'],
  'Điền trạch': ['You only meant to replace a light bulb. Good luck with the new kitchen.', 'Con chỉ định thay cái bóng đèn thôi mà. Chúc mừng căn bếp mới.'],
  'Quan lộc': ['You will get more responsibility. The money is checking its diary.', 'Sếp giao thêm việc cho con từ tháng Giêng. Thầy lật hết cuốn lịch rồi, chưa thấy tháng nào tăng lương.'],
  'Nô bộc': ['The friend who owes you money will post holiday photos. Breathe.', 'Đứa bạn mượn tiền con sắp đăng hình đi du lịch. Hít thở đều nha con.'],
  'Thiên di': ['You will travel a lot. The suitcase stays unpacked until December.', 'Năm này con đi nhiều lắm. Cái vali chắc tới tháng Chạp mới dọn xong.'],
  'Tật ách': ['The gym misses you. Its direct debit does not.', 'Thầy coi rồi, năm này con với phòng tập ít có duyên gặp mặt. Tiền trong thẻ con thì tháng nào cũng tới đó.'],
  'Tài bạch': ['Money is coming. So is the double-day sale.', 'Tiền sắp tới rồi. Ngày sale 7/7, 8/8 cũng sắp tới luôn.'],
  'Tử tức': ['A child or a side project will wake you at three in the morning. Feed it.', 'Ba giờ sáng sẽ có đứa nhỏ hoặc cái dự án gọi con dậy. Dậy cho ăn đi con.'],
  'Phu thê': ['When they say “do what you like”, do not do what you like.', 'Người ta nói “muốn làm gì thì làm” thì con đừng có làm thiệt.'],
  'Huynh đệ': ['Your brother will borrow the car for one hour. Plan your week on foot.', 'Anh em mượn xe đúng một tiếng thôi. Tuần đó con tập đi bộ.'],
};
/** What to do with the best month and the hardest one. */
export const YEAR_TODO: Record<Tone, T> = {
  good: ['Put the biggest plan of the year into the best month, and book it now.', 'Bạn nên chọn tháng đẹp nhất để làm việc lớn nhất trong năm rồi ghi ngay vào lịch từ bây giờ.'],
  mixed: ['Do the important things in the tall months. Use the short ones to rest and repair.', 'Trên biểu đồ, tháng nào có cột cao, bạn nên dành để làm việc quan trọng. Những tháng có cột thấp, bạn nên nghỉ ngơi và lo việc sửa sang.'],
  hard: ['Keep one thing you will finish this year, and drop two you will not.', 'Bạn chọn lấy một việc mình chắc làm xong trong năm, rồi bỏ bớt hai việc đã biết trước là làm không kịp.'],
};
