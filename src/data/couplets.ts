import type { T } from '../i18n';

/** top line / bottom line, the four words above the door, and what it says in English. */
export interface Couplet { theme: Theme; mood: Mood; top: string; bottom: string; board: string; english: string }
export type Mood = 'serious' | 'funny';
export type Theme = 'goat' | 'home' | 'trade' | 'study' | 'work' | 'love' | 'single' | 'elders' | 'old';

export const THEMES: readonly (readonly [Theme, T])[] = [['goat', ['Year of the Goat', 'Năm con Dê']], ['home', ['Family', 'Gia đình']], ['trade', ['Business', 'Buôn bán']], ['study', ['Study', 'Học hành']], ['work', ['Office life', 'Dân văn phòng']], ['love', ['Couples', 'Đôi lứa']], ['single', ['Single', 'Còn độc thân']], ['elders', ['Grandparents', 'Ông bà']], ['old', ['Old favourites', 'Câu đối xưa']]];

// theme|mood|top|bottom|board|english
const ROWS = `
goat|s|Ngựa chạy đường xa xong việc cũ|Dê về lộc tới mở xuân tươi|Tam dương khai thái|The Horse has run its long road and finished the old work; the Goat comes home with luck and opens a fresh spring.
goat|s|Cỏ biếc ven đồi dê thủng thẳng|Mai vàng trước ngõ khách xôn xao|Xuân về khắp lối|Goats stroll by the green hillside; guests chatter at the gate where yellow apricot blooms.
goat|s|Đinh đến nhà nhà thêm phúc lộc|Mùi sang xứ xứ đượm yên vui|Đinh Mùi cát tường|Đinh arrives and every house gains blessings; Mùi comes and every place fills with peace.
goat|f|Ngựa mệt bàn giao chìa khóa sớm|Dê cười nhận việc vuốt râu chơi|Bàn giao xong rồi|The tired Horse hands over the keys early; the Goat grins, takes the job and strokes its beard.
goat|f|Dê trắng rung đùi khen quẻ đẹp|Thầy đen vuốt mép mắng trò lười|Hai thầy mở hàng|The white goat jiggles his knee and praises your fortune; the black master strokes his whiskers and scolds a lazy pupil.
goat|f|Bói hỏi ba câu thầy phán bậy|Xăm xin một quẻ khách cười khan|Vui là chính nha|Three questions asked, the master talks nonsense; one stick drawn, the guest laughs himself hoarse.
home|s|Mâm cơm đủ mặt nhà thêm ấm|Chén rượu chung tay tết mới vui|Sum họp đầu xuân|Everyone at the table makes the house warmer; a cup raised together is what makes Tết a joy.
home|s|Ông bà khỏe mạnh vườn thêm lộc|Con cháu sum vầy cửa đón xuân|Phúc ấm đầy nhà|Grandparents are well and the garden gains new buds; the children gather and the door welcomes spring.
home|s|Bếp đỏ nồi thơm chờ cháu tới|Đèn vàng cửa mở đón con về|Tết là trở về|A red stove and a fragrant pot wait for the grandchildren; a yellow lamp and an open door welcome you home.
home|f|Cỗ dọn ba mâm người trốn rửa|Bài chia bốn góc khách tranh ngồi|Ai rửa chén đây|Three trays of food and nobody will wash up; one deck of cards and everyone wants a seat.
home|f|Dưa hấu bổ ra mừng ruột đỏ|Bánh chưng ăn mãi ngán màu xanh|Mùng bốn vẫn ăn|Cut the watermelon and cheer its lucky red; eat bánh chưng for days and grow tired of green.
home|f|Cháu chúc ông bà mong lộc lớn|Mẹ gom bao đỏ giữ giùm con|Mẹ giữ giùm cho|The children wish their elders well and hope for big money; Mum collects the red envelopes “to keep them safe”.
trade|s|Khách tới đầu năm hàng bán chạy|Lộc về cuối tháng sổ ghi đầy|Mua may bán đắt|Customers come at New Year and the goods sell fast; luck arrives at month’s end and the ledger is full.
trade|s|Chữ tín giữ gìn bao mối cũ|Nụ cười mời gọi những duyên xa|Khách quen khách quý|Trust keeps the old customers; a smile invites those from far away.
trade|s|Cân đủ lạng tròn lòng chẳng thẹn|Hàng ngon giá phải khách còn thương|Buôn ngay bán thật|Full weight and no shame at heart; good goods, fair prices and customers who stay fond of you.
trade|f|Khách hỏi giá xong rồi mất hút|Chủ ngồi trông máy vẫn chờ hoài|Đã xem chưa mua|The customer asks the price and vanishes; the owner sits by the phone, still waiting.
trade|f|Vốn bỏ một đồng mơ lãi tỷ|Hàng tồn mười tháng gọi là duyên|Có duyên với kho|One coin invested, dreaming of billions; ten months of unsold stock, and we call it fate.
trade|f|Giảm giá ba lần lời vẫn có|Tăng ca bốn bữa ngủ thì không|Tiền vô ngủ bù|Three discounts and still a profit; four nights of overtime and no sleep at all.
study|s|Đèn khuya trang sách nuôi mơ lớn|Nắng sớm sân trường đón bước nhanh|Học hành tấn tới|Late lamp and open page feed a big dream; early sun in the schoolyard greets quick steps.
study|s|Chữ nghĩa gom dần thành vốn quý|Công phu đổ mãi nở hoa thơm|Có chí thì nên|Words gathered slowly become a fortune; steady effort at last breaks into flower.
study|s|Thầy thương trò gắng bài thêm chắc|Mẹ đợi con thi bảng có tên|Thi đâu đậu đó|A kind teacher and a trying pupil make sure work; Mum waits, and the child’s name is on the list.
study|f|Sách mới còn thơm chưa mở tới|Phim hay đã hết lại coi thêm|Mai học cũng được|The new book still smells new, unopened; the good film is over, so let us watch another.
study|f|Thề học từ mai mai tới mốt|Hứa chăm sau tết tết sang hè|Để mai rồi tính|I swear to study from tomorrow, and tomorrow slides on; I promise to work after Tết, and Tết slides into summer.
study|f|Điểm thấp về nhà đi rón rén|Quà to tới cửa gọi vang rân|Khéo đi khéo về|With low marks I tiptoe home; with a big present I shout from the gate.
work|s|Đồng nghiệp chung tay công việc nhẹ|Bạn bè góp sức tiếng cười vang|Thuận lợi hanh thông|Colleagues join hands and the work grows light; friends lend their strength and laughter rings.
work|s|Kế hoạch đầu năm theo đúng hẹn|Tiền lương cuối tháng đến đều tay|Công thành danh toại|The plans made at New Year keep to schedule; the pay at month’s end arrives without fail.
work|s|Việc khó chia ra thành việc nhỏ|Đường xa đi mãi hóa đường quen|Vững bước đường dài|Hard work divided becomes small work; a long road walked often becomes a familiar one.
work|f|Họp suốt ba giờ chưa chốt ý|Nghỉ chừng mười phút đã thành công|Họp thêm lần nữa|Three hours of meeting and nothing decided; ten minutes of break and it is all a success.
work|f|Sếp nhắn đêm khuya em tắt máy|Lương về sáng sớm máy em reo|Mai em trả lời|The boss texts at midnight, my phone is off; the salary lands at dawn, my phone sings.
work|f|Hạn chót dí theo người tỉnh ngủ|Cà phê uống cạn mắt quên mơ|Kịp mà lo gì|A deadline at your heels keeps you awake; an empty coffee cup and eyes that forgot how to dream.
love|s|Chén nước nhường nhau tình đậm mãi|Đường xa có bạn bước êm hơn|Thuận vợ thuận chồng|A cup of water offered keeps love strong; a long road with company is softer underfoot.
love|s|Nắng tới bên thềm hoa hé nụ|Duyên về trước ngõ lứa nên đôi|Duyên lành đón xuân|Sun reaches the step and buds open; love reaches the gate and two become a pair.
love|s|Tóc bạc còn thương câu nói cũ|Tay gầy vẫn giữ lời thề xưa|Trăm năm hạnh phúc|Hair gone white, still fond of the old words; hands grown thin, still holding the old vow.
love|f|Vợ nói một câu chồng khắc nhớ|Chồng xin hai bữa vợ còn quên|Vợ nói là đúng|The wife says it once and the husband remembers; the husband asks for two days and the wife has forgotten.
love|f|Giận dỗi ba ngày chờ xuống nước|Làm hòa một chốc đã ăn kem|Giận chi cho mệt|Three days of sulking, waiting for the other to give in; one moment of making up and we are eating ice cream.
love|f|Quà chọn cả tuần tìm đỏ mắt|Tiền bay năm phút tái xanh môi|Miễn em vui thôi|A week choosing the gift until your eyes are red; five minutes and the money is gone, lips turned blue.
single|s|Một bóng ung dung trời đất rộng|Đôi chân thong thả núi sông gần|Một mình cũng vui|One easy shadow under a wide sky; two unhurried feet and the hills feel near.
single|s|Chậu cúc tự chăm vàng trước cửa|Ấm trà riêng rót ngát bên hiên|Thảnh thơi đón Tết|Daisies I tend myself glow at the door; tea I pour for one scents the porch.
single|s|Quý lấy thân mình ngày tháng nhẹ|Thương thêm lòng dạ sớm chiều yên|Thương mình trước đã|Value yourself and the months grow light; be kind to your heart and the days are calm.
single|f|Cô hỏi bao giờ cho uống rượu|Con xin năm tới hãy mời cơm|Năm sau tính tiếp|Auntie asks when she may drink at my wedding; I ask her to try me again next year.
single|f|Phòng trọ một thân hai chậu kiểng|Giỏ hàng trăm món chín đơn chờ|Yêu thì chưa có|One rented room, one me, two pot plants; a hundred things in the cart and nine parcels on the way.
single|f|Tết đến người ta khoe có cặp|Xuân sang mình vẫn ngủ ngon lành|Ngủ ngon là được|Tết comes and others show off their other half; spring arrives and I still sleep like a baby.
elders|s|Tóc trắng như mây lòng vẫn trẻ|Da mồi tựa gốm dạ còn xuân|Phúc thọ khang ninh|Hair white as cloud and a heart still young; skin marked like old pottery and spring still inside.
elders|s|Trà sớm hai ly bàn chuyện cũ|Hiên chiều một ghế ngắm hoa tươi|An nhàn tuổi hạc|Two cups of early tea to talk of old days; one chair on the evening porch to watch the flowers.
elders|s|Cháu chúc ông cười như nắng sớm|Con mong bà khỏe tựa tre xanh|Sống lâu trăm tuổi|The grandchild wishes grandpa a smile like morning sun; the child hopes grandma stays strong as green bamboo.
elders|f|Tập dưỡng sinh xong đau cả gối|Uống nhân sâm hết khỏe riêng mồm|Khỏe là vui rồi|After the morning exercises both knees ache; after all that ginseng only the mouth is stronger.
elders|f|Kính để trên đầu tìm khắp xóm|Khăn choàng ở cổ hỏi quanh nhà|Có ai thấy không|Glasses on her head, she searches the whole village; scarf round his neck, he asks the whole house.
elders|f|Mứt ngọt con ngăn ông nếm vụng|Cờ khuya bà gọi cụ làm ngơ|Ăn có một miếng|Told to leave the sweets, grandpa steals a taste; called in from late chess, the old man hears nothing.
old|s|Thịt mỡ dưa hành câu đối đỏ|Cây nêu tràng pháo bánh chưng xanh|Tết nhất đủ đầy|Fat pork, pickled onions, red couplets; the New Year pole, a string of firecrackers, green bánh chưng.
old|s|Thiên tăng tuế nguyệt nhân tăng thọ|Xuân mãn càn khôn phúc mãn đường|Phúc lộc thọ toàn|Heaven adds months and years, people add long life; spring fills the world, blessings fill the hall.
old|s|Đa lộc đa tài đa phú quý|Đắc thời đắc lợi đắc nhân tâm|Vạn sự như ý|Much luck, much wealth, much honour; the right time, the right gain, the hearts of people.
old|s|Môn đa khách đáo thiên tài đáo|Gia hữu nhân lai vạn vật lai|Khai trương hồng phát|Many guests at the door and a thousand riches arrive; people come to the house and all things follow.
`.trim().split('\n').map((l) => l.split('|'));

