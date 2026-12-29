/** Original short meanings for the 78 cards of the Rider-Waite-Smith tradition. */
import type { T } from '../i18n';

export type Suit = 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';
export interface Card { id: number; suit: Suit; rank: number; symbol: string; name: T; upright: T; reversed: T }

// English name | Vietnamese name | upright en | upright vi | reversed en | reversed vi
const MAJOR = `
The Fool|Chàng Khờ|A fresh start and a leap of trust.|Bạn sắp bắt đầu một việc mới, chưa biết rồi sẽ ra sao mà vẫn đủ can đảm bắt tay vào làm.|Recklessness; you skipped the basic checks.|Lần này bạn hơi liều, ngay cả những chuyện căn bản cần xem xét trước khi làm bạn cũng bỏ qua.
The Magician|Pháp Sư|You have the tools and the skill; use them.|Đồ nghề đã đủ, tay nghề cũng vững, giờ bạn chỉ việc bắt tay vào làm.|Tricks, bluffing, or talent left unused.|Có thể ai đó đang giở trò hoặc nói một thành mười, cũng có thể bạn có tài mà để phí, chưa đem ra dùng.
The High Priestess|Nữ Tư Tế|Listen inward; not everything is visible yet.|Vẫn còn những chuyện bạn chưa biết hết, nên lúc này bạn cứ tin vào linh cảm của mình.|Secrets, or a gut feeling you keep ignoring.|Có thể ai đó đang giấu bạn chuyện gì, hoặc bạn đã linh cảm được rồi mà vẫn làm ngơ.
The Empress|Hoàng Hậu|Growth, care and comfort.|Việc bạn dày công chăm chút bấy lâu nay đang tiến triển tốt đẹp, trong nhà cũng đủ đầy.|Smothering others or neglecting yourself.|Có khi bạn lo cho người ta kỹ quá khiến họ thấy ngột ngạt, có khi bạn mải lo cho họ đến quên cả bản thân.
The Emperor|Hoàng Đế|Structure, authority, responsibility.|Mọi việc đã có khuôn phép rõ ràng, lại có người đứng ra nhận trách nhiệm.|Rigid control, or nobody in charge.|Có thể người nắm quyền quá cứng nhắc trong mọi việc, hoặc chẳng có ai chịu đứng ra lo liệu công việc chung.
The Hierophant|Giáo Hoàng|Tradition, teaching, doing it the proven way.|Bạn được thầy chỉ cho cách làm mà bao người đi trước đã thử qua và thấy có kết quả.|Rules followed blindly, or a needed break from them.|Bạn quen làm theo lệ cũ, chưa từng hỏi vì sao phải làm như vậy. Biết đâu lần này đã đến lúc bạn nên phá lệ.
The Lovers|Tình Nhân|A real bond and a choice made from your values.|Hai người thật lòng gắn bó với nhau, bạn chọn như vậy cũng hợp với những gì bạn coi trọng.|Mismatch, temptation, or avoiding the choice.|Có thể hai người đang bất đồng, một trong hai người bị cám dỗ, hoặc bạn đang né chuyện mình phải quyết.
The Chariot|Cỗ Xe|Victory by willpower and direction.|Bạn biết rõ mình muốn gì, lại quyết tâm làm tới cùng nên giành được phần thắng.|Losing the reins; pushing without a course.|Bạn đã để tuột dây cương, chưa biết phải đi ngả nào mà vẫn cố thúc ngựa chạy.
Strength|Sức Mạnh|Quiet courage and patience tame the lion.|Trông bạn hiền vậy chứ gan dạ lại kiên nhẫn, đến sư tử bạn cũng có thể thuần phục được.|Self-doubt or a temper that runs you.|Có thể bạn đang thiếu tự tin, hoặc đang nóng giận mà đã vội quyết chuyện quan trọng.
The Hermit|Ẩn Sĩ|Time alone brings the answer.|Bạn tạm gác chuyện khiến mình bận tâm sang một bên, ở một mình suy nghĩ ít lâu rồi sẽ tìm ra câu trả lời.|Isolation that has stopped helping.|Bạn đã thu mình lâu quá rồi, ở một mình thêm nữa cũng chẳng giúp bạn được gì.
Wheel of Fortune|Bánh Xe Số Phận|The cycle turns; use the change.|Vận bạn đang đổi, bạn nên xem tình hình sắp tới ra sao rồi tùy cơ ứng biến.|A downswing, or repeating the same loop.|Có thể vận bạn đang xuống, cũng có thể bạn lại mắc vào chuyện cũ, loay hoay mãi vẫn chưa thoát ra được.
Justice|Công Lý|Fairness, facts, and consequences.|Bạn nên xem chuyện xảy ra thế nào rồi phân xử cho công bằng, ai làm người ấy chịu.|Bias, or dodging responsibility.|Có người phân xử thiên vị trong chuyện này, hoặc có người đang tìm cách trốn tránh trách nhiệm.
The Hanged Man|Người Treo Ngược|Pause and see it from the other side.|Bạn thử ngưng tay một lát, nghĩ xem còn cách nào khác để hiểu chuyện này không.|Stalling, or a sacrifice nobody asked for.|Có khi bạn chần chừ mãi chưa chịu quyết, có khi chẳng ai nhờ mà bạn đã tự nhận phần thiệt về mình.
Death|Cái Chết|An ending that makes room. It is not literal death.|Một chuyện vừa kết thúc nên bạn có dịp bắt đầu chuyện mới. Chữ chết trên lá bài này không có nghĩa là có người chết.|Clinging to what is already over.|Chuyện đã xong rồi mà bạn vẫn chưa đành buông tay.
Temperance|Tiết Độ|Moderation and patient mixing.|Bạn biết giữ chừng mực, chỗ nào chưa thuận thì kiên nhẫn điều chỉnh dần cho êm.|Excess, or a balance that keeps slipping.|Có chuyện bạn đang làm quá tay, hoặc bạn cứ nghiêng về bên này một hồi rồi lại ngả hẳn sang bên kia.
The Devil|Ác Quỷ|Attachment, habit or a deal that binds you.|Bạn đang vướng bận vì quá quyến luyến một thứ gì đó, vì một thói quen khó bỏ hoặc vì đã trót giao kèo với người ta.|You start to see the chain and loosen it.|Bạn đã nhận ra mình vướng ở đâu và bắt đầu gỡ được từng chút một.
The Tower|Tòa Tháp|Sudden collapse of something built on error.|Chuyện bạn tưởng đã chắc ăn bỗng đổ bể vì ngay từ đầu đã có chỗ tính sai.|A crash delayed or narrowly avoided; the crack remains.|Có thể bạn chỉ tránh được đổ vỡ lần này, cũng có thể bạn vừa thoát hiểm trong gang tấc. Dù sao, nguyên do khiến mọi chuyện suýt đổ bể vẫn còn.
The Star|Ngôi Sao|Hope and healing after the storm.|Qua cơn sóng gió, bạn đã nguôi ngoai phần nào và bắt đầu hy vọng mọi chuyện rồi sẽ khá hơn.|Discouragement; hope without a plan.|Có lúc bạn nản lòng, có lúc lại hy vọng mà chưa biết phải làm gì cho được như ý.
The Moon|Mặt Trăng|Uncertainty, fears and mixed signals.|Chuyện chưa rõ đầu đuôi, lúc xem ra thế này, lúc lại hóa ra thế khác nên bạn dễ sợ bóng sợ gió.|The fog lifts; a truth may sting.|Bạn dần hiểu rõ đầu đuôi câu chuyện, có điều biết rồi có khi lại thấy hơi xót lòng.
The Sun|Mặt Trời|Clarity, warmth and success.|Mọi chuyện đã rõ ràng, công việc lại thành công như ý nên bạn thấy ấm lòng.|Joy dimmed, or too much optimism.|Có chuyện khiến bạn vui chưa trọn, hoặc bạn đang nghĩ mọi việc thuận lợi hơn thực tế.
Judgement|Phán Xét|A wake-up call and an honest review.|Đã đến lúc bạn tỉnh ra, nhìn lại những gì mình làm và tự xét cho công bằng.|Harsh self-judgement, or ignoring the call.|Có lẽ bạn đang quá khắt khe với mình, hoặc đã biết rõ chuyện gì rồi mà vẫn cố tình làm ngơ.
The World|Thế Giới|Completion; a cycle ends well.|Bạn vừa đi hết một chặng đường và thấy mãn nguyện vì mọi việc đều kết thúc tốt đẹp.|Almost done, with loose ends left.|Chuyện đã gần xong, chỉ còn vài việc lặt vặt chưa giải quyết hết.
`;
const MINOR: Record<Exclude<Suit, 'major'>, string> = {
  wands: `
A spark: new idea, new drive.|Bạn vừa nảy ra một ý mới và đang hăng hái muốn bắt tay vào ngay.|False start; enthusiasm without fuel.|Bạn hào hứng lắm, có điều mới bắt tay vào làm đã thấy mình không đủ sức theo tới cùng.
Planning the next horizon.|Bạn bắt đầu tính xa hơn, xem làm xong việc này rồi sẽ làm gì tiếp theo.|Fear of leaving the known.|Muốn đi thì bạn cũng muốn, chỉ ngại phải rời chỗ quen.
Expansion; first results on the way.|Bạn đang mở rộng công việc và sắp thấy kết quả đầu tiên.|Delays, plans too short-sighted.|Mọi việc chậm hơn bạn dự tính, một phần vì hồi đầu bạn chưa liệu hết những chuyện về sau.
Celebration and a stable base.|Mọi việc đã đâu vào đó, giờ mọi người có thể ngồi lại ăn mừng với nhau rồi.|Tension at home, a party postponed.|Không khí trong nhà đang căng thẳng, chuyện vui đã định cũng phải dời lại.
Competition and noisy disagreement.|Ai cũng muốn hơn người khác một chút, thành ra cãi nhau ồn ào.|Conflict avoided or finally ending.|Có thể bạn đang tìm cách tránh cãi nhau, hoặc cuộc cãi vã giữa đôi bên đã gần lắng xuống.
Public success and praise.|Thấy bạn làm nên chuyện, ai nấy đều công nhận tài của bạn và lên tiếng khen.|Ego, or credit that does not come.|Có khi bạn tự đánh giá mình quá cao, cũng có khi bạn bỏ bao công sức mà chẳng ai biết cho.
Holding your ground under pressure.|Bị dồn từ nhiều phía mà bạn vẫn giữ được chỗ đứng của mình.|Worn out from defending.|Bạn đã kiệt sức vì hết chuyện này tới chuyện khác, chuyện nào bạn cũng phải đứng ra chống đỡ.
Fast movement, news, momentum.|Mọi việc bỗng tiến nhanh hẳn lên, tin này vừa tới đã có tin khác theo sau.|Rushing, crossed messages.|Ai nấy đều vội nên cùng một lời nhắn mà mỗi người hiểu một kiểu.
Tired but still standing; one more push.|Bạn đã mệt lắm rồi, nhưng trụ được tới đây thì chỉ cần ráng thêm chút nữa thôi.|Paranoia or stubborn defence.|Có khi bạn nghi ngờ người ta quá đáng, có khi lại một mực đề phòng, ai nói gì cũng không nghe.
Too much on your back.|Bạn ôm đồm tới mức quá sức mình rồi.|Dropping or sharing the load.|Bạn đang bớt đi vài việc hoặc nhờ người khác gánh vác cùng mình.
Curious messenger, eager to try.|Người mang tin đến có tính tò mò, thấy điều gì mới cũng muốn thử cho biết.|Big talk, little follow-through.|Người này nói nghe hăng hái lắm, tới chừng làm lại chẳng được bao nhiêu.
Bold action and adventure.|Bạn vốn thích phiêu lưu nên đã quyết làm chuyện gì là dám làm tới cùng.|Impatience, burning bridges.|Chỉ vì nóng vội một chút mà bạn tự làm khó mình, giờ muốn lui cũng hết đường lui.
Confident, warm, magnetic.|Người này tự tin, lại có cái vẻ thân tình khiến ai gặp cũng muốn làm quen.|Jealous or demanding.|Người này hay ghen hoặc đòi hỏi ở người khác quá nhiều.
Visionary leader.|Đây là người có tài dẫn dắt, biết nhìn xa trông rộng.|Bossy, promises too much.|Có người chuyện gì cũng muốn tự mình quyết, đã vậy còn hứa cả những việc quá sức mình.`,
  cups: `
A new feeling; the heart opens.|Bạn bắt đầu rung động và sẵn lòng đón nhận tình cảm mới này.|Blocked feelings, love poured in the wrong place.|Có chuyện bạn muốn nói mà mở miệng ra lại nghẹn, hoặc bạn đã lỡ thương nhầm người.
Mutual attraction and partnership.|Hai người phải lòng nhau, làm việc chung cũng rất ăn ý.|Imbalance, or a rift.|Có thể một người vun vén nhiều hơn người kia, hoặc tình cảm giữa hai người đã rạn nứt.
Friendship and celebration.|Bạn bè tụ họp ăn uống vui vẻ, bạn có bao nhiêu chuyện cũng có người ngồi nghe.|Gossip, overindulgence, a third person.|Bạn có thể vì vui quá đà mà mang tiếng, hoặc có người thứ ba xen vào chuyện tình cảm của bạn.
Boredom; you miss the offer in front of you.|Bạn đang chán đến nỗi có người mang cơ hội tốt tới tận nơi mà bạn cũng bỏ lỡ.|Interest returns.|Sau một thời gian chán nản, bạn bắt đầu thấy có hứng trở lại.
Grief over what spilled; something still stands.|Bạn mải tiếc mấy cốc đã đổ, quên nhìn sang bên cạnh xem mình vẫn còn mấy cốc đầy.|Acceptance and moving on.|Bạn đã chấp nhận chuyện mất mát vừa rồi và bắt đầu tính chuyện sau này.
Nostalgia and kindness.|Nghĩ tới chuyện xưa, bạn nhớ nhất là những người từng đối tốt với mình.|Stuck in the past.|Bạn vẫn còn vướng chuyện cũ nên chưa tính được chuyện sau này.
Many options, few of them real.|Thoạt nhìn bạn có nhiều cách để chọn, nhưng xét kỹ thì ít cách nào làm được.|A clear choice at last.|Sau một hồi đắn đo, bạn đã biết mình nên đi đường nào.
Walking away from what no longer feeds you.|Bạn quyết định ra đi vì ở lại cũng chẳng còn thấy vui hay thiết tha gì nữa.|Staying out of fear.|Bạn ở lại chỉ vì sợ, chứ trong lòng đã muốn đi rồi.
Satisfaction; a wish granted.|Điều bạn hằng mong ước đã thành, bạn thấy mãn nguyện lắm.|Smugness, or wanting the wrong thing.|Có thể bạn đã quá đắc ý, hoặc thứ bạn ao ước bấy lâu lại chẳng hợp với bạn.
Harmony at home.|Người trong nhà hòa thuận, chỉ cần ngồi lại với nhau là đã thấy vui.|A perfect picture that hides cracks.|Người ngoài nhìn vào cứ tưởng nhà bạn êm ấm, thật ra trong nhà đã có chuyện bất hòa mà chưa ai nói ra.
A sweet message or creative impulse.|Có người nhắn bạn mấy lời ngọt ngào, hoặc bạn vừa nghĩ ra một ý hay và muốn thử làm ngay.|Moodiness, immaturity.|Người này tính khí sáng nắng chiều mưa, đôi lúc cư xử còn trẻ con lắm.
A romantic offer, following the heart.|Có người ngỏ lời tình tứ với bạn, nghe xong bạn muốn chiều theo lòng mình.|Charm without commitment.|Người ta nói với bạn ngọt lắm, tới chừng bạn hỏi chuyện lâu dài lại im re.
Compassion and intuition.|Bạn hay thương người, nhiều khi người ta chưa mở lời, bạn đã hiểu họ đang buồn chuyện gì.|Drowning in other people's feelings.|Bạn lo buồn theo chuyện của người khác đến nỗi gần như quên mất cả chuyện của mình.
Calm, mature emotion.|Người này chín chắn, dù trong lòng có rối bời vẫn giữ được bình tĩnh.|Coldness or emotional manipulation.|Có người tỏ ra lạnh nhạt, hoặc lợi dụng tình cảm của người khác để buộc họ làm theo ý mình.`,
  swords: `
Clear truth; a mental breakthrough.|Giờ đã biết rõ sự thật, bạn hiểu ra cả những chuyện trước đây nghĩ mãi không thông.|Confusion, harsh words.|Lúc đầu óc rối bời, bạn dễ lỡ lời nói những câu cay nghiệt.
A stalemate; you refuse to look.|Chuyện chưa giải quyết được, một phần vì bạn chưa chịu nhìn thẳng vào sự thật.|The decision is forced.|Đến lúc bạn phải quyết rồi, chẳng thể lần lữa thêm nữa.
Heartbreak, painful truth.|Bạn đau lòng khi biết chuyện gì đã thật sự xảy ra.|Slow healing.|Bạn vẫn còn đau lòng, dù mỗi ngày đã nguôi ngoai một chút.
Rest is required.|Bạn cần nghỉ một quãng cho lại sức rồi hãy tính tiếp.|Burnout, or restless rest.|Có khi bạn đã mệt đến kiệt sức, có khi được nghỉ rồi mà trong lòng vẫn chưa yên.
Winning at too high a price.|Lần này bạn thắng, có điều tính ra bạn mất nhiều hơn được.|Making up, or a lingering grudge.|Có thể đôi bên sẽ làm hòa, cũng có thể vẫn còn để bụng, chưa tha thứ cho nhau.
Leaving rough water for calmer water.|Bạn đã qua được quãng khó khăn nhất, cuộc sống cũng dần yên ổn hơn.|Unfinished baggage.|Đi rồi mà bạn vẫn còn vướng những chuyện cũ chưa giải quyết xong.
Deception, or a strategy kept quiet.|Có người nói dối, hoặc đang ngấm ngầm tính chuyện gì đó mà chưa cho ai hay.|The truth comes out.|Chuyện giấu bấy lâu nay cuối cùng cũng lộ ra.
Feeling trapped, mostly by thoughts.|Bạn tưởng mình chẳng làm gì được, phần nhiều vì nghĩ tới đâu bạn cũng thấy vướng.|Seeing the way out.|Bạn bắt đầu biết phải làm sao để thoát khỏi cảnh khó xử này.
Anxiety at night; fear bigger than fact.|Đêm nằm bạn cứ trằn trọc vì lo, dù thật ra chuyện chưa đáng sợ như bạn tưởng.|The worst passes; talk to someone.|Lúc tệ nhất đã qua, giờ bạn nên tìm ai đó để tâm sự.
A painful end; it cannot get lower.|Chuyện đã kết thúc, bạn đau lòng lắm, nhưng lúc tệ nhất cũng đã tới rồi.|Recovery starts.|Sau những gì vừa qua, bạn đã bắt đầu gượng dậy.
Sharp curiosity, watching closely.|Người này hay tò mò, lại tinh ý nên có chuyện gì cũng để ý rất kỹ.|Gossip, spying.|Có người đang buôn chuyện và lén theo dõi người khác.
Fast, direct, fearless.|Người này nhanh nhẹn, thẳng thắn và chẳng ngán khó khăn.|Aggression without thought.|Có người chưa kịp nghĩ ngợi gì đã hùng hổ xông vào.
Honest, independent judgement.|Bạn có chính kiến và dám nói thẳng những gì mình nghĩ.|Bitterness, cutting remarks.|Người này trong lòng còn nhiều cay đắng nên mở miệng ra là dễ làm người khác đau.
Logic, ethics, authority.|Bạn nói chuyện có lý lẽ, làm việc lại giữ nguyên tắc, khiến người khác phải nể.|Cold use of power.|Có người cậy quyền, cứ thế xử việc mà chẳng đếm xỉa tới tình cảm của ai.`,
  pentacles: `
A solid opportunity in money or work.|Bạn đang có một cơ hội tốt để kiếm tiền hoặc tiến xa hơn trong công việc.|A missed chance, weak planning.|Vì lúc đầu tính chưa kỹ nên bạn để lỡ một dịp tốt.
Juggling priorities and cash flow.|Bạn đang phải xoay xở nhiều việc và nhiều khoản tiền cùng lúc.|Dropping a ball; overspending.|Bạn lo được việc này lại quên mất việc kia, tiền nong cũng tiêu quá tay.
Teamwork and craft.|Mỗi người giỏi một nghề, cùng góp sức nên làm việc gì cũng đâu ra đó.|Sloppy work, poor cooperation.|Ai nấy đều làm qua loa, tới lúc làm chung lại chẳng ăn ý với nhau.
Saving, security, holding tight.|Bạn chắt chiu từng đồng, có giữ chặt tiền trong tay mới yên tâm.|Greed, or finally letting go.|Có khi bạn tham quá, có khi lại là lúc bạn chịu buông thứ mình giữ khư khư bấy lâu.
Hardship; help is nearer than you think.|Lúc thiếu trước hụt sau thế này, có người ở ngay gần bạn có thể giúp một tay mà bạn chưa nghĩ tới.|Recovery from loss.|Sau một lần mất mát, bạn đang dần gượng lại được.
Giving and receiving fairly.|Hai bên có qua có lại, chẳng ai phải chịu thiệt.|Strings attached, debt.|Người ta bằng lòng giúp bạn nhưng có kèm điều kiện, hoặc bạn đang vướng nợ nần.
Patience; check whether the crop is worth it.|Bạn nên đợi thêm một thời gian, xem kết quả có đáng với công mình bỏ ra không.|Effort in the wrong field.|Bạn đã bỏ bao công sức vào một việc không đáng làm.
Steady practice makes skill.|Nhờ chịu khó tập luyện mỗi ngày, bạn làm càng lúc càng vững tay.|Perfectionism or dull routine.|Có khi bạn đòi việc gì cũng phải hoàn hảo, có khi lại phát chán vì ngày nào cũng làm ngần ấy việc.
Independence and earned comfort.|Bạn đã tự lo được cho mình, giờ có thể thong thả hưởng những gì chính tay mình làm ra.|Living beyond your means.|Bạn đang tiêu xài quá khả năng của mình.
Family wealth, long-term security.|Nhờ có của ăn của để tích góp bấy lâu, cả nhà bạn có thể yên tâm tính chuyện lâu dài.|Quarrels over money or inheritance.|Người trong nhà đang tranh cãi về tiền bạc hoặc về cách chia gia tài ông bà để lại.
A learner with a practical plan.|Bạn còn đang học việc mà đã tính được đường làm ăn khá sát với thực tế.|Procrastination.|Bạn cứ lần lữa mãi chưa chịu làm.
Reliable, slow, thorough.|Người này đáng tin, làm việc chậm mà kỹ.|Stuck, stubborn, or bored.|Có thể bạn đang bí đường, quá cố chấp hoặc đã chán ngấy việc mình làm.
Practical care and good management.|Bạn khéo quán xuyến, biết từng người cần gì để lo cho chu đáo.|Work-life imbalance.|Bạn khó thu xếp cho ổn thỏa cả công việc lẫn chuyện riêng.
Prosperity through discipline.|Nhờ làm ăn có nề nếp, bạn đã gây dựng được của cải.|Money above everything.|Bạn coi tiền bạc hơn mọi thứ.`,
};

