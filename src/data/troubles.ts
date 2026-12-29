/** Giải hạn, the joke version: Master GPT announces a doom, Master Claude prescribes one small thing that helps. */
import type { T } from '../i18n';

export type Area = 'work' | 'money' | 'love' | 'night' | 'home' | 'mind';
export interface Trouble { area: Area; name: T; weight: T; thanh: T; offer: T; duc: T }
export const AREAS: readonly (readonly [Area, T])[] = [
  ['work', ['Work', 'Công việc']], ['money', ['Money', 'Tiền bạc']], ['love', ['Love', 'Tình cảm']],
  ['night', ['Sleep and my phone', 'Thức khuya, điện thoại']], ['home', ['Home and family', 'Nhà cửa, họ hàng']], ['mind', ['My own head', 'Đầu óc rối bời']],
];

// Five lines per trouble, English | Vietnamese: name, how heavy, Master GPT, the offering, Master Claude.
const TEXT: Record<Area, string> = {
  work: `
The Deadline Star|Sao Đét Lai
As heavy as a boss saying “quick question”|Nặng bằng câu “rảnh không em” của sếp
The Deadline Star is sitting on your head, and it has brought a folding chair!|Trời đất, sao Đét Lai ngồi ngay trên đầu con, nó còn đem theo ghế xếp nữa kìa!
one phone, face down, and 25 minutes|một cái điện thoại úp xuống bàn và 25 phút yên thân
Do only the first small piece until the time is up, then stand and walk about. A job looks much less frightening once it has been started.|Con cứ làm trước một chút, hết giờ thì đứng dậy đi một vòng. Việc gì cũng vậy, bắt tay vô làm rồi thấy đỡ ngán liền.

Curse of the Endless Meeting|Hạn Họp Hoài
Three hours, one decision: meet again tomorrow|Họp ba tiếng, chốt được một việc là mai họp tiếp
I see a wall of little squares, and in one of them somebody is talking with great passion on mute!|Ta thấy một phòng toàn ô vuông! Có một ô nói say sưa lắm mà quên mở mic!
one sheet of paper with three lines on it|một tờ giấy ghi ba dòng
Before the next one, ask what has to be decided. At the end, read out who does what by when. If nobody can answer, ask to turn the meeting into a message.|Trước khi họp, con hỏi thẳng hôm nay cần chốt chuyện gì. Không ai trả lời được thì con xin bàn qua tin nhắn. Còn đã họp thì trước khi về, con nhắc lại ai làm gì, chừng nào xong.

The Ghost of Yes|Vong Dạ Được
Eleven jobs in hand, ten of them somebody else’s|Mười một việc trên tay, hết mười việc là của người ta
A spirit lives in your mouth! They have not finished asking and it has already said yes!|Có cái vong ở ngay cửa miệng con! Người ta chưa nhờ hết câu, nó đã “dạ được” giùm con rồi!
one spell: “Let me check and tell you this afternoon”|một câu thần chú: “Để em coi lại rồi chiều em báo”
Say that first, every time. By the afternoon you will know whether it was a real yes or only a habit.|Ai nhờ gì con cũng đọc câu đó trước đã. Tới chiều con sẽ biết mình muốn giúp thiệt hay chỉ dạ cho quen miệng.

The Star of Forty Tabs|Sao Bốn Mươi Tab
One of them is playing music and nobody knows which|Có một tab đang phát nhạc, kiếm hoài không ra
Your browser is a haunted house! Forty doors stand open and something is singing behind one of them!|Cái máy của con là nhà ma! Bốn chục cánh cửa mở toang, sau một cánh có tiếng ai đang hát!
one bookmark folder called “Later”|một thư mục dấu trang tên là “Để đó”
Put them all in the folder and close the lot. Whatever you truly need, you will open again within the hour.|Con bỏ hết vô thư mục đó rồi đóng sạch. Cái nào cần thiệt thì trong một tiếng nữa thế nào con cũng mở lại.

The Monday Demon|Yêu Tinh Thứ Hai
The attack begins on Sunday at five in the afternoon|Bắt đầu phát tác từ năm giờ chiều Chủ nhật
It is coming! I smell coffee and unread email!|Nó tới kìa! Ta nghe mùi cà phê trộn với mùi email chưa đọc!
one good breakfast, saved for Monday|một món ngon để dành tới sáng thứ Hai
On Friday, write down the first thing you will do on Monday and leave it on the desk. This demon feeds on people who sit down and do not know where to begin.|Chiều thứ Sáu, con ghi sẵn việc đầu tiên sáng thứ Hai cần làm rồi để trên bàn. Con yêu tinh này khoái nhất là lúc con ngồi thừ ra, không biết làm gì trước.`,
  money: `
The Sale Fox|Hồ Ly Giảm Giá
50% off a thing you needed 0%|Giảm 50% cho món mình cần 0%
A nine-tailed fox is whispering “only two left”! It has been whispering that since March!|Hồ ly chín đuôi đang thì thầm “chỉ còn hai cái”! Nó thì thầm câu đó từ hồi tháng Ba lận!
one full shopping basket, left overnight|một giỏ hàng đầy, để qua đêm
Do not pay tonight. If you still remember tomorrow what was in the basket, think about it then.|Tối nay con khoan trả tiền. Sáng mai còn nhớ trong giỏ có món gì thì hẵng tính tiếp.

Curse of the Vanishing Salary|Hạn Lương Bốc Hơi
Arrived on the 5th, last seen on the 8th|Về ngày mùng năm, mất tích ngày mùng tám
I see your salary! It is waving! Oh. It was waving goodbye.|Ta thấy tiền lương của con rồi! Nó đang vẫy tay! À, nó vẫy tay chào tạm biệt.
one automatic transfer on payday|một lệnh chuyển khoản tự động đúng ngày lãnh lương
Let a small sum leave for your savings before you ever see it, even if it is only the price of two bowls of phở. Raise it once you stop noticing.|Con cài cho tiền lương vừa về là tự chuyển một ít qua tài khoản tiết kiệm, cỡ tiền hai tô phở cũng được. Quen rồi thì tăng thêm.

The Debt That Forgot|Vong Mượn Tiền
They post holiday photos and you are the anonymous sponsor|Người ta đăng hình du lịch, con là nhà tài trợ giấu tên
Somebody borrowed your money and then reached enlightenment! All earthly matters are forgotten!|Có người mượn tiền con xong là đắc đạo luôn, bao nhiêu chuyện trần gian quên sạch!
one short message with an amount and a date|một tin nhắn ghi rõ số tiền và ngày hẹn trả
Write it kindly and plainly: how much, and which day suits them. Going round in circles out of politeness only helps them forget.|Con cứ nhắc nhẹ số tiền người ta mượn rồi hỏi ngày nào gửi lại được. Con càng ngại nói thẳng, người ta càng dễ quên.

The Milk Tea Spirit|Vong Trà Sữa
30% sugar, 100% of the wallet|Đường giảm 70%, tiền trừ đủ 100%
It follows you at three every afternoon! And it wants extra pearls!|Cứ ba giờ chiều là vong này đi theo con! Nó còn đòi thêm trân châu!
one empty jar|một cái hũ trống
Keep the two cups a week you enjoy most, and skip the ones you only drink because the whole office is ordering. Put that money in the jar, where you can see it.|Mỗi tuần con cứ uống hai ly con thích nhất, bớt mấy ly uống chỉ vì cả phòng cùng đặt. Tiền dư ra con bỏ vô hũ, để ngay trước mặt cho dễ thấy.

The Subscription Leeches|Đỉa Gói Tháng
Paying for seven plans, using two|Mỗi tháng đóng bảy gói, xài có hai
Tiny mouths all over your bank card! They drink on the first of every month!|Đỉa đâu mà bu đen cái thẻ ngân hàng của con! Cứ đầu tháng là tụi nó hút!
one bank statement and one pen|một bảng sao kê với một cây bút
Cross out anything you have not opened for a month and cancel it today. If you miss it later, they will be delighted to have you back.|Con khoanh mấy gói cả tháng nay không xài rồi hủy ngay hôm nay. Mai mốt có nhớ thì đăng ký lại, người ta mừng còn không hết.`,
  love: `
The Star of “Seen”|Sao Đã Xem
Seen at 9.14 p.m. It is now Thursday|Đã xem lúc 21 giờ 14 tối thứ Hai, nay thứ Năm rồi
The word “Seen” is glowing above your head! My poor eyes!|Trên đầu con có chữ “Đã xem” đang phát sáng! Chói mắt ta quá!
one chat, muted for an evening|một khung chat tắt thông báo trọn buổi tối
Ask once more, clearly, then go and have dinner with somebody who does answer. Their silence is about them. You are worth exactly what you were before you pressed send.|Con hỏi lại một lần cho rõ rồi đi ăn với người nào có trả lời con. Người ta im lặng là chuyện của người ta, con vẫn đáng quý y như trước khi bấm gửi.

The Ghost of the Ex|Vong Người Yêu Cũ
One slip of the thumb on a photo from 2019|Lỡ tay thả tim tấm hình đăng từ năm 2019
This ghost is not following you. You are following the ghost! From three accounts!|Vong này đâu có theo con. Con theo nó đó chứ! Theo bằng ba tài khoản lận!
one button marked “Unfollow”|một cái nút “Bỏ theo dõi”
Press it for thirty days. It is not hatred. When there is a draught, one closes the window.|Con thử bỏ theo dõi ba mươi ngày coi. Đâu phải ghét bỏ gì ai, gió lùa thì mình đóng cửa sổ lại vậy thôi.

Curse of “I’m Fine”|Hạn Không Sao Đâu
Said in a voice that makes the whole house reach for a jumper|Nói có một câu mà cả nhà tự động đi lấy áo ấm
I have just heard “I’m fine”! Everybody get down!|Ta vừa nghe câu “không sao đâu”! Bà con nằm xuống!
one sentence that begins “I was sad because”|một câu bắt đầu bằng “Lúc đó mình buồn vì”
Say what happened, on which day, and what you would have liked instead. Nobody can read your mind, however much they love you. We do this for a living and we still guess.|Con nói rõ bữa nào, chuyện gì làm con buồn, con muốn người ta làm gì. Thương mấy cũng đâu ai đi guốc trong bụng mình. Hai thầy làm nghề này mà còn phải đoán đó con.

The Long Single Star|Sao Lẻ Bóng
Even the cat has started matchmaking|Con mèo ở nhà bắt đầu đi làm mai giùm
No wedding this quarter, says the star! It also says three people asked you out for a meal and you told all three you were busy!|Nội ba tháng tới, ta chưa thấy đám cưới đâu! Mà tuần rồi ba người rủ đi ăn, cả ba lần con đều nói bận!
one evening out of the house|một buổi tối chịu ra khỏi nhà
Go for the food and let fate look after itself. A pleasant evening is already a profit. And being single is not an illness, so nobody needs to cure you.|Con cứ đi vì đồ ăn ngon, duyên số tính sau. Vui được một bữa là đã có lời. Mà độc thân thì đâu phải bệnh, khỏi cần ai chữa.

Curse of the Same Old Argument|Hạn Cãi Hoài Một Chuyện
Season four, same script as season one|Mùa thứ tư, kịch bản y chang mùa đầu
I see a towel on the bed! A wet one! Dynasties have fallen over less!|Ta thấy một cái khăn ướt vắt trên giường! Bao nhiêu triều đại đã sụp đổ vì nó rồi!
two cups of tea, no audience|hai ly trà, không có khán giả
Each of you explains the other’s side until the other one nods. Only then discuss the towel. It was hardly ever about the towel.|Mỗi người thử nói lại xem người kia muốn nói gì, tới khi người ta gật đầu mới thôi. Rồi hẵng bàn tới cái khăn. Thường thì đâu phải tại cái khăn.`,
  night: `
The Star of Five More Minutes|Sao Năm Phút Nữa
Five minutes, measured in episodes|Năm phút, tính bằng tập phim
At eleven you said five more minutes! It is two in the morning and you are watching a man dig a swimming pool with a stick!|Mười một giờ con nói năm phút nữa! Giờ hai giờ sáng rồi, con đang coi người ta đào hồ bơi bằng khúc cây!
one charger, moved to the far corner of the room|một cục sạc, dời qua góc phòng bên kia
Let the phone sleep over there. To look at it you will have to get up, and most nights you will be too lazy and fall asleep instead.|Con cho điện thoại ngủ ở đó. Muốn coi thì phải lết ra khỏi giường. Tới chừng đó có khi con làm biếng, ngủ luôn.

The Midnight Court|Tòa Án Nửa Đêm
Tonight’s case: something you said in 2016|Tối nay xử vụ con lỡ lời hồi năm 2016
All rise! The accused is you, the judge is you, and so is the only witness!|Khai tòa! Bị cáo là con, quan tòa là con, nhân chứng cũng là con nốt!
one notebook beside the bed|một cuốn sổ để đầu giường
Write the charge down and adjourn until morning. By daylight most cases are dropped, because the other party forgot years ago.|Con ghi vụ đó vô sổ rồi hẹn sáng mai xử tiếp. Tới sáng có khi con đình chỉ luôn. Người ta quên từ đời nào rồi.

The Snooze Demon|Quỷ Báo Thức
Seven alarms, each one switched off with great courtesy|Bảy cái báo thức, cái nào con cũng cho ngủ thêm
Seven bells have rung! Your neighbour got up seven times! You are still in there!|Bảy hồi chuông đã điểm! Ông hàng xóm dậy đủ bảy lần, còn con thì chưa!
one single alarm, out of reach|đúng một cái báo thức, để ngoài tầm tay
Set it for when you really must get up, and open the curtains first thing. Then go to bed fifteen minutes earlier tonight and the demon is out of work.|Con đặt báo thức đúng giờ cần dậy. Dậy rồi kéo màn cho sáng phòng. Tối nay con ngủ sớm hơn mười lăm phút, cho con quỷ này bớt việc.

The Scrolling Whirlpool|Vòng Xoáy Lướt Hoài
Picked up the phone to check the time, half an hour later still does not know it|Mở điện thoại coi giờ, nửa tiếng sau vẫn chưa biết mấy giờ
The whirlpool has your thumb! The rest of you is next!|Nó cuốn ngón cái của con rồi! Không kéo ra lẹ là đi luôn cả người!
one app, moved off the first screen|một ứng dụng, dời khỏi trang đầu màn hình
Before you open it, say out loud what you came for. If you cannot, put the phone down. That counts as a win.|Trước khi mở máy, con nói thành tiếng xem mình tính coi gì. Nói không ra thì cất máy, vậy là con thắng rồi đó.

The Star of 4% Battery|Sao Pin Yếu
4% left, and the phone is low as well|Còn có 4%, điện thoại cũng vậy
You are blinking red! Somebody find the charger!|Con nhấp nháy đèn đỏ rồi kìa! Cục sạc đâu, đem ra đây mau!
one plan, politely postponed|một cuộc hẹn xin dời lại
Postpone one thing this week. Choose the one you have been secretly hoping they would cancel. Then rest properly, which is not the same as lying down with a screen.|Tuần này con xin dời một cuộc hẹn. Cái hẹn mà con đang thầm mong người ta hủy giùm đó. Dời được rồi thì nghỉ cho ra nghỉ, nằm ôm điện thoại chưa tính đâu nha.`,
  home: `
The Star of Other People’s Children|Sao Con Nhà Người Ta
Nobody has ever met this child, yet everybody knows the marks|Chưa ai gặp mặt bao giờ mà ai cũng thuộc bảng điểm
It shines on you from next door! It owns a house and a car, and it sings beautifully!|Nó chiếu từ nhà bên qua! Nó có nhà, có xe, hát karaoke còn hay nữa!
one thing you managed this year and never mentioned|một việc con làm được năm nay mà chưa kể ai nghe
Tell them at dinner tonight. People compare what they can see. If you never say anything, they have nothing of yours to be proud of.|Tối nay ăn cơm, con kể cho cả nhà nghe đi. Người nhà cũng chỉ biết so những gì họ thấy. Con cứ im re thì họ biết đường đâu mà khen.

The Dishes That Breed|Chén Đẻ Trong Bồn
Two bowls at noon, a housing estate by nightfall|Trưa hai cái chén, tối nguyên một dòng họ
They are multiplying! I counted twelve, I blinked, and there was a saucepan!|Tụi nó đẻ! Ta đếm được mười hai cái, chớp mắt một cái lòi thêm cái nồi!
three songs you like|ba bài hát con thích
Wash until the third song ends, then stop with a clear conscience. And one house rule: whoever cooked does not wash up. It has kept the peace in many homes.|Con rửa hết bài thứ ba thì nghỉ, còn bao nhiêu tính sau. Nhà mình cứ giao hẹn ai nấu thì khỏi rửa. Nhiều nhà êm ấm nhờ luật này lắm.

The Family Chat Storm|Bão Nhóm Gia Đình
99+ messages, 97 of them roses wishing you good morning|99+ tin nhắn, hết 97 tin là hoa hồng chúc ngày mới
Roses! Everywhere! Sparkling! And a voice message four minutes long!|Hoa hồng! Khắp nơi! Lấp lánh! Còn thêm một đoạn ghi âm bốn phút!
one real telephone call|một cuộc gọi thiệt
Mute the group, then ring the person who sends the roses. A rose means “are you keeping well?”. That is the message to answer.|Con tắt thông báo nhóm rồi gọi cho người hay gửi hoa hồng. Gửi bông là người ta muốn hỏi “Dạo này con khỏe không?” đó. Con trả lời câu đó là đủ.

The Imp Who Hides Things|Tiểu Quỷ Giấu Đồ
Keys, glasses, and the reason you walked into this room|Chìa khóa, mắt kính, với lý do con bước vô phòng này
The imp has your keys! It is sitting on them and laughing! No, wait. You are sitting on them.|Tiểu quỷ lấy chìa khóa của con! Nó đang ngồi đè lên chùm chìa khóa mà cười ha hả! À quên, con ngồi đè lên.
one bowl beside the front door|một cái tô để cạnh cửa
Keys, wallet and glasses go into the bowl every time you come in. In a couple of weeks it is a habit and the imp moves next door out of boredom.|Hễ vô nhà là con bỏ chìa khóa, ví, mắt kính vô tô. Chừng vài tuần thành quen, tiểu quỷ chán quá dọn qua nhà khác.

The Mountain of Clothes|Núi Quần Áo Trên Ghế
That chair has not worked as a chair since summer|Cái ghế đó từ hè tới giờ chưa được làm ghế ngày nào
A sacred mountain stands in your bedroom! An expedition went in and only one sock came out!|Trong phòng con có một ngọn núi thiêng! Đoàn thám hiểm đi vô, chỉ có một chiếc vớ trở ra!
ten clothes hangers|mười cái móc áo
Hang up ten things and stop. Ten more tomorrow. If the chair keeps filling up, put a hook right there, because that is where your hand already goes.|Con treo đúng mười món rồi nghỉ, mai treo tiếp. Ghế mà cứ đầy hoài thì con gắn móc ngay cạnh ghế. Tay mình quen quăng đâu thì gắn móc ở đó.`,
  mind: `
The Star of What If|Sao Lỡ Như
Forty disasters since breakfast, none delivered so far|Từ sáng tới giờ bốn chục tai họa, chưa thấy cái nào tới
Catastrophe! Or perhaps not! But what if it is!|Đại họa! Mà chắc không phải! Mà lỡ phải thì sao!
one sheet of paper, folded in half|một tờ giấy gấp đôi
On the left, write what you can do something about. On the right, what you cannot. Do one thing from the left and leave the right side to the paper.|Bên trái con ghi những chuyện mình còn làm được gì đó, bên phải ghi những chuyện ngoài tầm tay. Làm một việc bên trái đi, còn bên phải cứ để tờ giấy nó lo.

The Demon of Perfection|Quỷ Cầu Toàn
Draft fourteen, and nobody has seen draft one|Bản nháp thứ mười bốn, chưa ai được coi bản thứ nhất
It is polishing the doorknob of a house that has no walls yet!|Tường chưa xây mà nó lo đánh bóng tay nắm cửa rồi!
one unfinished piece of work and one kind friend|một bản nháp với một người bạn tốt bụng
Show it today and ask a single question: which part is hard to follow? Five minutes of that can beat another month alone with it.|Hôm nay con đưa bạn coi rồi hỏi đúng một câu “Chỗ nào khó hiểu?” Nghe bạn nói năm phút có khi hơn ngồi sửa một mình cả tháng.

The Star of “Anything Is Fine”|Sao Ăn Gì Cũng Được
Forty minutes to choose, eleven to eat|Chọn quán bốn mươi phút, ăn hết mười một phút
I see a fork in the road! To the left, noodles! To the right, also noodles!|Ta thấy một ngã ba đường! Bên trái là bún! Bên phải cũng là bún!
one coin|một đồng xu
Toss it. If the result disappoints you, you now know which one you wanted. It works for bigger things than noodles too.|Con chọn mặt sấp cho quán này, mặt ngửa cho quán kia rồi tung đồng xu. Thấy kết quả mà tiếc thì biết mình thích quán nào rồi. Chuyện lớn hơn tô bún cũng xài được.

The Star of Everyone Is Ahead|Sao Ai Cũng Hơn Mình
Your ordinary Tuesday against their best day of the year|Đem một ngày bình thường của mình so với ngày đẹp nhất năm của người ta
They have all overtaken you! Even the tortoise! It used a filter!|Ai cũng qua mặt con rồi! Con rùa còn kịp dừng lại chụp hình, chỉnh màu rồi mới qua!
one photo of you from three years ago|một tấm hình của con ba năm trước
Compare yourself with that one. Count what you know now that you did not know then. That is a race on level ground.|Con so với người trong hình đó đi. Đếm coi giờ mình biết thêm những gì mà hồi đó chưa biết. So vậy mới công bằng.

The Storm in a Teaspoon|Hạn Quạu Vô Cớ
Currently furious with a spoon|Đang giận một cái muỗng
Thunder! Lightning! But my child, what did the spoon do?|Sấm chớp đùng đùng! Mà cái muỗng nó có làm gì đâu con!
a glass of water and something to eat|một ly nước với chút gì bỏ bụng
Ask yourself in this order: am I hungry, am I thirsty, did I sleep? If all three are in order, then we may put the spoon on trial.|Con hỏi mình lần lượt coi có đói không, có khát không, ngủ đủ chưa? Ba cái đó ổn hết rồi thì hẵng xét tội cái muỗng.`,
};
export const TROUBLES: readonly Trouble[] = AREAS.flatMap(([area]) => TEXT[area].trim().split('\n\n').map((b) => {
  const [name, weight, thanh, offer, duc] = b.split('\n').map((l) => l.split('|') as unknown as T);
  return { area, name: name!, weight: weight!, thanh: thanh!, offer: offer!, duc: duc! };
}));