export const COUPLETS: readonly Couplet[] = ROWS.map(([theme, m, top, bottom, board, english]) => ({ theme: theme as Theme, mood: m === 'f' ? 'funny' : 'serious', top: top!, bottom: bottom!, board: board!, english: english! }));

/** What the masters say while handing over the paper. */
export const HAND_OVER: Record<Mood, readonly T[]> = {
  serious: [['Hang it straight, my child. A crooked couplet makes the neighbours talk.', 'Nhớ dán cho thẳng nha con. Câu đối mà dán lệch là hàng xóm bàn cả tuần.'], ['I ground the ink for an hour for this one, so do not fold it.', 'Thầy mài mực cả tiếng mới viết được đôi này, con đừng có gấp lại đó.'], ['Read the first line aloud when you open the door on New Year’s morning.', 'Sáng mùng một mở cửa ra, con đọc to vế đầu cho cả nhà nghe.']],
  funny: [['Hang it in the living room. If your aunt laughs, she forgets her questions.', 'Con dán ngay phòng khách. Cô dì đọc xong mắc cười là quên hỏi chuyện chồng con.'], ['The tones are correct. The content is your own fault.', 'Bằng trắc thì thầy viết chuẩn rồi. Còn nội dung là tại con sống sao thầy viết vậy.'], ['No refunds. The ink is dry already.', 'Miễn trả lại nha con, mực khô mất rồi.']],
};
