# Ghi chú độ chính xác / Accuracy notes

**Tóm tắt tiếng Việt.** “Chính xác” ở đây nghĩa là tính đúng theo phương pháp đã nêu, không phải bói đúng.

- **Lịch âm:** đối chiếu từng ngày từ 1900 tới 2100. Chỉ lệch ở vài tháng có trăng non hoặc phân, chí rơi sát nửa đêm.
- **Tử Vi:** đối chiếu 4.000 lá số với lasotuvi, hàng trăm lá với iztro và 1.500 ngày với hai bộ tính Việt Nam khác. Các phái khác nhau ở vài sao, bảng bên dưới ghi rõ trang này chọn cách nào.
- **Ngày tốt:** trực, sao, giờ hoàng đạo khớp lunar-javascript. Điểm số là do dự án tự đặt.
- **Chiêm tinh:** vị trí hành tinh lệch dưới 20 giây cung so với PyEphem.
- **Bài, xăm, quẻ:** rút ngẫu nhiên thật, không lá nào được ưu tiên.
- **Đọc ảnh:** thử trên 8 bàn tay vẽ sẵn đáp án, AI đọc đúng 23/32 đường chỉ tay, hay nhầm nhất là đường ngắn với đường dài. Tay thật có thể kém hơn, nên người xem sửa lại được từng mục. Tướng mặt chưa đo.

Chi tiết bằng tiếng Anh / Details in English:

What was checked, against what, and where traditions disagree. "Accurate" here means the calculation follows the stated method. It says nothing about whether fortune telling works.

## Lunar calendar

- Compared with the most widely copied Vietnamese calendar program (`amlich`) for all 73,383 days from 1900-02-01 to 2100-12-31 in UTC+7. 121 days differ, all from five cases where a new moon or an equinox falls within about 20 minutes of midnight:

  | Case | Instant in UTC+7 | Note |
  | --- | --- | --- |
  | 1938 | September equinox at 00:00:01 on 24 Sep | We get leap month 7, that code leap month 8. Truly on the edge |
  | 2054-05 | New moon 00:01 on 8 May | It returns "day 0" |
  | 2062-04 | New moon 00:17 on 10 Apr | It returns "day 0" |
  | 2072-12 | New moon 23:59 on 9 Dec | |
  | 2085-10 | New moon 00:00:16 on 19 Oct | |

  Dates this close to midnight decades ahead also depend on Earth's future rotation, so nobody can be certain of them yet.
- Compared with lunar-javascript in UTC+8 for the same span: 120 days differ, all in 1914, 1916, 1920 and 2097, again new moons within 6 minutes of midnight. All day pillars and all solar-term months match.
- UTC+7 is applied to every year. Printed Vietnamese calendars before 1968 (North) and 1976 (South) often followed UTC+8 tables, so old paper calendars can differ.

## Historical clocks

Vietnam changed its clocks several times. Saigon was on UTC+8 from 1960 to June 1975 while Hanoi used UTC+7. Births in Vietnam are converted to UTC+7 before a Tử Vi chart is made, and the page says so. Browsers do not ship the northern history, so it is in `src/lib/time.ts`, and matches the `Asia/Hanoi` entry in the `backzone` file of tz 2026f. That source notes the exact day of the October 1954 change is unknown. Overseas births keep the local clock time.

## Tử Vi

Compared with 4,000 charts from lasotuvi and hundreds from iztro. Palaces, cục, the fourteen main stars, decade and yearly periods all match iztro. Choices where sources differ:

