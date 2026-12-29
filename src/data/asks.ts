/** Questions people really bring to a fortune-teller. The two masters toss each one about, then answer it. */
import type { T } from '../i18n';

export type Topic = 'love' | 'marriage' | 'work' | 'money' | 'family' | 'study' | 'tet' | 'life';
export interface Ask { topic: Topic; q: T; /** Master GPT, Master Claude, and round again. */ turns: readonly [T, T, T, T]; title: T; answer: T }
export const TOPICS: readonly (readonly [Topic, T])[] = [
  ['love', ['Love', 'Tình duyên']], ['marriage', ['Marriage', 'Hôn nhân']], ['work', ['Work', 'Công việc']], ['money', ['Money', 'Tiền bạc']],
  ['family', ['Family', 'Gia đình, con cái']], ['study', ['Study and exams', 'Học hành, thi cử']], ['tet', ['Tết and relatives', 'Tết, họ hàng']], ['life', ['This and that', 'Chuyện linh tinh']],
];

// Seven lines each, English | Vietnamese: the question, four turns, the name of the fate, the answer.
const TEXT: Record<Topic, string> = {
  love: `
Should I message them first?|Con có nên nhắn tin trước không?
I see a finger hanging over the send button! It has been hanging there since last night and it is exhausted!|Ta thấy một ngón tay treo lơ lửng trên nút gửi! Nó treo từ tối qua tới giờ, mỏi lắm rồi!
And what does the master advise?|Rồi thầy tính kêu con nó làm sao?
Send it! Send ten! With the poem I wrote, it is only four pages!|Gửi liền! Gửi mười tin! Kèm bài thơ ta viết, dài có bốn trang à!
One message. After ten they block the number, and after four pages of verse they move house.|Một tin thôi thầy. Mười tin là người ta chặn số, bốn trang thơ là người ta dọn nhà.
The Star of the Trembling Finger|Sao Ngón Tay Run
Go first. Send something that is easy to answer, such as asking where that restaurant was that they liked so much. If they are glad to talk, carry on. If you get a few flat replies in a row, you know when to stop, and you have saved yourself a month of guessing.|Nhắn trước đi con. Nhắn câu nào dễ trả lời, ví dụ hỏi cái quán bữa trước người ta khen ngon nằm ở đâu. Người ta hào hứng thì nói tiếp, còn trả lời cho có vài lần liền thì con biết đường mà dừng, khỏi ngồi đoán cả tháng.

Do they like me?|Người ta có thích con không?
Let me ask the daisy! Loves you, loves you not, loves you... oh, I have run out of petals!|Để ta bói hoa! Thích, không thích, thích, không thích, thích... Ủa, hết cánh rồi!
That one only had five to begin with.|Bông đó có năm cánh hà thầy.
Five comes out as yes! A wedding! I shall choose the date!|Năm cánh thì ra thích! Cưới! Để ta chọn ngày luôn!
Put the calendar down. Tell me, do they ever write first, and do they remember what you told them?|Thầy cất cuốn lịch đi đã. Con nhớ thử coi, người ta có khi nào tự nhắn trước, có nhớ mấy chuyện con kể không?
The Flower with Five Petals|Quẻ Bông Năm Cánh
Never mind how sweet the messages are. See whether they make time for you. Someone who likes you finds excuses to meet, and when they are busy they offer another day. If you want to be sure, invite them for a coffee. One question asked is worth a hundred guessed.|Con đừng chỉ coi người ta nhắn ngọt cỡ nào, coi người ta có dành thời giờ cho mình không nữa. Ai thích mình thường tự kiếm cớ để gặp, có bận thì cũng hẹn lại bữa khác. Muốn chắc thì con rủ đi uống nước một bữa, hỏi một câu còn hơn đoán trăm câu.

My ex wrote to me. Should we try again?|Người yêu cũ nhắn lại, con có nên quay lại không?
A figure returns in the dead of night! Holding a phone! Whispering “are you awake?”|Có bóng người trở về giữa đêm khuya! Tay cầm điện thoại! Miệng thì thầm “ngủ chưa”!
What time was this?|Lúc đó mấy giờ vậy thầy?
One in the morning! And raining! It is destiny!|Một giờ sáng! Lại còn mưa nữa! Duyên trời định rồi!
At one in the morning in the rain, everybody misses an ex. Let us see whether they write at two on a sunny afternoon.|Một giờ sáng mà mưa thì ai chẳng nhớ người yêu cũ. Để coi hai giờ chiều trời nắng chang chang có nhắn không đã.
The Curse of the Rainy Night|Hạn Mưa Đêm Nhớ Người Cũ
Ask yourself why you parted, and whether that has changed. If it truly has and you can both say it aloud, meet by daylight with clear heads. If it is all just as it was, the ending is likely to be as it was too, only with you more tired.|Con nhớ lại coi hồi đó chia tay vì chuyện gì, giờ chuyện đó đã khác chưa. Nếu khác thiệt mà hai đứa cũng nói được với nhau về chuyện đó thì hẹn gặp ban ngày cho tỉnh táo. Còn mọi thứ y như cũ thì kết cục thường cũng y như cũ, chỉ có con là mệt thêm lần nữa.

When will I find somebody?|Chừng nào con mới có người yêu?
I see them! They are coming! They are standing at your front door!|Ta thấy rồi! Người đó đang tới! Đang đứng ngay trước cửa nhà con!
That is the delivery driver.|Đó là người giao hàng.
Well... delivery drivers have friends too!|Thì... người giao hàng cũng có anh em bạn bè vậy chứ!
Do you know, that is nearly sensible.|Ờ, bữa nay thầy nói một câu nghe cũng có lý.
The Star at the Wrong Door|Sao Đứng Nhầm Cửa
When, neither of us can tell you. But plenty of couples meet through friends, work, classes and places they keep going back to. Choose one thing you enjoy and turn up every week. Have a good time first, and let the rest catch up.|Chừng nào thì hai thầy chịu, không ai biết được đâu con. Có điều nhiều người quen nhau qua bạn bè, chỗ làm, lớp học, hay mấy chỗ mình lui tới thường xuyên. Con chọn một chỗ mình thích rồi tuần nào cũng ghé, cứ vui trước đã, quen được ai thì tính sau.

Can long distance last?|Yêu xa có bền không thầy?
So far away! I cannot see the other end at all! It must be the fog!|Xa quá! Ta nhìn hoài không thấy đầu bên kia đâu! Chắc tại sương mù!
You have the telescope the wrong way round.|Thầy cầm ngược cái ống nhòm rồi.
Ah. Now I see! They are eating instant noodles all alone, poor thing!|À. Giờ thấy rồi! Người ta đang ngồi ăn mì gói một mình, tội nghiệp quá!
Then ring them up and have your noodles together.|Vậy con gọi cho người ta đi, bên này con cũng bưng tô mì lên ăn chung cho vui.
The Star of Two Lonely Noodle Bowls|Sao Hai Tô Mì Hai Đầu
It can, when both of you know how long the distance will last. The hard part is having no date to look forward to. Agree on the day you will next meet, and roughly on the year you will live in the same place. If you have no answer to the second one yet, talk about that first.|Bền được con, miễn là hai đứa biết chừng nào thì hết xa. Yêu xa mệt nhất là không có ngày để mà trông. Hai đứa tính với nhau coi bữa nào gặp lại, rồi chừng mấy năm nữa thì về ở gần nhau. Chuyện về ở gần nhau mà còn chưa biết thì nên bàn trước đi con.`,
  marriage: `
Why do we keep fighting over tiny things?|Sao vợ chồng cứ cãi nhau hoài vì chuyện nhỏ xíu?
I see a toilet seat! It has been left up! Smoke and flames!|Ta thấy một cái nắp bồn cầu! Ai đó quên đậy! Khói lửa ngút trời!
Not so loud. Every house has one of those.|Thầy nói nhỏ thôi, nhà nào mà chẳng có cái nắp đó.
Then smash the toilet and the problem is solved!|Vậy thì đập luôn cái bồn cầu là hết chuyện!
And tomorrow they will fight about who goes to buy the new one.|Rồi mai hai vợ chồng cãi tiếp coi ai đi mua cái mới.
The Curse of the Open Lid|Hạn Cái Nắp Bồn Cầu
When a small thing causes a big row, there is often something else underneath: tiredness, or feeling that nobody notices what you do. Next time, instead of “you always do this”, try “I am worn out today and I need a hand”. It is much easier to get up for the second sentence.|Chuyện nhỏ mà cãi lớn thường là vì sẵn trong bụng có chuyện khác. Có khi mệt, có khi tủi thân, thấy mình làm bao nhiêu cũng chẳng ai để ý. Lần tới thay vì nói “lúc nào cũng vậy”, con thử nói “bữa nay mình mệt, phụ mình một tay được không?”. Nghe câu sau thì người ta dễ đứng dậy hơn nhiều.

We have grown a bit dull. What can we do?|Vợ chồng con dạo này nhạt quá, phải làm sao?
Dull? Add salt! I prescribe two tablespoons!|Nhạt hả? Thêm muối! Ta kê cho hai muỗng canh!
They are asking about a marriage, not a soup.|Con nó hỏi chuyện vợ chồng, đâu có hỏi nồi canh.
Then let them cook the soup together! That is what I said!|Thì hai người nấu chung nồi canh! Ta nói vậy từ đầu mà!
I shall have to write that down. It may not happen again.|Câu này tôi phải chép lại, không biết chừng nào thầy mới trúng thêm lần nữa.
The Star of the Unsalted Soup|Sao Nồi Canh Quên Muối
He is right this time. Couples go flat when all they discuss is the electricity bill and who picks up the children. Keep one evening a week for doing something new together, even a dish neither of you has ever cooked. No mention of bills allowed.|Lần này thầy Thành nói trúng đó con. Hai người dễ nhạt khi suốt ngày chỉ còn bàn tiền điện với chuyện ai đi rước con. Mỗi tuần để dành một buổi làm chung một chuyện mới, nấu thử món chưa nấu bao giờ cũng được. Bữa đó ai nhắc tới hóa đơn là phải rửa chén.

Marry now, or wait until we have money?|Cưới bây giờ hay đợi có tiền rồi cưới?
Marry! A hundred tables! And a lion dance!|Cưới! Đãi một trăm bàn! Mời luôn đoàn lân!
And who pays for a hundred tables?|Tiền đâu mà đãi trăm bàn hả thầy?
Well... the lion eats very little!|Thì... con lân nó ăn ít lắm!
There are two people inside that lion and six more on the drums.|Trong bụng con lân hết hai người, thêm sáu người đánh trống nữa là gần đủ một bàn rồi thầy.
The Lion at Table One Hundred|Quẻ Con Lân Ngồi Bàn Chót
You need not wait to be rich, but do talk about money first. Put it all on the table: who owes what, how much each will pay in, where you will live, whether your parents need help. If you still want to hold hands after that, a small wedding you can afford is a happy one. Just do not spend years paying off a party.|Khỏi đợi giàu, miễn là hai đứa nói chuyện tiền bạc cho rõ trước. Bày hết ra: ai đang nợ bao nhiêu, mỗi người góp chung cỡ nào, sau này ở đâu, có phụ cha mẹ không. Nói xong mà vẫn còn muốn nắm tay nhau thì cưới nhỏ vừa sức cũng vui. Chỉ đừng đi vay để đãi tiệc rồi trả góp mấy năm trời.

How do I live peacefully with my in-laws?|Ở chung với cha mẹ bạn đời làm sao cho êm?
I see a kitchen! Two people are seasoning the same pot of fish!|Ta thấy một căn bếp! Trong bếp có hai người cùng nêm một nồi cá kho!
So it is salty.|Vậy là mặn rồi.
It is the sea itself! The whole house drank three jugs of water!|Mặn chát! Cả nhà uống hết ba bình nước!
Then take turns. Whoever cooks does the seasoning, and everybody else says how good it is.|Thôi thì chia ngày ra mà nấu. Bữa nào ai nấu người đó nêm, cả nhà cứ việc khen ngon.
The Curse of the Twice-Salted Fish|Hạn Nồi Cá Hai Lần Nêm
Agree with your partner first, then let each of you speak to your own parents. It hurts less coming from their own child. As for the things you keep bumping into, such as the kitchen, bedtimes and how to raise the little ones, settle who decides what while everyone is still in a good mood.|Con với bạn đời thống nhất với nhau trước, rồi cha mẹ ai người đó thưa chuyện. Nghe con ruột nói thì ông bà đỡ buồn hơn. Mấy chuyện đụng nhau hoài như bếp núc, giờ giấc, dạy cháu thì chia rõ ai quyết việc gì, bàn lúc cả nhà đang vui, đừng đợi tới lúc giận.

Which of us should look after the money?|Vợ chồng ai giữ tiền thì tốt?
Give it to me! I have a jar with a very tight lid!|Đưa ta giữ cho! Ta có cái hũ kín lắm!
I looked in that jar. It is full of melon seed shells.|Bữa trước tôi thấy trong hũ đó toàn là vỏ hạt dưa.
Those... are an investment!|Thì... hạt dưa cũng là tài sản!
There you are. If you want to know who is good with money, open the jar.|Ừ, mà tôi thấy thầy chỉ giữ được cái vỏ.
The Star of the Melon Seed Jar|Sao Hũ Hạt Dưa
Whoever is more careful, as long as both of you can open the book at any time. Many homes use three pots: one shared for the house, and one each to spend without asking. Look at it together once a month for twenty minutes, preferably after a good meal.|Ai kỹ tính hơn thì giữ, miễn là lúc nào cả hai cũng mở ra coi được. Nhiều nhà chia làm ba phần: một phần chung lo việc nhà, còn lại mỗi người một phần riêng, xài gì khỏi phải hỏi. Mỗi tháng hai vợ chồng ngồi coi chung chừng hai mươi phút, lựa lúc vừa ăn no thì càng tốt.`,
  work: `
Should I quit my job?|Con có nên nghỉ việc không?
Quit! Now! Climb on the desk, tear your shirt open and walk out to the sound of thunder!|Nghỉ! Nghỉ liền! Đứng lên bàn, xé áo, bước ra trong tiếng sấm!
That is the company uniform. They will take it out of the last payslip.|Áo đó công ty phát, xé là bị trừ lương đó thầy.
Then fold the shirt neatly and walk out to the sound of thunder!|Vậy thì gấp áo lại cho ngay ngắn rồi bước ra trong tiếng sấm!
Before the thunder, let us count how many months your savings would last.|Khoan cho sấm nổ. Con tính coi tiền để dành đủ sống mấy tháng.
The Neatly Folded Uniform|Quẻ Gấp Áo Đồng Phục
Find out whether you are tired of the job, or of one person or one bad patch. If a week off or a new boss would cure it, stay a while. If every morning has felt heavy for months, go, but line up the next place first, or put aside three to six months of living costs before you hand in the letter.|Con coi mình chán việc, chán một người hay chỉ chán dạo này thôi. Nếu nghỉ phép một tuần hay đổi sếp mà hết chán thì khoan nghỉ. Còn mấy tháng nay sáng nào thức dậy cũng thấy nặng nề thì nên đi. Nhưng kiếm được chỗ mới hoặc để dành đủ sống ba tới sáu tháng rồi hẵng nộp đơn.

How do I ask for a pay rise?|Làm sao xin tăng lương đây thầy?
Walk in, look the boss straight in the eye and do not blink!|Con vô phòng, nhìn thẳng vào mắt sếp, không được chớp!
For how long?|Nhìn chừng bao lâu hả thầy?
Ten minutes! Whoever blinks first loses!|Mười phút! Ai chớp mắt trước là người đó thua!
The boss will send you to an optician, not to payroll.|Vậy thì sếp cho đi khám mắt chứ đâu có tăng lương.
The Star That Never Blinks|Sao Nhìn Không Chớp
Bring three things you did that worked, with numbers if you have them, and a figure you have checked against what others pay. Say it plainly: this is what I have done, this is what I am hoping for. If the answer is “not yet”, ask what it would take and when you can talk again, then send that in a short message so that nobody forgets.|Con lựa ba việc mình làm có kết quả, có số liệu càng tốt, rồi hỏi thăm coi cùng công việc đó, chỗ khác trả bao nhiêu. Nói gọn thôi: “Em làm được mấy việc này, em mong được mức lương này.” Sếp chưa chịu thì con hỏi cần đạt gì nữa, chừng nào bàn lại, rồi nhắn lại mấy ý đó cho cả hai khỏi quên.

My boss is impossible. What do I do?|Sếp khó quá, con phải làm sao?
I shall cast a spell! I need a name, a birthday and a bowl of phở!|Để ta ếm cho! Đưa ta tên, ngày sinh, với một tô phở!
What is the phở for?|Phở để làm gì vậy thầy?
For me! Casting spells is hungry work!|Để ta ăn! Ếm cũng cực lắm chứ bộ!
Take the boss out for that phở instead. It may work better.|Thôi tô phở đó con mời sếp ăn đi, có khi linh hơn.
The Spell That Costs One Phở|Hạn Tô Phở Ếm Sếp
Some bosses are hard because they are exacting, and some because they are hot-tempered. With the first kind, ask in advance what “finished” looks like and speak up early when you are stuck, and it gets easier. If you are being shouted at or humiliated, write down what happened and when, tell someone you trust, and start looking for a way out. That is not a sign that you are bad at your job.|Có sếp khó vì kỹ, có sếp khó vì nóng. Sếp kỹ thì con hỏi trước coi làm tới đâu mới gọi là xong, kẹt chỗ nào thì báo sớm, dần dần sẽ dễ thở. Còn bị la mắng, xúc phạm hoài thì con ghi lại ngày giờ với sự việc, kể cho người mình tin và kiếm đường khác. Chuyện đó đâu có nghĩa là con dở.

Another company offers more money. Should I go?|Chỗ khác trả lương cao hơn, con có nên nhảy việc?
Jump! The far bank is covered in gold!|Nhảy! Ta thấy bên kia sông toàn là vàng!
That is the evening sun.|Đó là nắng chiều mà thầy.
Does the evening sun glitter that much?|Nắng chiều mà cũng lấp lánh dữ vậy hả?
Which is why one wades over for a look before jumping.|Con thấy chưa, đứng bên này dễ thấy vàng lắm.
Gold on the Far Bank|Quẻ Vàng Bên Kia Sông
More money is a perfectly good reason, so do not be shy about it. But count the hours, the travel, the insurance and the bonus as well, and ask somebody who works there why the post is empty. If the sum is clearly better and you would learn something too, go.|Lương cao hơn là lý do đàng hoàng, con khỏi phải ngại. Có điều con tính luôn giờ làm, đường đi, bảo hiểm với tiền thưởng, rồi hỏi một người đang làm ở đó coi vì sao chỗ ấy lại trống. Tính hết mà vẫn hơn rõ rệt, việc lại có cái để học thêm, thì con cứ đi.

Is it too late to change careers?|Giờ con đổi nghề còn kịp không?
Too late! The stars say too late!|Trễ rồi! Sao nào cũng nói trễ rồi!
How old were you when you became a fortune-teller?|Thầy làm thầy bói hồi mấy tuổi vậy?
Fifty-two! Before that I sold umbrellas! ...Ah.|Năm mươi hai! Trước đó ta bán dù! Ủa...
You see? And he only ever sold them on sunny days.|Đó, con nghe chưa? Mà hồi bán dù, ổng toàn lựa ngày nắng mới đi bán.
The Umbrella Seller on a Sunny Day|Sao Bán Dù Ngày Nắng
There is still time, as long as you do not leap all at once. Keep your job and spend a few evenings a week on small pieces of the new trade. When somebody pays you for it, however little, that is a good sign. If you still enjoy it after three months, plan the next step. If not, all it cost you was three months.|Còn kịp, miễn là con đừng nhảy cái đùng. Cứ giữ việc đang làm, mỗi tuần dành vài buổi tối làm thử mấy việc nhỏ của nghề mới. Có người chịu trả tiền cho mình, dù ít, là dấu hiệu tốt. Chừng ba tháng mà vẫn còn ham thì tính bước tiếp, còn hết ham thì mình mới tốn có ba tháng.`,
  money: `
When will I be rich?|Chừng nào con mới giàu?
I see money! Piles of it! A whole room full!|Ta thấy tiền! Nhiều lắm! Đầy hết một phòng!
You are looking through the window of the bank.|Thầy đang dòm qua cửa sổ nhà băng đó.
A room is a room!|Ta có nói phòng của ai đâu!
Let us start with your room, and with the small change.|Thôi, con đếm thử tiền trong túi mình trước đi.
The Wrong Window|Quẻ Dòm Nhầm Nhà Băng
We cannot see the day you become rich, but the day you stop being short can be worked out. Take what you have left each month and multiply. There are two ways to hurry it: earn more, or find the leak. This month write down everything you spend. Give up nothing yet, just write it down, and the leak will show itself.|Chừng nào giàu thì hai thầy chưa thấy, chứ bao lâu nữa hết kẹt tiền thì con tính thử được. Lấy số tiền còn thiếu chia cho số tiền dư mỗi tháng là ra số tháng. Muốn mau hơn thì kiếm thêm hoặc bớt chi. Tháng này con cứ ghi lại hết mọi khoản chi, chưa cần nhịn gì, coi tiền hay đội nón đi đâu.

A friend wants to borrow money. Should I lend it?|Bạn mượn tiền, con có nên cho mượn không?
Lend it! For honour! Turn out your pockets!|Cho! Nghĩa khí giang hồ mà! Móc hết ra!
You have owed me two hundred thousand since last Tết.|Thầy còn thiếu tôi hai trăm ngàn từ Tết năm ngoái đó.
...What lovely weather we are having!|...Trời bữa nay đẹp quá ha!
You see, my child. Borrowers are very good at weather.|Con thấy không, ai mượn tiền xong cũng rành thời tiết lắm.
The Star of Lovely Weather|Sao Nhìn Trời Quên Nợ
Lend only as much as you could lose and still be glad to see your friend. If they need more than that, say honestly that you cannot manage it and ask how else you can help. When you do lend, write down the amount and the date in a message. A good friend will not mind.|Con chỉ cho mượn số tiền mà lỡ có mất, con vẫn còn vui vẻ nhìn mặt bạn được. Hơn mức đó thì nói thật là mình không kham nổi, rồi hỏi coi phụ được cách nào khác. Đã cho mượn thì nhắn rõ số tiền với ngày trả, bạn tốt chẳng ai giận chuyện đó.

Should I buy a new phone in instalments?|Con có nên mua điện thoại mới trả góp không?
Buy it! My portraits will come out better!|Mua! Máy mới chụp hình ta mới đẹp!
Your portraits are blurred because your thumb is on the lens.|Hình thầy mờ là tại thầy lấy ngón tay che ống kính.
It is a handsome thumb!|Thì ngón tay ta cũng đẹp vậy!
Does the old phone still make calls? That is the one we should be asking.|Máy cũ của con còn nghe gọi được không? Nãy giờ chưa ai hỏi ý nó hết.
The Thumb on the Lens|Hạn Ngón Tay Che Ống Kính
If the old one works, put the monthly instalment aside for three months first. If you manage it, you can afford the phone, and perhaps buy it outright. If you cannot, the instalments would have been just as hard. And if you must pay that way, add up every fee to see what it truly costs.|Máy cũ còn xài được thì mỗi tháng con để riêng đúng số tiền phải góp, thử ba tháng coi. Để được thì con biết mình kham nổi, có khi để thêm ít lâu là mua đứt luôn. Để không nổi thì sau này góp cũng đuối y vậy. Còn phải mua góp thì con cộng cả tiền trả trước, tiền góp với các khoản phí, coi cái máy đó rốt cuộc tốn bao nhiêu.

A friend knows a quick investment. Shall I join?|Bạn rủ đầu tư, nói lời nhanh lắm, có nên vô không?
How much? Thirty per cent a month? Let me in!|Lời bao nhiêu? Ba mươi phần trăm một tháng? Cho ta vô với!
Then who will tell the fortunes?|Thầy vô đó rồi ai ngồi coi bói?
No need! I shall be rich! I shall buy the village hall!|Khỏi coi nữa! Ta giàu rồi! Ta mua luôn cái đình làng!
They have already sold that hall to three other people.|Cái đình đó người ta bán cho ba người trước thầy rồi.
The Fourth Owner of the Village Hall|Hạn Mua Đình Làng
Quick, certain, and you must bring your friends in: that is what a swindle usually looks like, so keep away. Ask three things. Where does the profit come from? Who licensed it? Can I take everything out today? If they wriggle on any of them, stop asking and go and spend your money on phở.|Ai nói lời nhanh, chắc ăn mà còn bắt con rủ thêm người thì con tránh xa, mấy vụ lừa đảo hay có màn đó lắm. Con hỏi ba câu: “Tiền lời ở đâu ra? Ai cấp phép? Bữa nay muốn rút hết tiền ra có được không?” Hễ người ta nói vòng vo là con khỏi hỏi nữa, cầm tiền đi ăn phở cho lành.

Why can I never save anything?|Sao con không để dành được đồng nào hết?
There is a mouse in your wallet! I can hear it nibbling!|Có con chuột trong ví con! Nó đang gặm! Ta nghe tiếng sột soạt!
That is you, unwrapping a cake.|Tiếng thầy xé gói bánh đó.
Who bought this cake?|Ủa, bánh này ai mua vậy?
Our visitor did. I believe we have found the mouse.|Con nó mua đó. Bắt được chuột rồi, con.
The Mouse in the Wallet|Quẻ Con Chuột Trong Ví
If you save what is left over, there will never be any left over. Turn it round: on payday put a little away first and live on the rest. Keep it in another account that is slightly annoying to reach, so that when you long for something, your own laziness protects you.|Đợi cuối tháng còn dư mới để dành thì chẳng tháng nào còn dư hết. Con làm ngược lại: lương về là cất trước một khoản, ít thôi cũng được, phần còn lại mới xài. Nhớ cất qua tài khoản khác, rút hơi phiền một chút, để lúc thèm mua gì thì cái tính làm biếng nó giữ tiền giùm con.`,
  family: `
My parents do not understand me.|Cha mẹ không hiểu con thì phải làm sao?
Slam the door! Turn the music up!|Đóng cửa phòng cái rầm! Mở nhạc lớn lên!
How old are you, exactly?|Thầy năm nay bao nhiêu tuổi rồi?
In my heart, sixteen!|Tâm hồn ta mới mười sáu!
Your back disagrees. Let me take this one.|Cái lưng thầy thì không. Thôi câu này để tôi trả lời.
Sixteen with a Bad Back|Sao Mười Sáu Tuổi Đau Lưng
Parents often worry first and understand later. Try asking them, “What worries you most about this?”, and hear them out before you say your part. Then stay with one thing, and show that you have thought about it: the money, where you will live, what you will do if it goes wrong. It may take more than one talk. They need time to get used to it as well.|Cha mẹ thường lo trước rồi mới hiểu sau. Con thử hỏi “Ba má lo nhất chuyện gì?”, nghe cho hết rồi mới nói phần mình. Mỗi lần nói một chuyện thôi. Con tính tới đâu thì nói rõ tới đó, tiền đâu ra, ở đâu, lỡ kẹt thì sao. Có khi phải nói vài lần mới xong, vì người lớn cũng cần thời giờ để quen.

My children are glued to their phones.|Con cái ham điện thoại quá, phải làm sao?
Throw the phones into the pond!|Quăng hết điện thoại xuống ao!
And how will you watch your cải lương?|Rồi tối nay thầy lấy gì coi cải lương?
...Only the children’s phones, then!|...Thì quăng của tụi nhỏ thôi!
They learned it from someone. Shall we begin with that person?|Vậy mình quăng cái của thầy trước cho tụi nhỏ bắt chước nha.
The House of Bowed Heads|Hạn Cả Nhà Cúi Đầu
Make one rule for the whole house, grown-ups too: at meals and before bed, every phone goes into the same basket. A ban with nothing in its place only teaches them to hide. So offer something you do together, a ball game, cooking, cards, and be properly there yourself.|Cả nhà đặt chung một luật, người lớn cũng phải theo: giờ cơm với trước khi ngủ, điện thoại nằm hết trong một cái rổ. Cấm mà không có gì thay vô thì tụi nhỏ chỉ học thêm cách giấu. Con rủ tụi nó làm chung chuyện gì đó, đá banh, nấu ăn, đánh bài cũng được, miễn là mình cũng bỏ điện thoại xuống mà chơi thiệt.

Is it time for us to have a baby?|Vợ chồng con sinh em bé được chưa thầy?
Yes! Three at once! Let me hold them!|Sinh đi! Sinh liền ba đứa! Để ta bồng cho!
You held the cat for ten minutes and complained about your arms.|Bữa trước thầy bồng con mèo có mười phút mà than mỏi tay.
That cat is very fat!|Tại con mèo đó nó mập!
A baby gets heavier every month, and it does not catch its own dinner.|Em bé thì tháng nào cũng nặng thêm, mà đâu có tự đi bắt chuột ăn được.
The Very Fat Cat|Quẻ Con Mèo Mập
Only the two of you can decide this. Relatives and fortune-tellers may wait outside. Ask each other: do we want it, or are we tired of being asked? Who gets up at night, who takes leave, who can help? If you have answers and still look forward to it, that is a good part of being ready. For any health question, see a doctor first.|Chuyện này chỉ hai vợ chồng được quyết, họ hàng với hai thầy đều phải đứng ngoài. Hai người hỏi nhau: mình muốn thiệt hay tại bị hỏi hoài nên ngại? Ai thức đêm, ai nghỉ làm, ai phụ được? Trả lời xong mà vẫn thấy mong thì cũng gần sẵn sàng rồi đó. Có gì lo về sức khỏe thì đi gặp bác sĩ trước cho yên bụng.

My brother and I are not speaking.|Anh em trong nhà giận nhau, làm lành sao đây?
I see two chairs back to back! Between them, a plate of chicken!|Ta thấy hai cái ghế quay lưng lại với nhau! Ở giữa là một dĩa gà!
Is there any chicken left?|Dĩa gà còn không thầy?
Only the neck! I was... stopping it going cold!|Còn cái cổ! Ta... ta sợ gà nguội nên ăn giùm!
Good. Now the two of you have somebody to be cross with together.|Vậy hai anh em làm lành được rồi con. Giờ cùng giận ổng đi.
The Case of the Missing Drumstick|Sao Dĩa Gà Mất Đùi
Do not open with who was right. Open with something small and kind: a bowl of noodles, an old photo of the two of you, a question about his bad knee. Get back to talking first, and leave the old quarrel until later. If it is about money or land, settle it on paper with a third person in the room.|Con đừng mở lời bằng chuyện ai đúng ai sai. Cứ rủ nhau đi ăn tô bún, gửi tấm hình hồi nhỏ hay hỏi cái đầu gối còn đau không. Nói chuyện lại được với nhau rồi hẵng bàn tới chuyện cũ. Còn nếu giận nhau vì tiền bạc, đất đai thì phải có giấy tờ và một người thứ ba ngồi cùng.

I live far away and worry about my parents.|Ở xa nhà, con lo cho ba má quá.
I see your parents! They are sitting by the phone! They are... watching a Korean drama!|Ta thấy ba má con rồi! Hai người đang chụm đầu vô cái điện thoại! Đang... coi phim Hàn!
Then they are well.|Vậy là khỏe rồi.
They are weeping! Floods of tears!|Mà khóc nữa kìa! Khóc dữ lắm!
It must be the last episode.|Chắc phim tới tập cuối đó thầy.
The Last Episode|Quẻ Tập Phim Cuối
Short calls that come regularly are worth more than one long call now and then. Fix a time each week and ask about real things: what did you have for dinner, is there enough of the medicine? Keep the number of a neighbour or a relative nearby too, someone who could knock on the door if you cannot get through.|Gọi ngắn mà đều thì quý hơn lâu lâu mới gọi một lần thật dài. Con hẹn một giờ cố định mỗi tuần, hỏi chuyện cụ thể như bữa nay ăn gì, thuốc còn đủ không. Con lưu thêm số của một người hàng xóm hay bà con ở gần, lỡ gọi không ai bắt máy thì còn có người chạy qua gõ cửa giùm.`,
  study: `
The exam is close and I have learned nothing!|Con sắp thi mà chưa học được gì hết!
I have a charm! Stick it on your forehead and the words crawl in by themselves!|Ta có lá bùa! Dán lên trán là chữ tự chui vô đầu!
And what went in last time?|Bữa trước thầy dán, được mấy chữ?
Glue! It took two days to get off!|Được mỗi chữ “keo”! Dính hai ngày gỡ không ra!
Put the glue away, please, and hand me the calendar.|Thầy cất hũ keo đi. Để tôi chia giờ học cho con.
The Forehead Full of Glue|Hạn Lá Bùa Dính Trán
Start where the marks are easiest. Do one old paper to find the gaps, choose the three topics that come up most, study each one, then close the book and see what you can recall. Rest five minutes every half hour. And sleep the night before. After a night without sleep, even what you know goes missing in the exam room.|Con học chỗ dễ lấy điểm trước. Làm thử một đề cũ để biết mình hổng chỗ nào, chọn ba phần hay ra nhất, học xong phần nào thì gấp sách lại coi mình nhớ được bao nhiêu. Cứ nửa tiếng nghỉ năm phút. Đêm trước ngày thi thì phải ngủ, thức trắng xong vô phòng thi có khi chữ thuộc rồi cũng bay mất.

Choose what I love, or what pays?|Chọn ngành theo đam mê hay theo tiền?
Follow your passion! Mine is lying in a hammock!|Theo đam mê! Như ta nè, đam mê nằm võng!
Does anybody pay you for it?|Có ai trả lương cho thầy nằm không?
Not yet! But I believe!|Chưa có! Mà ta có niềm tin!
A hammock hangs from two trees. Tie one end to what you enjoy, the other to what somebody will pay for.|Cái võng phải cột hai đầu. Một đầu con cột vô cái mình thích, đầu kia cột vô cái có người chịu trả tiền.
The Hammock Needs Two Trees|Sao Võng Cột Hai Đầu
Look for the place where they meet: work that does not bore you and that people will pay for. Ask two people in that trade what an ordinary day is like, and which part they find dullest. If you can live with the dull part, it may well suit you.|Con kiếm chỗ hai thứ gặp nhau: việc mình làm hoài không ngán mà người ta chịu trả tiền. Tìm hỏi hai người đang làm nghề đó coi một ngày bình thường ra sao, nhớ hỏi luôn chỗ nào chán nhất. Nghe tới chỗ chán mà con vẫn thấy chịu được thì ngành đó hợp với con lắm.

I failed. Now what?|Con thi rớt rồi, giờ sao đây?
The sky has fallen! The carp did not become a dragon!|Trời sập rồi! Cá chép không hóa được rồng!
And what does a carp do when it does not become a dragon?|Không hóa rồng thì con cá đó làm gì hả thầy?
It... goes on swimming?|Thì nó... bơi tiếp?
Exactly. And nobody else in the pond has jumped that high.|Đúng rồi. Mà cả cái ao có mấy con dám nhảy như nó đâu.
The Carp Swims On|Quẻ Cá Chép Bơi Tiếp
Be sad for a few days. That is as it should be. Then find out why: you did not understand it, you ran out of time, or you were too nervous. Each has its own remedy. Ask the school about resits and other ways in. An exam says how you did on that one day. It has no idea who you are.|Buồn vài bữa đi con, buồn là phải rồi. Xong thì coi lại mình rớt vì chưa hiểu bài, vì thiếu giờ hay vì run quá, mỗi chuyện có một cách sửa. Con hỏi trường coi có được thi lại không, còn đường nào khác không. Kỳ thi chỉ cho biết bữa đó con làm bài ra sao thôi, nó đâu có biết con là ai.

I study and study and nothing sticks.|Học hoài mà không vô thì làm sao?
Sleep with the book on your face! The words drip down!|Con úp cuốn sách lên mặt mà ngủ! Chữ nó chảy xuống!
What dripped down was you, master.|Cái chảy xuống là nước miếng của thầy đó.
So that is why the pages stick together!|Hèn gì trang nào cũng dính vô nhau!
Never borrow a book from him.|Con đừng có mượn sách của ổng nha.
The Sticky Pages|Sao Cuốn Sách Dính Trang
Reading the same page again makes it feel familiar, which is not the same as knowing it. Read a short part, close the book and tell it in your own words, to the cat if need be. Where you get stuck is what you must study. Tell it again tomorrow and once more a few days later, and it will stay.|Đọc đi đọc lại thì thấy quen mắt, chứ chưa chắc đã nhớ. Con đọc một đoạn ngắn, gấp sách lại rồi kể ra bằng lời của mình, kể cho con mèo nghe cũng được. Chỗ nào kể bị vấp thì học lại chỗ đó. Mai kể thêm lần nữa, vài bữa sau lại kể lần nữa, vậy là nhớ lâu.

How do I stop putting things off?|Làm sao cho hết tật để mai làm?
I shall answer you! Tomorrow!|Ta sẽ trả lời con! Ngày mai!
You have been saying that since Monday.|Thầy nói câu đó từ hôm thứ Hai tới giờ.
I said tomorrow! I never said which one!|Ta nói ngày mai, chứ có nói ngày mai nào đâu!
Look closely, my child. This is what it becomes if you leave it.|Con nhìn cho kỹ, để lâu không sửa là thành ra vậy đó.
The Endless Tomorrow|Hạn Ngày Mai Không Tới
People often put things off because the job is too big or too vague, not because they are lazy. Tear it up until the first piece takes two minutes: open the file, write the heading, make the call. Do just those two minutes, and stop if you like. Very often you will not want to.|Người ta hay để mai làm vì việc lớn quá hoặc mơ hồ quá, chứ chưa chắc đã lười. Con chia nhỏ việc ra sao cho bước đầu chỉ mất hai phút, như mở tập tin lên, viết cái tựa hay gọi một cú điện thoại. Làm đúng hai phút đó rồi muốn nghỉ thì nghỉ. Mà thường là con sẽ làm tiếp luôn.`,
  tet: `
What do I say to “when are you getting married?”|Bị hỏi chừng nào cưới thì trả lời sao?
Shout “Fire! Fire!” and run out of the back door!|Con la lên “Cháy! Cháy!” rồi chạy ra cửa sau!
And who will let you in next year?|Rồi sang năm về ăn Tết ai mở cửa cho?
Next year, shout “Flood!”, so that it stays fresh!|Sang năm thì la “Lụt!”, đổi bài cho mới!
He has done that for years, which is why he spends Tết with me.|Ổng làm vậy mấy năm liền. Giờ Tết chỉ còn mình tôi mở cửa cho ổng.
The Star of the Back Door|Sao Chạy Cửa Sau
Smile, give one short answer, then ask about something they love to tell: “You will be the first to know! But how did you and Uncle meet?” Most people only want something to talk about, so hand them a better story. If you need more ammunition, visit the Master Goat page.|Con cười, đáp gọn rồi hỏi sang chuyện người ta thích kể. “Dạ, chừng nào định ngày cưới con báo cô liền. Mà hồi đó cô với dượng quen nhau sao vậy?” Phần lớn người hỏi chỉ muốn có chuyện để nói, con khơi đúng chuyện là cô kể tới trưa. Cần thêm chiêu thì ghé trang Thầy Dê.

It was a poor year and I am shy of going home.|Năm qua làm ăn không khá, con ngại về quê.
Hire a car! Borrow a suit! Arrive in glory!|Thuê xe hơi! Mướn thêm bộ vest! Về cho nó oai!
That car costs three months of meals.|Tiền thuê xe đủ cho nó ăn ba tháng đó thầy.
Then only drive to the village gate and walk in from there!|Thì mướn tới đầu làng thôi, vô làng đi bộ!
Walk the whole way, then, and keep the money.|Vậy đi xe đò đi con. Cũng xuống đầu làng, còn dư tiền mua bánh cho ba má.
The Car at the Village Gate|Quẻ Xe Hơi Đậu Đầu Làng
Go home. The people who love you count whether you came, not what you carried. A small present that suits them is better than a thick envelope you had to borrow for. If someone asks about work, say, “I have managed, and next year I shall try for more.” It is true, and it is enough.|Về đi con. Người thương con đếm từng ngày chờ con về, chứ đâu có đếm coi con đem về mấy món. Món quà nhỏ mà đúng ý còn quý hơn cái phong bì dày phải đi vay tiền mới có. Ai hỏi chuyện làm ăn thì con nói “Dạ, con cũng xoay xở được, sang năm ráng thêm”. Nói vậy vừa thật vừa đủ rồi.

How much lì xì is right?|Lì xì bao nhiêu thì vừa?
Me first! By the moon’s reckoning I am only seven!|Lì xì cho ta trước! Tính theo mặt trăng thì ta mới lên bảy!
Your beard reaches your belt.|Râu thầy dài chấm bụng rồi.
I eat a lot of vegetables!|Tại ta ăn nhiều rau!
Give him one crisp new note. He only wants the red envelope anyway.|Thôi con lì xì ổng một tờ tiền mới, ổng khoái cái bao đỏ chứ có đếm tiền đâu.
The Seven-Year-Old with a Beard|Hạn Râu Dài Đòi Lì Xì
Decide on the whole amount for Tết first and only then divide it by the number of envelopes. Parents and grandparents get one sum, and every child gets the same, so nobody compares. Lì xì is for luck. A new note and a wish made just for them will be remembered longer than the figure.|Con tính coi cả Tết mình dành được bao nhiêu tiền lì xì rồi mới chia ra từng bao. Ông bà, cha mẹ một mức, trẻ con thì đứa nào cũng bằng nhau cho khỏi so bì. Lì xì là lấy hên. Tờ tiền mới với câu chúc riêng cho từng đứa, tụi nhỏ còn nhớ lâu hơn số tiền trong bao.

How do I say no to all that drinking?|Tết nhậu liên miên, từ chối sao cho khéo?
Drink it all and frighten them! Drink mine too!|Con uống hết cho họ sợ luôn! Uống giùm phần ta nữa!
Last time you hugged the apricot tree and called it Mother.|Bữa trước thầy ôm gốc mai khóc, kêu nó bằng má.
That tree understands me!|Cây mai đó nó hiểu ta!
That tree has not flowered since.|Từ bữa đó tới giờ nó không chịu trổ bông nữa.
The Apricot Tree Called Mother|Sao Ôm Nhầm Gốc Mai
Keep a soft drink or tea in your hand, because people offer less to a full glass. If they do, give one short reason, such as “I am driving”, and clink straight away with what you have. Long explanations only invite more pushing. If you have already had a drink, call a taxi and leave the keys alone.|Con cầm sẵn ly nước ngọt hay ly trà trên tay, thấy ly đầy thì ít ai mời thêm. Có mời thì nói một lý do thật ngắn như “con còn chạy xe”, rồi đưa ly của mình ra cụng liền cho vui bàn. Đừng giải thích dài, càng giải thích càng bị ép. Lỡ uống rồi thì gọi xe về, đừng cầm lái.

What must I avoid at New Year to be lucky?|Đầu năm phải kiêng gì cho hên?
No sweeping! No bathing! No heavy breathing!|Kiêng quét nhà! Kiêng tắm! Kiêng thở mạnh!
You made up the one about bathing.|Kiêng tắm là thầy tự chế ra mà.
On the first day! And today is the sixth!|Ta chế từ mùng một, nay mùng sáu rồi!
I know. The whole village knows.|Tôi biết. Cả làng ai cũng biết.
The Sixth Day Without a Bath|Quẻ Mùng Sáu Chưa Tắm
Keep the old customs because they make the house feel like Tết: no sweeping on the first day, no old quarrels, kind words only. Ask your grandparents what your own family has always avoided. There may be a good story in it. And if you want luck all year, one thing is enough to give up: snapping at the people you live with.|Tục lệ thì giữ cho nhà có không khí Tết: mùng một đừng quét nhà, đừng nhắc chuyện cũ, nói toàn lời lành. Con hỏi ông bà coi nhà mình xưa nay kiêng gì, có khi được nghe nguyên một câu chuyện hay. Còn muốn hên cả năm thì kiêng một thứ thôi là đủ: kiêng gắt gỏng với người nhà.`,
  life: `
What shall I eat tonight?|Tối nay ăn gì hả thầy?
The vision is forming! A bowl! It is steaming! There are spring onions!|Quẻ hiện ra rồi! Một cái tô! Bốc khói! Có hành nữa!
What is in the bowl?|Tô gì vậy thầy?
Too much steam to see! Bring it closer, I must taste it!|Khói nhiều quá, ta nhìn chưa ra! Bưng lại gần đây cho ta nếm thử!
That is his third vision this evening. He has finished every one.|Từ chiều tới giờ ổng bói ra ba tô rồi, tô nào cũng nếm hết sạch.
The Star of the Steaming Bowl|Sao Tô Bốc Khói
Do not think of a dish. Ask your mouth: soup, crunch or fire? Soup means bún, crunch means bánh xèo, fire means spicy noodles. If you have not decided in three minutes, have whatever you praised last week. That has never let anyone down.|Khoan nghĩ tên món, con hỏi cái miệng trước coi nó thèm món nước, món giòn hay món cay? Thèm món nước thì ăn bún bò, thèm giòn thì bánh xèo, thèm cay thì mì trộn sa tế. Ba phút mà chưa quyết được thì ăn lại món tuần trước mình khen ngon, chọn vậy ít khi nào hối hận.

Should I buy a lottery ticket?|Con có nên mua vé số không?
I see the numbers! They are... wait, if I could see them, why would I be sitting here!|Ta thấy số rồi! Số là... khoan, ta mà thấy được thì ngồi đây làm gì!
That is the most honest thing you have said all year.|Từ đầu năm tới giờ mới nghe thầy nói thiệt một câu.
I have played for thirty years and I have been hit twice!|Ta mua ba mươi năm rồi, cũng trúng được hai lần chứ bộ!
Once by the rain and once by a falling mango.|Một lần trúng mưa, một lần trúng gió.
The Thirty-Year Winner|Quẻ Trúng Gió
One ticket for fun, and to help the seller, is fine. You are buying a daydream that lasts until the draw. Never buy to clear a debt or to win back yesterday’s money, because over time the players as a whole lose. And if any master says he knows the numbers, avoid that master.|Mua một tờ cho vui, ủng hộ người bán thì được, coi như mua một giấc mơ xài tới chiều. Đừng mua để gỡ nợ hay gỡ lại tiền hôm qua, vì tính về lâu dài thì người chơi lỗ là chính. Còn thầy nào khoe biết trước số thì con né thầy đó ra.

Should I get a cat?|Con có nên nuôi mèo không?
Yes! White cats guard the house, black cats bring money, and ginger cats... ate my fish!|Nuôi! Mèo trắng giữ nhà, mèo đen chiêu tài, còn mèo vàng... nó ăn hết cá của ta!
So that is what happened to the fish.|Vậy là tìm ra đứa ăn vụng cá rồi hả thầy?
And it looks at me with contempt!|Mà nó còn nhìn ta khinh khỉnh nữa!
They all do. From a cat, that is affection.|Nó còn chịu nhìn là quý thầy lắm rồi đó.
The Contemptuous Cat|Sao Con Mèo Khinh Khỉnh
Yes, if you can answer three things. Who feeds it when you are away? Where will the vet’s money come from? Will you still want it in fifteen years? If all is well, try a rescue shelter before a shop, for there are plenty waiting. Not sure? Look after a friend’s cat for a week and you will know.|Trước khi nuôi, con tính thử ba chuyện. Con đi vắng thì ai cho mèo ăn? Tiền chích ngừa với tiền đưa mèo đi khám, con lo nổi không? Mười lăm năm nữa con còn muốn nuôi không? Ổn hết thì ghé mấy trạm cứu hộ coi trước, nhiều bé đang chờ lắm. Còn phân vân thì giữ mèo giùm bạn một tuần là biết liền.

My heart is broken. Shall I cut off my hair?|Thất tình rồi, con có nên cắt tóc không?
Cut it! Shave it! I have the garden shears right here!|Cắt! Cạo trọc luôn! Ta có sẵn cây kéo cắt cỏ đây!
Put the shears down.|Thầy bỏ cây kéo xuống.
I did a sheep last month and it looked wonderful!|Bữa trước ta cắt cho con cừu, đẹp lắm mà!
That sheep still wears a hat.|Con cừu đó tới giờ ra đường còn phải đội nón.
The Sheep in a Hat|Hạn Con Cừu Đội Nón
Hair grows back, so by all means, but wait three days before you go. If you still want it then, it is you who wants it and not the sadness. Meanwhile wash your hair, change the sheets and have a meal with a friend. It will not mend everything, but it does make the day a little lighter.|Tóc cắt rồi cũng mọc lại. Muốn cắt thì con đợi ba ngày rồi hẵng ra tiệm. Qua ba ngày mà vẫn thích thì chắc con muốn đổi kiểu tóc thiệt, chứ đâu phải buồn quá kiếm chuyện làm. Trong ba ngày đó con gội đầu, thay ga giường, đi ăn với một người bạn. Chưa hết buồn liền đâu, mà cũng nhẹ được một chút.

Why am I so unlucky lately?|Sao dạo này con xui quá vậy?
A great iron star! It fell on your head! Three times!|Sao Quả Tạ! Nó rớt trúng đầu con! Rớt tới ba lần!
Three things, was it? Traffic, spilt coffee and a forgotten password?|Kẹt xe, làm đổ cà phê với quên mật khẩu, phải không con?
All three! How did you know!|Trời ơi, trúng hết trơn! Sao thầy biết hay vậy?
Those happen to me every day.|Bữa nào tôi chẳng bị đủ ba chuyện đó.
The Star That Fell Three Times|Sao Quả Tạ Rớt Ba Lần
When you are tired you slip more, and then you remember only the slips. Sleep properly for two nights, leave the house ten minutes earlier, and every evening write down one thing that went well. Give it a week. The star will get bored and go and look for another head.|Người mệt thì dễ lơ đễnh, lơ đễnh thì dễ gặp chuyện, rồi mình lại chỉ nhớ toàn chuyện xui. Con ngủ cho đủ hai đêm, ra khỏi nhà sớm hơn mười phút, tối nào cũng ghi lại một chuyện suôn sẻ. Làm chừng một tuần, sao Quả Tạ thấy chán là đi kiếm cái đầu khác mà rớt.`,
};
export const ASKS: readonly Ask[] = TOPICS.flatMap(([topic]) => TEXT[topic].trim().split('\n\n').map((b) => {
  const [q, a, b1, c, d, title, answer] = b.split('\n').map((l) => l.split('|') as unknown as T);
  return { topic, q: q!, turns: [a!, b1!, c!, d!] as const, title: title!, answer: answer! };
}));
