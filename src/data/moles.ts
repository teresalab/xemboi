/** Traditional mole readings by face zone. Coordinates sit on a 200 x 260 front-view diagram. */
import type { T } from '../i18n';

export interface MoleZone { id: string; name: T; x: number; y: number; omen: 'good' | 'mixed' | 'hard'; good: T; bad: T }

// id | x | y | omen | name en | name vi | good en | good vi | bad en | bad vi
const RAW = `
hairline|100|38|mixed|Centre of hairline|Giữa chân tóc|You learnt to fend for yourself early on.|Bạn quen tự lo cho mình từ khi còn nhỏ.|You sometimes clash with your parents or your boss.|Với cha mẹ hoặc cấp trên, bạn dễ xung khắc.
forehead|100|62|mixed|Mid-forehead|Giữa trán|You’re ambitious and quick to pick things up.|Bạn có nhiều tham vọng và học cái gì cũng nhanh.|Your early career has its ups and downs, and your pride bruises easily.|Thuở mới đi làm, bạn nhiều phen lên xuống, có lần lỡ dịp tiến thân vì tính kiêu hãnh của mình.
templeSide|48|80|mixed|Temple|Thái dương|You love to travel and earn well away from home.|Bạn thích đi đây đi đó và dễ kiếm được tiền ở xa nhà.|You get restless and often change plans at the last minute.|Bạn hay bồn chồn, có khi tới phút chót lại đổi ý.
browAbove|70|84|good|Above the eyebrow|Trên lông mày|Money comes easily, and friends lend a hand.|Chuyện tiền bạc bạn khéo tính, lại hay được bạn bè đỡ đần.|You spend to keep others happy.|Nhiều khi bạn tiêu tiền chỉ để làm vui lòng người khác.
browIn|66|96|good|Within the eyebrow|Trong lông mày|You keep your talent hidden, like a pearl in the grass.|Bạn có tài, tiếc là chưa mấy người biết tới.|You and your siblings can be rivals.|Anh chị em trong nhà dễ ganh đua với nhau.
glabella|100|98|hard|Between the eyebrows|Ấn đường|Once you focus, you’re hard to sway.|Đã dồn tâm trí vào việc gì, bạn quyết làm cho bằng được.|You worry and hesitate until even big opportunities pass you by.|Vì hay lo trước lo sau, bạn cứ chần chừ rồi để lỡ cả những cơ hội lớn.
eyelid|66|109|mixed|Upper eyelid|Mí mắt trên|You’ve got a sharp eye and good taste.|Bạn tinh ý, lại có con mắt biết nhìn cái đẹp.|Family property is a source of quarrels.|Người trong nhà dễ cãi nhau vì chuyện tài sản chung.
eyeCorner|44|116|hard|Outer corner of the eye|Đuôi mắt|People warm to you the moment you meet.|Bạn có duyên, ai mới gặp lần đầu cũng dễ đem lòng quý mến.|Love gets messy when the boundaries aren’t clear.|Bạn dễ gặp rắc rối trong chuyện tình cảm nên cần phân biệt cho rõ đâu là tình bạn, đâu là tình yêu.
underEye|66|131|hard|Under the eye|Dưới mắt (lệ đường)|You’re devoted to your family, especially your children.|Bạn rất nặng tình với gia đình, nhất là với con cái.|With the ‘tear mole’, you carry other people’s sorrows.|Dân gian gọi đây là nốt ruồi lệ, vì người có nốt này nghe ai kể chuyện buồn cũng buồn lây, có khi về nhà vẫn còn nghĩ ngợi.
bridge|100|118|mixed|Top of the nose bridge|Sơn căn|You bounce back from setbacks.|Dù có lần thất bại, bạn vẫn đủ sức làm lại từ đầu.|Stress wears you out, and your love life may hit a break.|Bạn dễ xuống sức mỗi khi gặp chuyện căng thẳng, đường tình duyên cũng có lần dang dở.
noseMid|100|136|hard|Bridge of the nose|Sống mũi|You work hard for every penny.|Bạn phải làm lụng vất vả mới kiếm được đồng tiền.|Your money often goes straight back out to sort out other people’s problems.|Tiền vừa vào tay đã hết, nhiều khi vì bạn phải lo chuyện của người khác.
noseTip|100|152|mixed|Tip of the nose|Đầu mũi|You’ve got charm and a knack for making money.|Bạn biết cách kiếm tiền, lại có sức hút riêng.|You’re impulsive in love and at the till.|Lúc tiêu tiền hay lúc yêu, bạn đều dễ làm theo ý thích nhất thời.
nostril|86|155|hard|Side of the nostril|Cánh mũi|You give freely without keeping score.|Bạn rộng rãi với mọi người, ít khi tính toán.|Money slips through your fingers. Saving is hard.|Tiền của bạn hay hao hụt, muốn để dành cũng khó.
cheekbone|52|142|mixed|Cheekbone|Gò má|You’re good at taking charge.|Bạn giỏi quán xuyến công việc chung.|You get into power struggles, and someone you trust may betray you.|Bạn dễ bị lôi vào chuyện tranh quyền, có khi chính người bạn tin cậy lại quay lưng với bạn.
cheek|56|170|mixed|Cheek|Má|You’re warm and easy to talk to.|Bạn niềm nở, ai ở gần cũng thấy ấm lòng và dễ bắt chuyện với bạn.|You say yes too often and get caught up in gossip.|Bạn hay bị người ta đàm tiếu, tính lại cả nể nên ai nhờ gì cũng khó từ chối.
philtrum|100|170|mixed|Philtrum|Nhân trung|You care for your children and your home.|Bạn thương con và chịu khó lo cho nhà cửa.|You often worry about family matters.|Chuyện trong nhà hay làm bạn phải lo nghĩ.
upperLip|88|181|good|Above the upper lip|Viền môi trên|Good food comes your way, and you’ve got charm.|Bạn thích ăn ngon, lại khéo ăn nói nên dễ thuyết phục người khác.|You speak too soon and go back for thirds.|Vội nói thì bạn hay lỡ lời, gặp món ngon cũng dễ ăn quá no.
lip|108|189|mixed|On the lip|Trên môi|You’re affectionate and show it.|Bạn sống có tình, thương ai cũng biết cách cho người đó hay.|One loose remark can land you in trouble.|Bạn dễ gặp rắc rối chỉ vì một câu nói.
lowerLip|100|205|mixed|Below the lower lip|Dưới môi|You enjoy life and make guests feel at home.|Bạn biết hưởng thụ cuộc sống và rất hiếu khách.|You move too often to settle into a routine.|Bạn hay đổi chỗ ở nên giờ giấc sinh hoạt khó giữ cho đều đặn.
chin|100|225|good|Chin|Cằm|You’re determined, and life gets steadier with age.|Bạn đã quyết chuyện gì thì ít khi đổi ý, cuộc sống càng về sau càng ổn định.|You’re stubborn and take time to accept change.|Tính bạn khá bướng, mỗi khi có gì thay đổi, bạn phải mất một thời gian mới quen được.
jaw|58|205|mixed|Jaw|Quai hàm|You stick with what you believe in.|Đã chọn làm việc gì, bạn bền lòng theo đuổi tới cùng.|You remember a slight for a long time.|Ai làm bạn giận thì bạn nhớ rất lâu.
ear|22|125|good|Ear|Tai|Your family respects you for your sharp mind.|Bạn thông minh, lại được người trong nhà nể trọng.|You hear only what you want to hear.|Có lúc bạn chỉ chịu nghe những điều mình muốn nghe.
`;

