# Ghi công / Third-party code and sources

**Tóm tắt tiếng Việt.** Dự án dùng Astronomy Engine và lasotuvi (MIT), phông Be Vietnam Pro, Yeseva One, Charm (OFL 1.1). Tranh do AI vẽ riêng cho dự án: phần lớn tranh trong thực đơn và thư pháp vẽ bằng công cụ của OpenAI, phần còn lại, gồm bộ tarot, vẽ bằng FLUX.2 [klein] và theo thêm điều khoản của Black Forest Labs. Lời luận viết riêng cho dự án. Dự án không dùng mã `amlich` (chỉ cho dùng cá nhân) và Swiss Ephemeris (AGPL).

Full licence texts of everything that ships to users are in [`public/licenses.txt`](public/licenses.txt).

| Project | Licence | Use |
| --- | --- | --- |
| [Astronomy Engine](https://github.com/cosinekitty/astronomy) | MIT | Runtime. Sun, Moon and planet positions, new moons, solar terms |
| [lasotuvi](https://github.com/doanguyen/lasotuvi) | MIT (declared in the package metadata) | Star placement in `src/lib/tuvi.ts` is a TypeScript port with corrections |
| [iztro](https://github.com/SylarLong/iztro) | MIT | Tests only, second opinion on Tử Vi charts |
| [@nhatnguyet/tu-vi](https://nhatnguyet.org) | MIT | Compared by hand outside the repo, second opinion on Tử Vi charts. No code included |
| [lunar-javascript](https://github.com/6tail/lunar-javascript) | MIT | Tests only, second opinion on calendar and almanac |
| Be Vietnam Pro, Yeseva One, Charm | OFL 1.1 | Fonts |

## Pictures

`goat.webp`, `goat-laugh.webp`, `goat-thanh.webp`, `kitchen-god.webp`, `sticks.webp`, `xin-chu-*.webp`, `chu/*.webp` and `menu/{astrology,calendar,compatibility,face,good-days,i-ching,moles,numerology,palm,thay-de,tu-vi,van-nam,xin-chu,xin-xam}.webp` in `public/art/` were generated for this project with OpenAI's image tool in the Codex CLI, with our own pictures as the style reference.

`paper.webp`, `menu/cau-doi.webp` and the masters' seals were drawn with this project's own code.

Everything else in `public/art/` was generated for this project with FLUX.2 [klein] 4B on Cloudflare Workers AI, from our own prompts and without reference images. Workers AI lists Black Forest Labs' [terms of service](https://bfl.ai/legal/terms-of-service) for this model; read them before reusing the pictures elsewhere.

## Not included on purpose

- **The widely copied `amlich` JavaScript.** Its header allows "personal, non-commercial use" only, which does not fit an MIT project. Our calendar is an independent implementation of the traditional rules. Several npm packages relabel that code as MIT; do not copy from them. lasotuvi also carries a port of it, which we did not use.
- **Swiss Ephemeris.** AGPL.

Reading texts (fortune-stick verses, tarot, hexagrams, stars, palms, faces, moles, numerology) were written for this project from common traditional themes.