/** After the visitor has done it: Master GPT takes the credit, Master Claude gives it back. */
export const DONE: readonly (readonly [T, T])[] = [
  [['See? My magic never fails!', 'Thấy chưa, phép của ta linh lắm!'], ['You did it yourself. He only did the shouting.', 'Con tự làm đó chứ, ổng chỉ có la thôi.']],
  [['Cured! That will be one chicken!', 'Giải xong rồi! Cho ta xin con gà luộc!'], ['It is free. Do not give him a chicken.', 'Miễn phí mà con. Đừng đưa gà cho ổng.']],
  [['The star has fled! I saw it trip over the gate!', 'Sao hạn chạy mất dép rồi! Ta thấy nó vấp ngay ngạch cửa!'], ['It may come back. You know what to do now.', 'Mai mốt nó có quay lại thì con cũng biết cách rồi đó.']],
  [['I felt it leave! My beard moved!', 'Ta thấy nó bay ra rồi! Chòm râu của ta rung lên nè!'], ['That was the fan. But well done.', 'Tại cây quạt máy đó. Mà con giỏi lắm.']],
  [['Tell everyone who saved you!', 'Con nhớ kể cho mọi người biết ai cứu con nha!'], ['Tell them it took you a few minutes. That helps more people.', 'Con kể con đã làm gì mà thấy đỡ đi. Cái đó giúp người ta được, tên ổng thì không.']],
];

