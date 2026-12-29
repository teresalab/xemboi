# Xem Bói

![Xem Bói](public/art/share.jpg)

**[xemboi.app](https://xemboi.app)** · [Tiếng Việt](#tiếng-việt) · [English](#english)

---

## Tiếng Việt

Web xem bói miễn phí, mã nguồn mở, có tiếng Việt và tiếng Anh. Lời luận có khen có chê, không nịnh. Có hai ông thầy dê cãi nhau cho vui.

**Chỉ để giải trí.** Không phải lời khuyên về sức khỏe, tiền bạc, pháp lý hay tình cảm.

### Có gì trong sạp

| Mục | Nội dung |
| --- | --- |
| Hỏi hai thầy | 40 câu hỏi về tình duyên, tiền bạc, công việc, Tết nhất. Hai thầy cãi nhau xong mới chốt |
| Thầy bắt bài | Trò đoán lá bài trong đầu bạn, 12 kiểu kết |
| Thầy Dê | Đáp lời họ hàng hỏi khó, sớ Táo Quân |
| Xin xăm | 24 xăm nghiêm túc có xin keo, 20 xăm hài. Thơ viết riêng |
| Xin chữ, Câu đối Tết | 48 bức thư pháp và câu đối, lưu thành ảnh được |
| Tarot | Bộ 78 lá vẽ riêng theo lối sơn mài, 5 kiểu trải bài, có lời riêng cho lá ngược |
| Kinh Dịch | Gieo ba đồng xu, có quẻ chủ, quẻ biến, quẻ hỗ |
| Tử Vi, Vận năm | Lá số 12 cung, cách cục, tứ hóa, đại hạn, cân lượng, sao hạn, luận từng tháng |
| Chiêm tinh | Bản đồ sao, nhà Placidus hoặc Whole Sign, góc chiếu, sao đang đi |
| Thần số học | Số chủ đạo, các số trong tên, năm cá nhân, 12 tháng |
| Hợp tuổi | Tình cảm, hôn nhân hay làm ăn, có ghi rõ vì sao ra điểm |
| Lịch âm, Ngày tốt | Lịch âm múi giờ UTC+7, can chi, giờ hoàng đạo, chọn ngày và giải thích từng điểm |
| Chỉ tay, Tướng mặt, Nốt ruồi | Đọc từ ảnh qua AI hoặc tự chọn bằng hình vẽ. Nốt ruồi không cần ảnh |

### Chạy trên máy bạn

Cần Node 22 trở lên.

```sh
npm install
npm run dev        # chạy web, chưa có đọc ảnh, vẫn tự chọn bằng tay được
npm test
npm run build      # kiểm kiểu dữ liệu rồi đóng gói vào dist/
```

### Đưa lên Cloudflare của bạn

Một Worker lo cả trang web lẫn phần đọc ảnh, cấu hình nằm trong `wrangler.jsonc`.

```sh
npx wrangler login
npm run deploy
```

Trước khi mở cho người khác vào, bạn nhớ:

1. Đổi tên `name` trong `wrangler.jsonc` nếu muốn, và đổi các địa chỉ `xemboi.app` trong `index.html` và `src` thành địa chỉ của bạn.
2. Đọc ảnh có tốn tiền khi vượt hạn mức miễn phí. `DAILY_PHOTOS` là số ảnh tối đa mỗi ngày cho cả trang. Bạn nên đặt thêm cảnh báo chi phí trong Cloudflare.
3. Xem lại giấy phép, giá và cách dùng dữ liệu của mô hình trong `VISION_MODEL`.
4. Muốn đọc góp ý của khách, bạn tạo secret `FEEDBACK_KEY` (ít nhất 12 ký tự, đừng đặt câu dễ đoán) rồi mở `#/hop-thu`. Chưa có khóa thì không ai đọc được.

### Quyền riêng tư

- Mọi phép tính chạy trong trình duyệt. Họ tên và ngày giờ sinh chỉ lưu trên máy người xem.
- Không tài khoản, không cookie, không công cụ theo dõi. Trang chỉ đếm số lượt ghé.
- Ảnh chỉ được gửi khi người xem đánh dấu đồng ý. Trình duyệt thu nhỏ ảnh, bỏ thông tin vị trí, Worker chuyển ảnh tới Cloudflare Workers AI rồi bỏ, không lưu và không ghi nhật ký.
- Góp ý lưu lời nhắn, giờ gửi, tên trang, loại máy, ứng dụng và cỡ màn hình.

### Mã nguồn

- `src/lib`: phần tính toán
- `src/data`: lời luận, câu nào cũng có dạng `[tiếng Anh, tiếng Việt]`
- `src/ui`: giao diện, TypeScript thuần, không dùng framework
- `worker`: đọc ảnh, đếm lượt, góp ý
- `tests`: bài kiểm

[Ghi chú độ chính xác](docs/ACCURACY.md) nói rõ đã đối chiếu với đâu và các phái khác nhau chỗ nào. Thấy sai hay câu nào chưa vui, bạn cứ mở issue hoặc gửi pull request.

### Giấy phép

Mã nguồn và lời luận theo giấy phép [MIT](LICENSE): dùng, sửa, chia sẻ thoải mái, chỉ cần giữ dòng ghi bản quyền. Phông chữ và thư viện có giấy phép riêng. Tranh do AI vẽ, một phần tranh còn theo điều khoản của bên làm mô hình. Bạn xem [ghi công](THIRD_PARTY.md) trước khi dùng tranh vào việc khác.

---

## English

A free, open-source fortune-telling web app in Vietnamese and English. Readings give the good side and the bad side, and two goat masters bicker along the way.

**For entertainment only.** Not advice on health, money, law or relationships.

### What’s in the stall

| Module | What it does |
| --- | --- |
| Ask the two masters | Forty questions on love, money, work and Tết; the masters argue, then answer |
| The masters find your card | A mind-reading card trick with twelve endings |
| Master Goat | Replies to nosy relatives, the Kitchen God’s report |
| Fortune sticks (xin xăm) | 24 serious sticks confirmed with moon blocks, 20 funny ones; original verses |
| Calligraphy and Tết couplets | 48 brush paintings and couplets to save as pictures |
| Tarot | Original 78-card lacquer-style deck, five spreads, separate readings for reversed cards |
| I Ching | Three coins; primary, changed and nuclear hexagrams |
| Tử Vi and Year ahead | Twelve-palace chart, patterns, four transformations, ten-year periods, birth weight, yearly star, month by month |
| Astrology | Natal chart, Placidus or whole-sign houses, aspects, current transits |
| Numerology | Life path, name numbers, personal year, twelve months |
| Compatibility | Love, marriage or business, with an open score |
| Lunar calendar and Good days | Vietnamese calendar in UTC+7, can chi, auspicious hours, day picking with every point explained |
| Palm, face and moles | From a photo through AI, or picked by hand on a drawing; moles need no photo |

### Run it

Needs Node 22 or newer.

```sh
npm install
npm run dev        # the app; photo reading is off, hand-picking works
npm test
npm run build      # type-check and build into dist/
```

### Deploy to your own Cloudflare

One Worker serves the app and the photo endpoint. Settings are in `wrangler.jsonc`.

```sh
npx wrangler login
npm run deploy
```

Before you invite people:

1. Change `name` in `wrangler.jsonc` if you like, and replace the `xemboi.app` addresses in `index.html` and `src` with your own.
2. Photo readings cost money beyond the free allowance. `DAILY_PHOTOS` caps them per day for the whole site. Set a usage alert in Cloudflare as well.
3. Check the licence, price and data-use terms of the model in `VISION_MODEL`.
4. To read visitors’ feedback, create the secret `FEEDBACK_KEY` (at least 12 characters, hard to guess) and open `#/hop-thu`. Without it nobody can read the notes.

### Privacy

- Every calculation runs in the browser. Names and birth details stay on the visitor’s device.
- No accounts, cookies or trackers. The site only counts visits.
- A photo is sent only after the visitor ticks a consent box. The browser shrinks it and drops location data; the Worker passes it to Cloudflare Workers AI and never stores or logs it.
- Feedback keeps the words, time, page, and the kind of phone, app and screen size.

### Code map

- `src/lib`: calculations
- `src/data`: reading texts, every string as `[English, Vietnamese]`
- `src/ui`: pages in plain TypeScript, no framework
- `worker`: photo reading, counters, feedback
- `tests`: tests

The [accuracy notes](docs/ACCURACY.md) list what was checked and where traditions disagree. Found a mistake, or a joke that falls flat? Open an issue or a pull request.

### Licence

Code and reading texts are [MIT](LICENSE): use, change and share them, and keep the copyright notice. Fonts and libraries have their own licences. The pictures were made with AI, and some also fall under the model maker’s terms, so read the [credits](THIRD_PARTY.md) before reusing them elsewhere.