/** Zones off the centre line exist on both sides; the mirrored one carries the same reading. */
export const MOLE_ZONES: readonly MoleZone[] = RAW.trim().split('\n').map((r) => {
  const [id, x, y, omen, ne, nv, ge, gv, be, bv] = r.split('|') as string[] & { length: 10 };
  return { id: id!, x: Number(x), y: Number(y), omen: omen as MoleZone['omen'], name: [ne!, nv!], good: [ge!, gv!], bad: [be!, bv!] };
});

export type Side = 'left' | 'right' | 'centre';
export interface MoleHit { zone: MoleZone; side: Side }

/** Nearest zone to a tap, or null when it is outside the face. `side` is the person's own side. */
export function locateMole(x: number, y: number): MoleHit | null {
  const onFace = ((x - 100) / 74) ** 2 + ((y - 128) / 116) ** 2 <= 1;
  const onEar = (Math.abs(x - 22) <= 12 || Math.abs(x - 178) <= 12) && Math.abs(y - 125) <= 26;
  if (!onFace && !onEar) return null;
  const mirrored = x > 100 ? 200 - x : x;
  let best = MOLE_ZONES[0]!;
  let min = Infinity;
  for (const z of MOLE_ZONES) {
    if ((z.id === 'ear') !== (onEar && !onFace)) continue;
    const zx = z.x > 100 ? 200 - z.x : z.x;
    const dist = Math.hypot(mirrored - zx, y - z.y);
    if (dist < min) { min = dist; best = z; }
  }
  const central = Math.abs(best.x - 100) < 1;
  // The diagram faces the viewer, so its left half is the person's right side.
  return { zone: best, side: central ? 'centre' : x < 100 ? 'right' : 'left' };
}
