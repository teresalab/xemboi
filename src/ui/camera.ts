/**
 * A camera inside the page with an outline to fill. The camera is what heats a phone, so it runs at a low frame rate,
 * frames are looked at only during the half second of the shot, and it is switched off at once after the shot, when
 * hidden, or after 20 idle seconds.
 */
import type { PhotoKind } from '../data/features';
import type { T } from '../i18n';
import { sharpness } from '../lib/sharpness';
import { button, h, s } from './dom';

const IDLE_MS = 20_000;
/** A video frame can be caught mid-shake or before the lens has settled, so one shot looks at several and keeps the sharpest. */
const FRAMES = 7;
const FRAME_GAP_MS = 80;

export const hasCamera = () => typeof navigator.mediaDevices?.getUserMedia === 'function' && typeof HTMLDialogElement !== 'undefined';

/** Shapes in a 300 x 400 box: a right hand seen from the palm, or a face. `grow` widens it to draw the rim. */
function shape(kind: PhotoKind, fill: string, grow = 0): SVGElement {
  if (kind === 'face') return s('ellipse', { cx: 150, cy: 190, rx: 98 + grow / 2, ry: 134 + grow / 2, fill });
  const finger = (d: string, w: number) => s('path', { d, stroke: fill, 'stroke-width': w + grow, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' });
  return s('g', {}, finger('M98 222L66 128', 33), finger('M128 205L112 74', 36), finger('M160 200L163 50', 37), finger('M192 208L212 80', 36), finger('M196 312Q238 290 268 214', 40),
    s('path', { d: 'M100 222Q150 196 194 212Q206 270 194 330Q188 372 186 420H112Q110 372 98 330Q88 270 100 222z', fill, stroke: fill, 'stroke-width': 26 + grow, 'stroke-linejoin': 'round' }));
}

let n = 0;
function guide(kind: PhotoKind): SVGElement {
  const id = `cam${++n}`;
  const full = { x: 0, y: 0, width: 300, height: 400 };
  return s('svg', { viewBox: '0 0 300 400', class: 'cam-guide', 'aria-hidden': 'true' },
    s('mask', { id: `${id}o`, maskUnits: 'userSpaceOnUse', ...full }, s('rect', { ...full, fill: '#fff' }), shape(kind, '#000')),
    s('mask', { id: `${id}r`, maskUnits: 'userSpaceOnUse', ...full }, shape(kind, '#fff', 6), shape(kind, '#000')),
    s('rect', { ...full, class: 'cam-dim', mask: `url(#${id}o)` }), s('rect', { ...full, class: 'cam-rim', mask: `url(#${id}r)` }));
}

const TIP: Record<PhotoKind, T> = {
  palm: ['Fit your whole open hand inside the outline, wait until the lines look sharp, then take the photo.', 'Bạn xòe bàn tay cho vừa khung hình, chờ các đường chỉ tay hiện rõ rồi bấm chụp.'],
  face: ['Fit your face inside the outline, then take the photo.', 'Bạn đưa cả khuôn mặt vào khung hình rồi bấm chụp.'],
};

/** Opens the camera; `use` gets the photo only after the person has seen it and agreed. */
export function openCamera(kind: PhotoKind, use: (photo: Blob) => void): void {
  let stream: MediaStream | null = null;
  let idle = 0;
  let turn = 0;
  let left = false;
  const front = kind === 'face';
  const video = h('video', { playsinline: true, autoplay: true, muted: true, class: front ? 'mirror' : '' });
  video.muted = true;
  const canvas = h('canvas', { hidden: true });
  const rim = guide(kind);
  const tip = h('p', { role: 'status' });
  const bar = h('div', { class: 'actions' });
  const dialog = h('dialog', { class: 'cam', 'aria-label': ['Camera', 'Máy ảnh'] }, h('div', { class: 'cam-stage' }, video, canvas, rim), tip, bar);
  const say = (t: T) => tip.replaceChildren(h('span', {}, t));

  const off = () => { turn++; clearTimeout(idle); stream?.getTracks().forEach((t) => t.stop()); stream = null; video.srcObject = null; };
  const cancel = () => button(['Close', 'Đóng'], () => dialog.close(), 'ghost');
  const rest = (why: T) => { off(); say(why); bar.replaceChildren(button(['Turn the camera on', 'Mở lại máy ảnh'], () => void on()), cancel()); };
  const hidden = () => { if (document.hidden && stream) rest(['The camera is off while you were away.', 'Máy ảnh đã tự tắt khi bạn rời trang.']); };

  const shoot = async () => {
    if (!video.videoWidth) return;
    const mine = turn;
    clearTimeout(idle);
    bar.replaceChildren(cancel());
    say(['Hold still…', 'Giữ yên một chút nhé…']);
    // Keep what the frame showed: the middle 3:4 part of the video.
    const [vw, vh] = [video.videoWidth, video.videoHeight];
    const w = Math.min(vw, vh * 3 / 4);
    const k = Math.min(1, 1920 / (w * 4 / 3));
    canvas.width = Math.round(w * k); canvas.height = Math.round(w * 4 / 3 * k);
    const picture = canvas.getContext('2d')!;
    // Judge the middle of the frame, pixel for pixel, where the palm or the face is.
    const side = Math.min(320, Math.round(w));
    const probe = h('canvas', { width: side, height: side });
    const look = probe.getContext('2d', { willReadFrequently: true })!;
    let best = -1;
    for (let i = 0; i < FRAMES; i++) {
      if (i) await new Promise((ok) => setTimeout(ok, FRAME_GAP_MS));
      if (mine !== turn) return; // closed or sent to the background meanwhile
      look.drawImage(video, (vw - side) / 2, vh / 2 + w * 0.2 - side / 2, side, side, 0, 0, side, side);
      const score = sharpness(look.getImageData(0, 0, side, side).data, side);
      if (score <= best) continue;
      best = score;
      picture.drawImage(video, (vw - w) / 2, (vh - w * 4 / 3) / 2, w, w * 4 / 3, 0, 0, canvas.width, canvas.height);
    }
    off();
    canvas.hidden = false; rim.classList.add('cam-off');
    say(front ? ['Is it sharp, bright and complete?', 'Ảnh đã đủ sáng, rõ nét và chụp trọn phần cần xem chưa?'] : ['Can you see the lines of your palm clearly? If they look blurred, take it again.', 'Bạn nhìn có rõ các đường chỉ tay không? Nếu còn mờ thì chụp lại nhé.']);
    bar.replaceChildren(button(['Use this photo', 'Dùng ảnh này'], () => canvas.toBlob((b) => { dialog.close(); if (b) use(b); }, 'image/jpeg', 0.92)), button(['Retake', 'Chụp lại'], () => void on(), 'ghost'));
  };

  async function on() {
    off();
    const mine = turn;
    canvas.hidden = true; rim.classList.remove('cam-off');
    say(['Opening the camera…', 'Đang mở máy ảnh…']);
    bar.replaceChildren(cancel());
    try {
      const got = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: front ? 'user' : 'environment', width: { ideal: 1920 }, height: { ideal: 1440 }, frameRate: { ideal: 15, max: 15 } } });
      if (mine !== turn || !dialog.open) { got.getTracks().forEach((t) => t.stop()); return; }
      stream = got;
      video.srcObject = got;
      // Not every phone lets a page ask for this, and a refusal changes nothing.
      void got.getVideoTracks()[0]?.applyConstraints({ advanced: [{ focusMode: 'continuous' } as MediaTrackConstraintSet] }).catch(() => {});
      await video.play();
      if (mine !== turn) return;
    } catch {
      if (mine !== turn) return;
      off();
      say(['The camera did not open. Close this and use the photo button instead.', 'Máy ảnh không mở được, bạn đóng khung này rồi bấm nút chọn ảnh bên dưới nhé.']);
      return;
    }
    say(TIP[kind]);
    bar.replaceChildren(button(['Take the photo', 'Chụp'], () => void shoot()), !front ? button(['Other hand', 'Đổi tay'], () => { left = !left; rim.classList.toggle('mirror', left); }, 'ghost') : '', cancel());
    clearTimeout(idle);
    idle = window.setTimeout(() => rest(['The camera is off to keep the phone cool.', 'Máy ảnh đã tự tắt để máy đỡ nóng.']), IDLE_MS);
  }

  const away = () => dialog.close();
  dialog.addEventListener('close', () => { off(); canvas.width = canvas.height = 0; /* iOS holds on to canvas memory */ document.removeEventListener('visibilitychange', hidden); removeEventListener('hashchange', away); dialog.remove(); });
  document.addEventListener('visibilitychange', hidden);
  addEventListener('hashchange', away);
  document.body.append(dialog);
  dialog.showModal();
  void on();
}