| Item | Here | Elsewhere |
| --- | --- | --- |
| Khôi / Việt | "Canh Tân phùng Mã Hổ": Ngọ / Dần for Canh and Tân | Chinese: Canh at Sửu / Mùi. lasotuvi swaps or moves them for Đinh, Mậu, Canh and Nhâm |
| Hỏa tinh / Linh tinh | Direction depends on year polarity and gender | Chinese: always forward |
| Four transformations, Canh | Nhật, Vũ, Đồng, Âm | Nhật, Vũ, Âm, Đồng in tuvi-neo and some schools; others use Thiên phủ or Thiên tướng |
| Hóa khoa, Nhâm | Tả phù | Thiên phủ in lasotuvi and some old tables |
| Hỏa / Linh start, years Tỵ Dậu Sửu | Hỏa from Mão, Linh from Tuất | The reverse in lasotuvi and one Vietnamese school |
| Thiên giải | From Thân, one palace a month | lasotuvi moves two palaces a month; none of the others we checked does |
| Văn tinh, Nhâm | Dần | tuvi-neo: Dậu |
| Thai / Dưỡng | Tuyệt, Thai, Dưỡng (as iztro) | lasotuvi has these two reversed |
| Phá toái | Tý Ngọ Mão Dậu at Tỵ, Dần Thân Tỵ Hợi at Dậu (as iztro) | lasotuvi has these two reversed |
| Mệnh chủ / Thân chủ | By Mệnh palace / by birth-year branch | lasotuvi looks both up by the year stem, which looks like a bug |
| Thân chủ, Tý year | Linh tinh | iztro: Hỏa tinh |
| Birth after 23:00 | Next day, with a button to keep the same day | nhatnguyet keeps the same day |
| Leap month | Days 1-15 this month, later days next month, with a button to keep the month | nhatnguyet and tuvi-neo use the whole month as is |

The Khôi / Việt choice and the brightness of Thiên phủ rest on general knowledge of the Vietnamese tradition. We found no online source to cite, so a check by a practitioner would be welcome.

In December 2026 the charts were compared with two more Vietnamese engines, `@nhatnguyet/tu-vi` (MIT) and `tuvi-neo` (no licence stated, so only run, never copied), on 1,500 dates from 1976 to 2025, leap months left out. Mệnh, cục, the fourteen main stars and their brightness agreed on every date. Hỏa, Linh, Thiên giải and Hóa khoa for Nhâm did not: both engines, and most Vietnamese pages we found, disagreed with lasotuvi, so those four were changed. The Hỏa and Linh change affects births in Tỵ, Dậu and Sửu years. What still differs is in the table above.

Patterns (cách cục) are looked for in Mệnh, the two palaces in trine and the one opposite. Only thirteen common ones are named, with simple conditions; books add many exceptions. Yearly transformations use the stem of the passing year on the birth chart, with the same table as at birth.

## Good days

Officers (trực), mansions, day gods and hour gods match lunar-javascript for 2020-2029, except days on which a solar term begins between 23:00 and midnight in Hanoi. Day gods use the lunar month, as Vietnamese almanacs do. The weights are ours: tradition gives lists, not numbers. A clash with a person's sign, a Phá day or a Thọ tử day always means "avoid", whatever the score.

## Astrology

- 300 dates from 1905 to 2094 against PyEphem: Sun, Moon and planets within 20 arcseconds.
- Einstein's published chart is reproduced to the arcminute, angles included.
- Tests check Placidus cusps against their definition (trisected semi-arcs). Inside the polar circles we fall back to whole signs.
- The node is the mean node.
- Transits: today's Jupiter to Pluto against Sun to Mars, ascendant and midheaven, orb 2 degrees. Dates are to within three days and cover the current pass only. Without a birth time the Moon and the angles are left out.
- Balance of elements: Sun, Moon and ascendant count two, Mercury to Saturn one. Weights differ between schools.

## Numerology

Day, month and year are reduced separately, keeping 11, 22 and 33. Y is a vowel in Vietnamese names, and elsewhere only when no other vowel touches it.

## I Ching and tarot

Hexagram numbers are checked against the trigrams in the Vietnamese names and against the King Wen pairing rule. Coin odds are exactly 1/8, 3/8, 3/8, 1/8. Randomness comes from `crypto.getRandomValues` with rejection sampling.

## Fortune sticks

Every stick is equally likely. Moon blocks give yes 1/2, laugh 1/4, no 1/4. The verses are original, not from a temple set; a test checks syllable count, tone pattern and rhyme. Master Goat is pure comedy.

## Photos

The model only picks options from a fixed list; it writes no text. On eight test palms with creases drawn to a known answer, softened and darkened like a hurried photo, the four lines came out right 23 times out of 32 in December 2026, up from 15 with one small picture and a looser prompt. Lengths are the weak spot: a short line is often read as a long one. The rules were adjusted on five of those eight palms, and drawn creases are cleaner than real ones, so expect less on real hands. Faces are unmeasured. Users can correct every pick, and the palm page shows a close-up to check against.
