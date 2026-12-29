/** What the masters say during the card trick. {r} is the visitor's card. */
import type { T } from '../i18n';
import type { Who } from '../ui/masters';

/** Three deals, three lines each. */
export const PATTER: readonly (readonly (readonly [Who, T])[])[] = [
  [['duc', ['Remember one card. Only one, or Master GPT will ask for overtime. Which pile is it in?', 'Con nhớ thầm một lá thôi nha, nhớ hai lá là thầy Thành đòi thêm lương. Lá đó nằm chồng nào?']],
    ['thanh', ['I can hear the card calling my name! Very faintly! Which pile is it in now?', 'Ta nghe lá bài gọi tên ta! Nó gọi nhỏ lắm! Giờ nó ở chồng nào vậy con?']],
    ['duc', ['That was his stomach. One last time, please: which pile?', 'Bụng thầy réo đó. Con chỉ lần cuối nha, chồng nào?']]],
  [['thanh', ['Choose a card! Do not speak! Do not wink! And do not think so loudly, I can hear everything! Which pile?', 'Chọn một lá đi con! Đừng nói! Đừng nháy mắt! Đừng nghĩ lớn tiếng quá, ta nghe hết! Chồng nào?']],
    ['duc', ['Think a little more quietly, to be fair to him. Which pile is it in now?', 'Con nghĩ nhỏ lại chút cho công bằng. Giờ lá đó qua chồng nào rồi?']],
    ['thanh', ['It is coming to me! It is... rectangular! Once more! Which pile?', 'Ta sắp thấy rồi! Nó có hình... chữ nhật! Một lần nữa thôi! Chồng nào?']]],
  [['duc', ['Pick a card the way you pick a watermelon, only please do not knock on it. Which pile?', 'Con lựa một lá vừa mắt, như lựa dưa hấu vậy, mà đừng có gõ. Nó nằm chồng nào?']],
    ['thanh', ['I have been looking puzzled on purpose! You fell for it! Which pile now?', 'Nãy giờ ta cố tình làm mặt ngơ ngác đó! Con mắc bẫy rồi! Giờ nó ở chồng nào?']],
    ['duc', ['That is his ordinary face. Last time, I promise: which pile?', 'Mặt đó là mặt thường ngày của ổng. Lần cuối nè con, chồng nào?']]],
  [['thanh', ['Choose a hard one! The easy ones put me to sleep! Well, which pile?', 'Lựa lá nào khó khó vô! Dễ quá ta ngủ gục mất! Rồi, chồng nào?']],
    ['duc', ['Did you see him yawn? He does that when he is nervous. Which pile is it in now?', 'Con thấy ổng ngáp chưa? Cứ run là ổng ngáp đó. Giờ lá của con ở chồng nào?']],
    ['thanh', ['Who is nervous! My hands are dancing! Quickly, before I strike! Which pile?', 'Ai run! Tay ta đang múa đó chứ! Chỉ lẹ lên, ta sắp xuất chiêu rồi! Chồng nào?']]],
];

