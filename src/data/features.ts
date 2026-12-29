/**
 * Palm and face features. The vision model (or the user) only picks an option
 * for each feature; the reading text is fixed here, so the model never writes it.
 * This file is shared by the app and the Worker.
 */
import type { T } from '../i18n';

export type PhotoKind = 'palm' | 'face';
export interface Option { id: string; label: T; good: T; bad: T }
export interface Feature { id: string; name: T; about: T; options: readonly Option[] }

const o = (id: string, label: T, good: T, bad: T): Option => ({ id, label, good, bad });

export const PALM: readonly Feature[] = [
  { id: 'hand', name: ['Hand shape', 'Dáng bàn tay'], about: ['Temperament', 'Tính khí'], options: [
    o('earth', ['Square palm, short fingers', 'Lòng tay vuông, ngón ngắn'], ['You’re practical and dependable.', 'Bạn sống thực tế, ai giao việc cho bạn cũng yên tâm.'], ['You resist change and can be a bit blunt.', 'Bạn ngại thay đổi, đôi khi ăn nói hơi cộc nên dễ bị hiểu lầm.']),
    o('air', ['Square palm, long fingers', 'Lòng tay vuông, ngón dài'], ['You’re curious and easy to talk to.', 'Bạn ham tìm hiểu, nói chuyện có duyên nên đi đâu cũng dễ quen người mới.'], ['You overthink things and bore easily.', 'Bạn hay nghĩ tới nghĩ lui, lại mau chán khi công việc chẳng còn gì mới lạ.']),
    o('fire', ['Long palm, short fingers', 'Lòng tay dài, ngón ngắn'], ['You’ve got the energy to take the lead.', 'Tính bạn năng nổ, hễ cần người đứng ra lo liệu là bạn sẵn lòng nhận ngay.'], ['In your haste, you start far more than you finish.', 'Vì nóng vội, bạn bày ra hết việc này tới việc khác mà ít khi làm cho tới cùng.']),
    o('water', ['Long palm, long fingers', 'Lòng tay dài, ngón dài'], ['You’re sensitive and imaginative.', 'Bạn nhạy cảm, giàu trí tưởng tượng, nên nhận ra nhiều điều người khác hay bỏ qua.'], ['Your moods swing and you tire easily.', 'Tính bạn vui đó rồi buồn đó, làm việc cũng dễ đuối sức.'])] },
  { id: 'heart', name: ['Heart line', 'Đường tâm đạo'], about: ['Feelings', 'Tình cảm'], options: [
    o('index', ['Long, ends under the index finger', 'Dài, kết thúc dưới ngón trỏ'], ['You’re faithful and a romantic at heart.', 'Bạn yêu ai cũng một lòng một dạ, mong chuyện tình của mình đẹp như vẫn hằng mơ.'], ['You expect so much that disappointment comes easily.', 'Bạn mong ở người thương nhiều quá nên dễ hụt hẫng khi họ không được như mình nghĩ.']),
    o('middle', ['Ends under the middle finger', 'Kết thúc dưới ngón giữa'], ['You love fiercely and know what you need.', 'Bạn yêu rất nồng nhiệt và biết rõ mình mong gì ở người thương.'], ['You sometimes put your own wishes first.', 'Có lúc bạn chỉ lo cho mình trước mà quên hỏi người kia muốn gì.']),
    o('short', ['Short and straight', 'Ngắn và thẳng'], ['Sweet talk rarely turns your head.', 'Trong chuyện tình cảm, bạn tỉnh táo, không dễ bị vài lời ngọt ngào làm cho xiêu lòng.'], ['You can seem cold when you hide your feelings.', 'Bạn ít nói chuyện trong lòng nên trông có vẻ lạnh lùng, lắm khi người thương phải đoán xem bạn đang nghĩ gì.']),
    o('broken', ['Broken or chained', 'Đứt đoạn hoặc dạng xích'], ['Having been hurt, you know how others feel.', 'Bản thân từng đau lòng nên gặp ai cùng cảnh ngộ, bạn rất dễ cảm thông.'], ['Love has its ups and downs, and old hurts still sway you.', 'Đường tình của bạn có lúc vui, có lúc buồn. Tới giờ, mỗi lần tính chuyện với ai, bạn vẫn còn đắn đo vì chuyện đau lòng ngày trước.'])] },
  { id: 'head', name: ['Head line', 'Đường trí đạo'], about: ['Thinking', 'Tư duy'], options: [
    o('straight', ['Long and straight', 'Dài và thẳng'], ['You think clearly and can concentrate for hours.', 'Bạn suy nghĩ mạch lạc, đã ngồi vào việc thì tập trung được rất lâu.'], ['You can let logic crowd out compassion.', 'Có khi bạn quá cứng nhắc, mải phân định đúng sai mà quên mất cái tình.']),
    o('curved', ['Curves downward', 'Cong xuống'], ['You’re full of ideas and your hunches are often right.', 'Bạn hay nghĩ ra những cách làm mới, lại có trực giác rất nhạy.'], ['Your imagination can get the better of you.', 'Có khi bạn mải tưởng tượng chuyện đâu đâu mà quên xem thực tế có làm được không.']),
    o('short', ['Short', 'Ngắn'], ['You decide quickly and get straight to work.', 'Bạn quyết việc rất nhanh, đã quyết rồi thì thích xắn tay vào làm ngay.'], ['You rush past details and have to go back to fix them.', 'Bạn làm nhanh quá nên hay sót chỗ này chỗ kia, tưởng xong rồi lại phải sửa.']),
    o('broken', ['Broken or wavy', 'Đứt hoặc gợn sóng'], ['You know when to change course.', 'Thấy cách làm cũ không ổn, bạn biết tìm cách khác ngay.'], ['You’re easily distracted and second-guess yourself.', 'Bạn dễ phân tâm, chọn xong rồi vẫn còn lưỡng lự không biết mình chọn đúng chưa.'])] },
  { id: 'life', name: ['Life line', 'Đường sinh đạo'], about: ['Vitality', 'Sức sống'], options: [
    o('wide', ['Wide, deep curve', 'Vòng rộng, đậm'], ['You’re lively and love having people around.', 'Bạn lúc nào cũng đầy sức sống, càng đông người càng vui.'], ['You say yes to everyone and wear yourself out.', 'Ai nhờ gì bạn cũng gật, ôm một lúc nhiều việc quá nên có ngày đuối sức mà chẳng dám nói.']),
    o('close', ['Hugs the thumb', 'Ôm sát ngón cái'], ['You pace yourself and feel happiest at home.', 'Bạn biết giữ sức, lại chẳng thấy đâu thoải mái bằng ở nhà.'], ['You play it too safe and tire easily.', 'Bạn khá mau mệt, lại hay dè dặt quá nên đôi khi bỏ lỡ dịp tốt.']),
    o('faint', ['Short or faint', 'Ngắn hoặc mờ'], ['You have a knack for finding easier ways to do things.', 'Bạn khéo tính, biết làm sao cho xong việc mà đỡ tốn sức.'], ['You often need someone to give you a nudge before you get started.', 'Thường phải có người thúc một chút, bạn mới có hứng bắt tay vào làm. Riêng chuyện sống thọ bao lâu thì nhìn đường chỉ tay này không biết được.']),
    o('broken', ['Broken', 'Đứt đoạn'], ['You take big changes in your stride.', 'Dù cuộc sống có thay đổi nhiều tới đâu, bạn vẫn biết cách thu xếp để quen dần với hoàn cảnh mới.'], ['You go through spells when very little feels settled.', 'Đời bạn có những lúc khá bấp bênh, khó tính trước được chuyện gì.'])] },
  { id: 'fate', name: ['Fate line', 'Đường định mệnh'], about: ['Career direction', 'Hướng sự nghiệp'], options: [
    o('clear', ['Clear and unbroken', 'Rõ, liền mạch'], ['You know where you’re going and stick to it.', 'Bạn biết rõ mình muốn làm gì, người khác có bàn ra cũng khó làm bạn đổi ý.'], ['You find it hard to change course when you need to.', 'Bạn đã quen làm theo cách nào thì khó bỏ cách đó, ngay cả khi tình thế buộc phải thay đổi.']),
    o('broken', ['Broken or shifting', 'Đứt hoặc lệch'], ['You’re good at starting over in a new line of work.', 'Dù đổi nghề, bạn vẫn biết cách gây dựng lại sự nghiệp.'], ['Each fresh start costs time and money.', 'Có điều, mỗi lần gây dựng lại từ đầu, bạn đều tốn khá nhiều thời gian và tiền bạc.']),
    o('absent', ['Faint or absent', 'Mờ hoặc không có'], ['You’re free to choose your own path.', 'Chuyện theo nghề nào là do bạn tự chọn, chẳng ai sắp đặt sẵn cho bạn.'], ['Without a nudge, you tend to give up halfway through.', 'Nếu không tự đặt ra nề nếp làm việc, bạn dễ quên mất lúc đầu mình định làm gì.'])] },
];

