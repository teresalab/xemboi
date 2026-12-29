/** Shared page for palm and face: photo is optional, every feature can be picked by hand. */
import { FEATURES, type PhotoKind, type Picks, sanitizePicks } from '../data/features';
import { photoConclusion } from '../data/conclusions';
import type { T } from '../i18n';
import { BY_EYE, PALM_MORE } from '../data/palmdeep';
import { hasCamera, openCamera } from './camera';
import { button, conclude, goodBad, h, note, section } from './dom';
import { LINES, sketch } from './sketch';

/** The last photo, kept in memory only so it can sit beside the drawing. */
let shown = '';
let left = false;

const MAX_SIDE = 1024;
const state: Record<PhotoKind, Picks> = { palm: {}, face: {} };
/** The picks on screen came from a photo, so a new photo that cannot be read must not keep them. */
const fromPhoto: Record<PhotoKind, boolean> = { palm: false, face: false };

/** Redraw at a smaller size. This also drops EXIF data such as GPS position. */
async function shrink(file: Blob): Promise<Blob> {
  const img = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const k = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
  const canvas = h('canvas', { width: Math.max(1, Math.round(img.width * k)), height: Math.max(1, Math.round(img.height * k)) });
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
  img.close();
  return new Promise((ok, no) => { canvas.toBlob((b) => { canvas.width = canvas.height = 0; return b ? ok(b) : no(new Error('encode')); }, 'image/jpeg', 0.85); });
}

const ERRORS: Record<string, T> = {
  unclear: ['The photo is not clear enough. Try even light and a straight angle, or pick by hand below.', 'Ảnh chưa rõ lắm, bạn thử tìm chỗ có ánh sáng đều rồi chụp thẳng lại, hoặc tự chọn bên dưới.'],
  busy: ['Too many photos in a minute. Wait a little.', 'Bạn gửi nhiều ảnh quá trong vòng một phút, đợi một chút rồi gửi tiếp nhé.'],
  quota: ['Today\'s photo readings are used up. They come back at 00:00 UTC (7 am in Vietnam). Meanwhile, pick by hand below; the reading is the same.', 'Hôm nay hết lượt đọc ảnh rồi, đến 7 giờ sáng theo giờ Việt Nam mới có lượt tiếp. Bạn vẫn có thể tự chọn bên dưới, lời luận cũng y như khi dùng ảnh.'],
  file: ['This file could not be opened as a photo.', 'Không mở được tệp này, bạn thử dùng ảnh JPG hoặc PNG nhé.'],
  other: ['Photo reading is not available right now. Pick by hand below; the reading is the same.', 'Ảnh này chưa đọc được, bạn tự chọn bên dưới vẫn có lời luận y như khi dùng ảnh.'],
};

/** Love, work and one thing to try, for the five main palm features. */
const more = (key: string) => { const m = PALM_MORE[key]; return m && h('div', { class: 'deeper' }, h('p', {}, h('strong', {}, ['In love: ', 'Tình cảm: ']), m.love), h('p', {}, h('strong', {}, ['Work and money: ', 'Công việc, tiền bạc: ']), m.work), h('p', {}, h('strong', {}, ['Try this: ', 'Thử xem: ']), m.tip)); };