/** `loser` turns over the wrong card; the other one finds the right one. */
export interface Finale { loser: Who; /** loser, winner, loser */ setup: readonly [T, T, T]; excuse: T; reveal: T; last: T }
const F = (loser: Who, text: string): Finale => {
  const [a, b, c, excuse, reveal, last] = text.trim().split('\n').map((l) => l.split('|') as unknown as T);
  return { loser, setup: [a!, b!, c!], excuse: excuse!, reveal: reveal!, last: last! };
};
export const FINALES: readonly Finale[] = [
  F('thanh', `
No need to look! I can smell it! Your card smells of... shrimp paste!|Khỏi cần nhìn! Ta ngửi là biết! Lá của con có mùi... mắm ruốc!
That is your lunch box.|Mùi đó từ hộp cơm trưa của thầy bay ra.
Then it is this one! It smells the best!|Vậy thì lá này! Lá này thơm nhất!
I have a blocked nose today!|Tại bữa nay ta nghẹt mũi!
I shall use my eyes, then. {r}, is it not?|Vậy để tôi dùng mắt. {r}, phải không con?
I did smell {r}! I was too polite to say!|Ta ngửi ra {r} từ đầu rồi! Tại lá kia thơm hơn!`),
  F('thanh', `
If I am wrong, I shall shave off my beard right here!|Ta mà sai, ta cạo râu ngay tại đây!
You are our witness. I happen to have a razor.|Con làm chứng nha. Dao cạo tôi để sẵn đây rồi.
This one! As sure as nails!|Lá này! Chắc như đinh đóng cột!
Beard... of corn! I meant the beard on a cob of corn!|Ta nói râu... râu bắp! Ai nói râu ta hồi nào!
While he looks for some corn, here is your card: {r}.|Trong lúc thầy đi kiếm trái bắp, con coi lá này nha: {r}.
My child, nobody needs to hear about this.|Con ơi, vụ này đừng kể cho ai nghe nha.`),
  F('thanh', `
Your face has told me! The left eyebrow has confessed everything!|Nhìn mặt con là ta biết! Lông mày bên trái vừa khai hết rồi!
You are inside a phone. You cannot see anybody’s face.|Thầy ở trong điện thoại, thấy mặt con đâu mà biết.
I see through the glass! It is this one!|Ta nhìn xuyên màn hình! Chính là lá này!
Your screen protector is too thick!|Tại con dán miếng cường lực dày quá!
Leave the screen protector out of it. Your card is {r}.|Miếng dán nó vô can. Lá của con là {r}.
Next time, wipe the screen before you visit me.|Lần sau con lau màn hình rồi hẵng vô gặp ta nha.`),
  F('thanh', `
Silence! I am ringing my old teacher on the mountain!|Im lặng! Ta đang gọi cho sư phụ trên núi!
Is there a signal up there?|Trên núi có sóng không thầy?
One bar! He says... crackle... this one!|Có một vạch! Sư phụ nói... rè rè... lá này!
He said “never choose this one”! The first half was cut off!|Sư phụ dặn “đừng chọn lá này”! Tại khúc đầu bị mất sóng!
I did not ring anybody. I counted. Your card is {r}.|Tôi không gọi cho ai hết, tôi đếm bài. Lá của con là {r}.
Counting is easy for you! You do not have my telephone bill!|Thầy đếm thì dễ rồi! Thầy đâu có tốn tiền điện thoại như ta!`),
  F('thanh', `
I am ninety-nine per cent certain!|Lá này ta chắc chín mươi chín phần trăm!
And what is the other one per cent for?|Còn một phần trăm kia để làm gì vậy thầy?
Modesty! Watch this!|Để khiêm tốn! Coi ta lật nè!
You see! I told you to allow for that one per cent!|Đó, thấy chưa! Ta đã chừa sẵn một phần trăm rồi mà!
How far-sighted. My share of the answer is {r}.|Thầy tính xa thiệt. Một phần trăm còn lại đây con, {r}.
Then between us we were a hundred per cent right!|Vậy cộng hai thầy lại là đúng một trăm phần trăm nha!`),
  F('thanh', `
Eeny, meeny, miny, moe! Whatever heaven sends, I take!|Úm ba la, ba ta cùng khỏe! Trời cho lá nào ta lấy lá đó!
As boys we used that to decide who washes the dishes.|Câu đó hồi nhỏ mình đọc để coi ai phải đi rửa chén mà.
And it always worked! I washed every single day! This one!|Linh lắm đó! Hồi đó bữa nào cũng trúng ta! Lá này!
Now I understand why I washed so many dishes!|Hèn gì hồi nhỏ ta rửa chén hoài!
Your card is {r}. And the dishes in the kitchen are his.|Lá của con là {r}. Còn chồng chén sau bếp là của thầy Thành.
Again? Let me do the rhyme once more!|Nữa hả? Để ta úm ba la lại coi!`),
  F('thanh', `
Whoever is wrong pays for the phở tonight!|Ai lật sai thì tối nay trả tiền phở!
Agreed. I shall have the large one with an extra egg.|Chịu liền. Tôi ăn tô đặc biệt, thêm chén trứng.
Dream on! It is this one!|Khỏi mơ! Lá này chứ lá nào!
...My child, did you bring any money?|...Con ơi, con có đem theo tiền không con?
Your card is {r}. Come along, master, they close at nine.|Lá của con là {r}. Mình đi thôi thầy, chín giờ quán đóng cửa.
Could we order the kind without any beef?|Kêu tô không thịt được không thầy?`),
  F('thanh', `
Your card has vanished! Thieves! Never mind, I shall take this one!|Lá của con biến mất rồi! Có kẻ gian! Thôi ta lấy lá này vậy!
One moment. Would you stand up, please?|Khoan đã, thầy đứng dậy giùm tôi một chút.
Not now! I am in a trance! There!|Đứng gì mà đứng! Ta đứng dậy là hết linh! Lật!
I tell you, there are thieves about!|Rõ ràng là có kẻ gian mà!
The thief has been sitting on it all along. {r}, slightly creased.|Kẻ gian ngồi lên nó từ nãy tới giờ. {r} đây con, hơi nhăn một chút.
I was keeping it warm!|Ta ấp cho nó ấm đó chứ!`),
  F('duc', `
Arithmetic does not lie. I divide, I add, and here is the answer.|Toán học đâu có biết nói dối. Tôi chia, tôi cộng, đáp án đây rồi.
Wait! Your glasses are on top of your head!|Khoan! Cặp kính của thầy đang nằm trên đầu kìa!
I could do this with my eyes shut. This one.|Bài này tôi nhắm mắt cũng tính ra. Lá này.
The sum was correct. I read an eight as a three.|Phép tính thì đúng. Tôi đọc số tám ra số ba.
Let me! I have no glasses to lose! {r}! Am I right or am I right!|Để ta! Ta có đeo kính đâu mà sợ quên! {r}! Trúng chưa con!
Write today’s date down, my child. This happens once in ten years.|Con ghi lại ngày hôm nay đi, mười năm mới có một lần đó.`),
  F('duc', `
One sip of tea first, and then I shall turn it over.|Con đợi chút, tôi uống hớp trà rồi lật.
Master! That cup is the ink!|Thầy ơi! Ly đó là ly mực!
I did think it was strong. Well, here we are.|Hèn gì trà bữa nay đậm vậy. Thôi, tôi lật nha.
I seem to be in a dark mood. On the inside, chiefly.|Uống nguyên ly mực, bữa nay tôi tối dạ là phải.
Leave it to me! I drink ink all the time! {r}, there you are!|Để ta! Ta uống nhầm mực hoài, quen rồi! Lá {r} nè con!
He is actually right. I had better have another cup.|Thầy Thành trúng thiệt. Chắc tôi phải uống thêm ly nữa.`),
  F('duc', `
This is an easy one. I need not even count it again.|Lá này dễ, tôi khỏi cần đếm lại.
You? Sure of yourself? Are you feeling well?|Thầy mà cũng có ngày nói chắc nịch vậy hả? Thầy có sao không đó?
Perfectly well. Do watch closely.|Tôi khỏe mà. Thầy coi cho kỹ nha.
Oh dear. I have caught your confidence.|Thôi chết, tôi bị lây bệnh tự tin của thầy rồi.
It takes years to carry it off! Watch a professional! {r}!|Ta bị cả chục năm rồi, nhằm nhò gì! Coi ta nè, {r}!
From now on I shall sit two metres further away.|Từ nay tôi xin ngồi cách thầy hai thước.`),
  F('duc', `
I keep my cards in perfect order. Yours is right here.|Bài tôi xếp đâu ra đó, lá của con nằm ngay chỗ này.
The cat walked across that table just now!|Hồi nãy con mèo có đi ngang bộ bài đó nha!
She treads very lightly. It will be fine.|Nó đi nhẹ lắm, không sao đâu.
She did tread lightly. Then she lay down.|Nó đi thì nhẹ. Mà đi xong nó nằm xuống.
I saw which one she lay on! {r}! It is still warm!|Ta thấy nó nằm lên lá nào rồi! Lá {r}! Còn ấm nè!
So the cat found it, and not you.|Vậy là con mèo đoán trúng, chứ đâu phải thầy.`),
];