const SUITS: Record<Exclude<Suit, 'major'>, { symbol: string; name: T }> = {
  wands: { symbol: '♣', name: ['Wands', 'Gậy'] }, cups: { symbol: '♥', name: ['Cups', 'Cốc'] },
  swords: { symbol: '♠', name: ['Swords', 'Kiếm'] }, pentacles: { symbol: '♦', name: ['Pentacles', 'Tiền'] },
};
export const SUIT_THEMES: Record<Suit, T> = {
  major: ['a major life theme', 'chủ đề lớn của cuộc đời'], wands: ['drive and work', 'động lực, công việc'], cups: ['feelings and relationships', 'tình cảm, quan hệ'],
  swords: ['thoughts and conflict', 'suy nghĩ, xung đột'], pentacles: ['money and the body', 'tiền bạc, cơ thể'],
};
const RANKS: readonly T[] = [
  ['Ace', 'Át'], ['Two', 'Hai'], ['Three', 'Ba'], ['Four', 'Bốn'], ['Five', 'Năm'], ['Six', 'Sáu'], ['Seven', 'Bảy'], ['Eight', 'Tám'],
  ['Nine', 'Chín'], ['Ten', 'Mười'], ['Page', 'Tiểu đồng'], ['Knight', 'Hiệp sĩ'], ['Queen', 'Nữ hoàng'], ['King', 'Vua'],
];
const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

const majors = MAJOR.trim().split('\n').map((row, i): Card => {
  const [en, vi, ue, uv, re, rv] = row.split('|') as [string, string, string, string, string, string];
  return { id: i, suit: 'major', rank: i, symbol: ROMAN[i]!, name: [en, vi], upright: [ue, uv], reversed: [re, rv] };
});
const minors = (Object.keys(SUITS) as (keyof typeof SUITS)[]).flatMap((suit, s) =>
  MINOR[suit].trim().split('\n').map((row, i): Card => {
    const [ue, uv, re, rv] = row.split('|') as [string, string, string, string];
    const [r, n] = [RANKS[i]!, SUITS[suit]];
    return { id: 22 + s * 14 + i, suit, rank: i + 1, symbol: n.symbol, name: [`${r[0]} of ${n.name[0]}`, `${r[1]} ${n.name[1]}`], upright: [ue, uv], reversed: [re, rv] };
  }));
export const DECK: readonly Card[] = [...majors, ...minors];