export const FACE: readonly Feature[] = [
  { id: 'shape', name: ['Face shape', 'Dáng mặt'], about: ['Temperament', 'Tính khí'], options: [
    o('oval', ['Oval', 'Trái xoan'], ['You’re tactful and soon find your feet anywhere.', 'Bạn khéo ăn khéo ở nên tới chỗ nào cũng mau quen người, quen việc.'], ['You’re reluctant to say what you really think.', 'Gặp lúc mỗi người một ý, bạn thường ngại nói rõ mình đồng ý với ai.']),
    o('round', ['Round', 'Tròn'], ['You’re warm and liven up a room.', 'Bạn sống tình cảm, dễ hòa đồng, đi tới đâu người ta cũng thấy vui hẳn lên.'], ['You like an easy life and dodge awkward conversations.', 'Bạn thích sống an nhàn, có chuyện khó nói thường tìm cách tránh nhắc tới.']),
    o('square', ['Square', 'Vuông'], ['You’re decisive and keep your word.', 'Đã quyết là bạn làm, đã hứa là giữ lời nên ai cũng tin cậy.'], ['Even when you know you’re wrong, you hate admitting it.', 'Bạn khá bướng, biết mình sai rồi mà nhiều khi vẫn chưa chịu nhận.']),
    o('long', ['Long', 'Dài'], ['You think things through and wait for the right moment.', 'Bạn nghĩ chuyện gì cũng thấu đáo, biết kiên nhẫn chờ tới lúc thuận tiện mới làm.'], ['You worry and keep people at arm’s length.', 'Bạn hay lo xa, lại thường giữ khoảng cách với người khác.']),
    o('heart', ['Heart or inverted triangle', 'Trái tim, tam giác ngược'], ['You think on your feet and come up with unexpected solutions.', 'Gặp chuyện khó, bạn nhanh trí nghĩ ra cách chẳng ai ngờ tới.'], ['You tend to run out of steam near the finish.', 'Mới bắt tay vào việc, bạn hăng lắm, tới lúc sắp xong lại hay đuối sức.'])] },
  { id: 'forehead', name: ['Forehead', 'Trán'], about: ['Early life and thinking', 'Thời trẻ và tư duy'], options: [
    o('high', ['High and broad', 'Cao, rộng'], ['You learn quickly and plan ahead.', 'Bạn học gì cũng mau hiểu, làm gì cũng biết tính đường xa.'], ['You sometimes dismiss advice that sounds simple.', 'Đôi khi bạn xem nhẹ một lời khuyên chỉ vì nghe quá đơn giản.']),
    o('medium', ['Medium', 'Vừa'], ['You know when to stop thinking and act.', 'Bạn tính trước tính sau vừa đủ, thấy ổn là bắt tay vào làm ngay.'], ['You play it safe and miss some big chances.', 'Bạn quen làm gì cũng phải chắc ăn nên ít khi dám thử cách nào táo bạo.']),
    o('low', ['Low or narrow', 'Thấp hoặc hẹp'], ['You’re practical and learn best by doing.', 'Vốn thực tế, bạn học nhanh nhất khi tự tay làm thử.'], ['Success takes longer for you, and theory soon tries your patience.', 'Bạn thường mất nhiều thời gian hơn người khác mới nên việc. Riêng khoản ngồi nghe giảng lý thuyết thì bạn mau ngán lắm.'])] },
  { id: 'brows', name: ['Eyebrows', 'Lông mày'], about: ['Siblings, friends, temper', 'Anh em, bạn bè, tính khí'], options: [
    o('thick', ['Thick', 'Rậm'], ['You’re strong-willed and stand by friends.', 'Bạn có chí, lại sống có tình có nghĩa. Thấy bạn bè gặp chuyện, bạn đâu có đành lòng đứng nhìn.'], ['You lose your temper and regret what you said afterwards.', 'Bạn dễ nổi nóng, nói xong rồi mới thấy mình hơi quá lời.']),
    o('thin', ['Thin or sparse', 'Mỏng, thưa'], ['You’re gentle and take care with what you do.', 'Bạn ăn nói nhẹ nhàng, làm việc cẩn thận nên ai ở gần cũng thấy dễ chịu.'], ['You get little help from friends and struggle to decide.', 'Lúc có việc, bạn ít khi nhờ cậy được bạn bè. Gặp chuyện phải tự mình quyết lấy, bạn lại hay đắn đo.']),
    o('arched', ['Arched', 'Cong'], ['You know what to say to put people at ease.', 'Bạn khéo lựa lời nên người nghe cũng vui lòng.'], ['A passing criticism can stay with you for days.', 'Bạn dễ tự ái, chỉ một lời góp ý cũng có thể làm bạn nghĩ mãi.']),
    o('straight', ['Straight', 'Ngang'], ['You speak plainly and listen to reason.', 'Bạn thẳng thắn, xét chuyện gì cũng dựa vào lý lẽ.'], ['Your brevity can come across as coldness.', 'Đôi khi người ta nghe giọng bạn lại tưởng bạn hơi lạnh lùng.'])] },
  { id: 'eyes', name: ['Eyes', 'Mắt'], about: ['Spirit and relationships', 'Thần thái và quan hệ'], options: [
    o('large', ['Large, open', 'To, mở rộng'], ['You’re expressive and open-hearted.', 'Bạn sống cởi mở, vui buồn gì cũng dễ lộ ra ngoài.'], ['You act on impulse and are easy to read.', 'Vui hay buồn, bạn cũng khó giấu được, lắm khi còn làm theo ý thích nhất thời.']),
    o('small', ['Small or narrow', 'Nhỏ, hẹp'], ['You’re patient enough to notice the smallest details.', 'Bạn tinh ý lại chịu khó để mắt nên chuyện nhỏ mấy cũng ít khi bỏ sót.'], ['It takes you a long time to trust someone.', 'Bạn khó tin người, phải quen lâu lắm mới chịu mở lòng.']),
    o('almond', ['Almond-shaped, upturned', 'Hạnh nhân, đuôi hếch'], ['You’re sharp and charming.', 'Bạn ăn nói có duyên, lại sắc sảo nên ai gặp rồi cũng nhớ lâu.'], ['You’re competitive and hard to please.', 'Tính bạn hay hơn thua, lại kỹ tính nên khá khó chiều.']),
    o('downturned', ['Downturned corners', 'Đuôi mắt cụp'], ['You’re kind and know how to listen.', 'Ai có chuyện buồn cũng muốn tìm tới bạn vì bạn hiền và biết lắng nghe.'], ['You give in even when it costs you.', 'Bạn hay nhường người khác, có khi chịu thiệt về phần mình cũng không lên tiếng.'])] },
  { id: 'nose', name: ['Nose', 'Mũi'], about: ['Money and ego', 'Tiền tài và lòng tự trọng'], options: [
    o('straight', ['High, straight bridge', 'Sống mũi cao, thẳng'], ['You’re confident and stick to your principles.', 'Bạn tự tin, sống có nguyên tắc, ít khi vì chút lợi trước mắt mà làm trái lòng mình.'], ['You’re often too proud to ask for help.', 'Lòng tự trọng cao quá nên có khổ mấy bạn cũng ngại nhờ người khác giúp.']),
    o('low', ['Low bridge', 'Sống mũi thấp'], ['You’re easygoing and never put on airs.', 'Bạn dễ gần, tính tình chân thật, nghĩ sao nói vậy.'], ['You give yourself too little credit for the work you do.', 'Bạn hay nghĩ công mình bỏ ra có đáng bao nhiêu đâu, thành thử làm nhiều mà được hưởng ít.']),
    o('fleshy', ['Round, fleshy tip', 'Đầu mũi tròn, đầy'], ['You earn well and share generously.', 'Bạn giỏi kiếm tiền, lại rộng rãi với những người quanh mình.'], ['Good food, nice clothes and holidays soon eat up your money.', 'Bạn thích ăn ngon mặc đẹp, tới lúc nghỉ ngơi cũng chịu chi cho thoải mái.']),
    o('hooked', ['Hooked or bumpy', 'Khoằm hoặc gồ'], ['You’ve got a good eye for a business opportunity.', 'Trong chuyện làm ăn, bạn rất nhạy bén, nhìn đâu cũng ra cơ hội kiếm lời.'], ['You keep such close tabs on favours that even friendship feels like a deal.', 'Bạn quen tính lời lỗ khi làm ăn, có khi ngay cả chuyện tình nghĩa cũng ngồi tính xem ai thiệt ai hơn.']),
    o('upturned', ['Upturned tip', 'Đầu mũi hếch'], ['You’re cheerful and say what you think.', 'Bạn cởi mở, vui vẻ, nghĩ gì nói nấy nên chẳng ai phải dè chừng.'], ['Money slips through your fingers.', 'Bạn khó giữ tiền, cầm trong tay chưa ấm thì đã có chỗ để tiêu.'])] },
  { id: 'ears', name: ['Ears', 'Tai'], about: ['Childhood and listening', 'Tuổi nhỏ và khả năng lắng nghe'], options: [
    o('lobed', ['Large with full lobes', 'To, dái tai dày'], ['You’re patient and had help growing up.', 'Bạn là người khá kiên nhẫn, từ nhỏ đã có người nâng đỡ.'], ['When things go well, you tend to stop trying.', 'Hễ mọi việc yên ổn là bạn dễ bằng lòng với những gì mình có, chẳng muốn cố thêm.']),
    o('small', ['Small', 'Nhỏ'], ['You’re quick on your feet and have made your own way.', 'Bạn nhanh nhẹn, phần lớn những gì có được hôm nay đều do tự tay mình làm ra.'], ['You act before the other person has finished speaking.', 'Người ta chưa nói hết câu, bạn đã bắt tay vào làm nên có khi làm sai ý.']),
    o('attached', ['Small or attached lobes', 'Dái tai nhỏ hoặc liền má'], ['You make up your mind without keeping anyone waiting.', 'Bạn quyết đoán lắm, dù có mấy cách để lựa cũng biết ngay mình muốn chọn cách nào.'], ['You’re impatient and find it hard to save.', 'Tính bạn ít kiên nhẫn, muốn dành dụm được chút tiền cũng khó.']),
    o('protruding', ['Protruding', 'Vểnh'], ['You’re curious and think for yourself.', 'Bạn ham tìm hiểu, có suy nghĩ riêng chứ không hùa theo số đông.'], ['You sometimes argue even when you agree.', 'Có lúc bạn cãi chỉ vì muốn cãi, chứ trong lòng cũng thấy người ta đúng.'])] },
  { id: 'mouth', name: ['Mouth and lips', 'Miệng và môi'], about: ['Speech and affection', 'Lời nói và tình cảm'], options: [
    o('full', ['Full lips', 'Môi dày'], ['When you love someone, it shows.', 'Bạn sống tình cảm, chân thành, thương ai là người đó biết ngay.'], ['You find it hard to deny yourself a treat.', 'Bạn dễ nuông chiều bản thân, thích gì là khó mà nhịn được.']),
    o('thin', ['Thin lips', 'Môi mỏng'], ['You speak well and know when to stop.', 'Bạn ăn nói khéo và biết dừng đúng lúc, giận mấy cũng ít khi để lỡ lời.'], ['You have a sharp tongue but hide your hurt.', 'Có khi bạn nói một câu nghe đau lắm, tới chừng người ta làm bạn buồn thì bạn lại giấu kỹ.']),
    o('wide', ['Wide mouth', 'Miệng rộng'], ['You’re generous and rally people to big ideas.', 'Bạn rộng rãi, dám tính chuyện lớn, lại biết cách rủ mọi người cùng làm với mình.'], ['In a good mood, you agree to more than you can manage.', 'Lúc vui bạn hứa nhiều quá, tới khi phải làm mới thấy không kham nổi.']),
    o('small', ['Small mouth', 'Miệng nhỏ'], ['People can trust you with their secrets.', 'Tính bạn kín đáo, cẩn thận, ai kể chuyện riêng cũng yên tâm.'], ['You won’t ask, then feel hurt when nobody guesses.', 'Bạn cần gì cũng ngại nói ra, rồi lại buồn vì chẳng ai biết.'])] },
  { id: 'cheeks', name: ['Cheekbones', 'Gò má'], about: ['Authority', 'Quyền lực'], options: [
    o('high', ['High, prominent', 'Cao, rõ'], ['You take charge and hold up well under pressure.', 'Có việc khó bạn dám đứng ra gánh vác, gặp chuyện không như ý cũng mau lấy lại tinh thần.'], ['You want a hand in everything, leaving little room for anyone else.', 'Bạn muốn nắm hết mọi việc trong tay, nên người làm chung dễ thấy ngộp.']),
    o('flat', ['Flat or soft', 'Phẳng hoặc mềm'], ['You’re easy to work with.', 'Tính bạn dễ chịu nên làm chung với ai cũng êm xuôi.'], ['You shy away from leading and miss out on credit.', 'Bạn ngại đứng ra chỉ huy nên tới lúc chọn người phụ trách, ít ai nghĩ tới bạn.'])] },
  { id: 'chin', name: ['Chin and jaw', 'Cằm và hàm'], about: ['Later life and willpower', 'Hậu vận và ý chí'], options: [
    o('strong', ['Broad or square', 'Rộng hoặc vuông'], ['You finish what you start.', 'Đã bắt tay vào việc gì là bạn làm cho tới nơi tới chốn.'], ['You remember a slight for a long time.', 'Ai làm bạn phật lòng thì bạn để bụng rất lâu, khó mà bỏ qua.']),
    o('round', ['Round, full', 'Tròn, đầy'], ['You’re kind, and life gets easier with age.', 'Bạn là người nhân hậu, về già được sống khá nhàn nhã.'], ['You let little disputes grow by avoiding them.', 'Bạn ngại mất lòng nên lần lữa mãi, tới chừng chịu nói ra thì chuyện đã lớn rồi.']),
    o('pointed', ['Pointed', 'Nhọn'], ['You’re ambitious and have a style of your own.', 'Bạn có nhiều tham vọng, lại tinh tế nên làm gì cũng có nét riêng.'], ['You’re restless and tend to leave later life unplanned.', 'Chưa tính được sau này về già mình sẽ sống ra sao là bạn còn lo ngay ngáy.']),
    o('receding', ['Receding', 'Lẹm'], ['You adapt quickly when plans go awry.', 'Bạn linh hoạt, có chuyện bất ngờ là xoay xở được ngay.'], ['Under pressure, you tend to quit just short of the finish.', 'Bị thúc ép quá, bạn dễ nản lòng mà bỏ ngang, dù vẫn còn đủ sức làm tiếp.'])] },
];

export const FEATURES: Record<PhotoKind, readonly Feature[]> = { palm: PALM, face: FACE };
export type Picks = Record<string, string>;

/** Keep only known features with a known option. Anything else a model returns is dropped. */
export function sanitizePicks(kind: PhotoKind, raw: unknown): Picks {
  const out: Picks = {};
  if (typeof raw !== 'object' || raw === null) return out;
  for (const f of FEATURES[kind]) {
    const v = (raw as Record<string, unknown>)[f.id];
    if (typeof v === 'string' && f.options.some((x) => x.id === v)) out[f.id] = v;
  }
  return out;
}