/** The winner on the card that was turned over by mistake, The Fool to The World. */
export const TEASES: readonly T[] = `
The Fool. That card does know its own kind.|Chàng Khờ. Lá này biết chọn mặt gửi vàng ghê.
The Magician. So even he drops a trick now and then.|Pháp Sư. Thầy làm lá đúng biến mất luôn rồi.
The High Priestess knew all along. She just let you do it.|Nữ Tư Tế biết trước hết rồi đó, bà nín thinh để coi thầy lật sai.
The Empress was resting, and you had to wake her up.|Hoàng Hậu đang ngồi nghỉ, tự nhiên bị thầy kêu dậy.
The Emperor would like to know who turned him over.|Hoàng Đế hỏi “Ai cho phép khanh lật trẫm lên vậy?”
The Hierophant suggests that you go over your lessons again.|Giáo Hoàng khuyên thầy về ôn bài lại.
The Lovers were on a date, and now they are both embarrassed.|Người ta đang hẹn hò, thầy lật lên làm chi cho hai đứa mắc cỡ.
The Chariot. A splendid drive, straight into the wrong street.|Cỗ Xe chạy ngon lành, mỗi tội thầy quẹo lộn đường.
Strength. Plenty of force there, and no aim at all.|Sức Mạnh thì thầy có dư, chỉ thiếu có mỗi chuyện trúng.
The Hermit hid so well, and you dragged out the wrong man.|Ẩn Sĩ trốn kỹ vậy mà thầy cũng lôi ra được, tiếc là lôi nhầm người.
The Wheel of Fortune went round once and ran over your good name.|Bánh Xe Số Phận vừa quay một vòng, cán ngang uy tín của thầy.
Justice has ruled: you lose, and there is no appeal.|Công Lý xử rồi nha: thầy thua, khỏi kháng cáo.
Even The Hanged Man can see that is wrong, and he is upside down.|Người Treo Ngược nhìn từ dưới lên mà cũng thấy sai đó thầy.
Death. Of your reputation, I suppose.|Cái Chết. Xin chia buồn với uy tín của thầy.
Temperance recommends half a spoonful less confidence.|Tiết Độ khuyên thầy bớt tự tin lại nửa muỗng.
The Devil says he had nothing to do with it. This was all you.|Ác Quỷ nói nó vô can, lần này là tự thầy chọn.
The Tower has fallen. Luckily nobody had paid for lessons yet.|Tòa Tháp sập rồi, may là chưa ai đóng tiền theo học thầy.
The Star is lovely. It is a shooting star, though, and it missed.|Ngôi Sao. Sao thầy lật hay vậy, né được lá đúng luôn.
The Moon is perfectly round tonight, exactly like your score.|Mặt Trăng bữa nay tròn vo, y như con số không của thầy.
The Sun is blazing away and you still managed to miss.|Mặt Trời sáng trưng vậy mà thầy vẫn lật nhầm cho được.
Judgement is over. You failed.|Phán Xét xong rồi đó, thầy rớt.
The whole World has just seen you get it wrong.|Cả Thế Giới vừa thấy thầy lật sai đó.`.trim().split('\n').map((l) => l.split('|') as unknown as T);

export const fill = (t: T, card: T): T => [t[0].replaceAll('{r}', card[0]), t[1].replaceAll('{r}', card[1])];