export function photoPage(kind: PhotoKind, tips: T): Node {
  const picks = state[kind];
  const picker = h('div', {});
  const out = h('div', { 'aria-live': 'polite' });
  const status = h('p', { class: 'status', role: 'status' });
  const say = (t: T | null) => status.replaceChildren(...(t ? [h('span', {}, t)] : []));

  const drawReading = () => {
    const chosen = [...FEATURES[kind], ...BY_EYE[kind]].flatMap((f) => { const o = f.options.find((x) => x.id === picks[f.id]); return o ? [{ f, o }] : []; });
    out.replaceChildren(chosen.length ? section(['Reading', 'Luận giải'], chosen.map(({ f, o }) => h('article', { class: 'factor' }, h('h3', {}, f.name, ': ', o.label), h('p', { class: 'note' }, f.about), h('div', { class: 'seen' }, sketch(kind, { [f.id]: o.id }, f.id, left), h('div', {}, goodBad(o.good, o.bad), more(`${f.id}.${o.id}`)))))) : '', conclude(photoConclusion(kind, picks)) || '');
  };
  const compare = h('div', { class: 'compare' });
  const drawCompare = () => compare.replaceChildren(
    ...(shown ? [h('figure', {}, h('img', { src: shown, alt: '' }), h('figcaption', {}, ['Your photo', 'Ảnh của bạn']))] : []),
    h('figure', {}, sketch(kind, picks, null, left), h('figcaption', {}, ['What the app sees', 'Hình app hiểu'])));
  let byTouch = false;
  const drawPicker = () => {
    drawCompare();
    const first = FEATURES[kind].find((f) => !picks[f.id]);
    const rows: { id: string; row: HTMLDetailsElement }[] = [...FEATURES[kind], ...BY_EYE[kind]].map((f) => {
      const byEye = BY_EYE[kind].includes(f);
      const chosen = h('span', {});
      const name = () => chosen.replaceChildren(h('span', {}, f.options.find((o) => o.id === picks[f.id])?.label ?? ['Not chosen', 'Chưa chọn']));
      const no = kind === 'palm' ? LINES[f.id] : undefined;
      const tile = (id: string, label: T) => h('label', { class: 'opt' },
        h('input', { type: 'radio', name: `${kind}-${f.id}`, value: id, checked: (picks[f.id] ?? '') === id, onclick: (e: MouseEvent) => { byTouch = e.detail > 0; }, onchange: () => {
          const firstTime = !picks[f.id];
          if (id) picks[f.id] = id; else delete picks[f.id];
          name(); drawCompare(); drawReading();
          // Someone picking by hand is led on to the next one. Arrow keys also land here, and those must not lose their place.
          const next = id && firstTime && byTouch && !byEye && rows.slice(0, FEATURES[kind].length).find((x) => !picks[x.id]);
          if (next) window.setTimeout(() => { rows.find((x) => x.id === f.id)!.row.open = false; next.row.open = true; }, 260);
        } }),
        id ? sketch(kind, { [f.id]: id }, f.id, left) : h('span', { class: 'opt-none', 'aria-hidden': 'true' }, '?'), h('span', {}, label));
      name();
      return { id: f.id, row: h('details', { class: 'opts', open: f === first }, h('summary', {}, no && h('b', { style: `background:${no[1]}`, 'aria-hidden': 'true' }, no[0]), h('strong', {}, f.name), chosen),
        byEye && h('p', { class: 'note' }, f.about), h('div', { role: 'radiogroup', 'aria-label': f.name }, f.options.map((o) => tile(o.id, o.label)), tile('', ['Not sure', 'Không rõ']))) };
    });
    const main = FEATURES[kind].length;
    picker.replaceChildren(...rows.slice(0, main).map((x) => x.row), ...(rows.length > main ? [h('h3', { class: 'finer' }, ['Look closer', 'Soi kỹ hơn']), h('p', {}, ['A photo rarely shows these, so check them on your own hand. Pick only the ones you can see.', 'Mấy dấu này khó nhìn rõ trên ảnh, bạn nhìn kỹ bàn tay mình rồi thấy dấu nào thì chọn dấu đó.'])] : []), ...rows.slice(main).map((x) => x.row));
  };

  const quota = h('div', { class: 'quota', hidden: true });
  let full = false;
  /** Today's shared count. Stays hidden when it cannot be read: offline, or the app without its Worker. */
  async function count() {
    try {
      const res = await fetch('/api/quota', { signal: AbortSignal.timeout(8000) });
      const { used, max } = await res.json() as { used?: unknown; max?: unknown };
      if (!res.ok || typeof used !== 'number' || typeof max !== 'number') return;
      full = used >= max;
      quota.hidden = false;
      quota.replaceChildren(h('p', {}, h('strong', {}, [`Photos read today: ${used}/${max}`, `Hôm nay đã đọc ${used}/${max} ảnh`]),
        full && h('span', {}, ['. That is today’s limit, back at 7 am Vietnam time (00:00 UTC). You can still pick by hand below.', '. Hôm nay hết lượt rồi, đến 7 giờ sáng theo giờ Việt Nam mới có lượt tiếp. Trong lúc chờ, bạn vẫn có thể tự chọn bên dưới.'])),
      h('progress', { max, value: used, 'aria-hidden': 'true' }));
      ready();
    } catch { /* keep it hidden */ }
  }
  let sending = false;
  const ready = () => { file.disabled = snap.disabled = choose.disabled = sending || full || !consent.checked; };
  const consent = h('input', { type: 'checkbox', onchange: () => ready() });
  const file = h('input', { type: 'file', accept: 'image/*', disabled: true, hidden: true, onchange: () => void send(file.files?.[0]) });
  // The browser labels its own file button in the phone's language, so ours stands in for it.
  const choose = button(hasCamera() ? ['Choose a photo you already have', 'Chọn ảnh có sẵn'] : ['Take or choose a photo', 'Chụp hoặc chọn ảnh'], () => file.click(), 'ghost');
  choose.disabled = true;
  const snap = button(kind === 'palm' ? ['Open the camera with a hand outline', 'Mở máy ảnh có khung bàn tay'] : ['Open the camera with a face outline', 'Mở máy ảnh có khung mặt'], () => openCamera(kind, (b) => void send(b)));
  snap.disabled = true;
  async function send(f?: Blob) {
    if (!f || sending) return;
    // The inputs are already locked without consent. This holds even if something puts a file in anyway.
    if (!consent.checked || full) { file.value = ''; return; }
    sending = true;
    ready();
    say(['Reading the photo…', 'Đang đọc ảnh…']);
    let blob: Blob;
    try { blob = await shrink(f); } catch { say(ERRORS.file!); done(); return; }
    if (shown) URL.revokeObjectURL(shown);
    shown = URL.createObjectURL(blob);
    drawCompare();
    try {
      const res = await fetch(`/api/vision?kind=${kind}`, { method: 'POST', body: blob, headers: { 'content-type': 'image/jpeg' }, signal: AbortSignal.timeout(60_000) });
      const data = await res.json() as { features?: unknown };
      const found = res.ok ? sanitizePicks(kind, data.features) : {};
      if (Object.keys(found).length) {
        for (const f of FEATURES[kind]) delete picks[f.id];
        Object.assign(picks, found);
        fromPhoto[kind] = true;
        drawPicker(); drawReading();
        say([`Recognised ${Object.keys(found).length} of ${FEATURES[kind].length} features. Compare the drawing with your photo below.`, `Ứng dụng đã nhận ra ${Object.keys(found).length}/${FEATURES[kind].length} đặc điểm qua ảnh. Bạn xem hình vẽ bên dưới có giống ảnh của mình không nhé.`]);
        check.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      } else {
        const unread = res.status === 422 || res.ok;
        if (unread && fromPhoto[kind]) { for (const f of FEATURES[kind]) delete picks[f.id]; fromPhoto[kind] = false; drawPicker(); drawReading(); }
        say(res.status === 429 ? ERRORS.busy! : res.status === 503 ? ERRORS.quota! : unread ? ERRORS.unclear! : ERRORS.other!);
      }
    } catch { say(ERRORS.other!); }
    done();
  }
  function done() { file.value = ''; sending = false; ready(); void count(); }

  if (shown) { URL.revokeObjectURL(shown); shown = ''; } // a new visit starts without the old photo
  const check = section(kind === 'palm' ? ['Does this look like your hand?', 'Có giống tay bạn không?'] : ['Does this look like you?', 'Có giống mặt bạn không?'],
    h('p', {}, ['If the drawing matches, read on. If a part is off, open it below and tap the picture that looks more like you. No photo needed.', 'Nếu hình vẽ đã giống, bạn kéo xuống đọc lời luận luôn. Chỗ nào chưa giống, bạn mở mục đó bên dưới rồi chạm vào hình giống mình hơn. Bạn cũng có thể tự chọn mà không cần ảnh.']), compare,
    kind === 'palm' && button(['Flip for the other hand', 'Lật hình sang tay kia'], () => { left = !left; drawPicker(); drawReading(); }, 'ghost'),
    picker, button(['Clear', 'Bỏ chọn'], () => { for (const k of Object.keys(picks)) delete picks[k]; fromPhoto[kind] = false; drawPicker(); drawReading(); say(null); }, 'ghost'),
    note(['What you pick never leaves your device.', 'Những gì bạn tự chọn chỉ được lưu trên máy này.']));
  drawPicker(); drawReading(); void count();
  return h('div', {},
    section(['From a photo', 'Từ ảnh'], h('p', {}, tips), quota,
      h('label', { class: 'check' }, consent, h('span', {}, ['Send this photo to Web AI, an online AI service, for one reading. The app does not store it. Only use a photo of yourself, or of someone who agreed.', 'Ứng dụng sẽ gửi ảnh này tới Web AI, một dịch vụ AI trên mạng, để đọc một lần và không lưu ảnh. Bạn chỉ nên dùng ảnh của mình hoặc của người đã đồng ý cho bạn dùng ảnh.'])),
      hasCamera() && h('div', { class: 'actions' }, snap),
      choose, file, status),
    check, out);
}