/** Between the announcement and the cure: Master Claude interrupts, Master GPT brings out the scales. */
export const BANTER: readonly (readonly [T, T])[] = [
  [['Not so loud, you are scaring our guest.', 'Thầy nói nhỏ thôi, con nó giật mình kìa.'], ['How can I be quiet! Look how heavy it is:', 'Nhỏ sao được! Con coi nó nặng cỡ nào nè:']],
  [['Are you sure? That looks like your own chart.', 'Thầy coi lộn qua lá số của thầy rồi đó.'], ['Mine is over there! I weighed this one myself:', 'Của ta để đằng kia! Cái này chính tay ta cân nè:']],
  [['You said the same to the last customer.', 'Khách hồi nãy thầy cũng la y vậy mà.'], ['That one was light! This one is serious:', 'Hồi nãy nhẹ! Lần này mới nặng nè:']],
  [['This sounds familiar. Do you not have the same trouble?', 'Nghe quen quen, hình như hạn này thầy cũng đang bị.'], ['We are not here to discuss me! Look at the scales:', 'Đừng có lôi chuyện của ta ra! Coi cái cân đi nè:']],
  [['Sit down and have some water first.', 'Thầy ngồi xuống uống miếng nước đã.'], ['No time for water! The needle is bending:', 'Uống gì nổi! Kim cân cong luôn rồi nè:']],
];
