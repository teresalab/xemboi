/** "Send feedback" in the footer: a short note with the page and the kind of phone. */
import type { T } from '../i18n';
import { button, chips, field, h } from './dom';

export const KINDS: readonly (readonly [string, T])[] = [['bug', ['Something broke', 'Bị lỗi']], ['words', ['Odd wording', 'Câu chữ kỳ']], ['idea', ['An idea', 'Có ý tưởng']], ['praise', ['I like it', 'Khen thầy']]];

/** "iPhone · iOS 26.1 · Safari · 390×844": enough to find a bug, too coarse to point at a person. */
export function device(ua: string, touch: number, size: string): string {
  const os = /iPhone|iPod/.test(ua) ? 'iPhone' : /iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Macintosh/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : '?';
  const v = (/Version\/(\d+[\d.]*)/.exec(os === 'iPhone' || os === 'iPad' ? ua : '') ?? /Android (\d+)/.exec(ua))?.[1];
  const app = /Zalo/i.test(ua) ? 'Zalo' : /FBAN|FBAV|FB_IAB/.test(ua) ? 'Facebook' : /Instagram/.test(ua) ? 'Instagram' : /TikTok|musical_ly|BytedanceWebview/i.test(ua) ? 'TikTok' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /EdgA?\/|EdgiOS/.test(ua) ? 'Edge' : /Firefox|FxiOS/.test(ua) ? 'Firefox' : /coc_coc/i.test(ua) ? 'Cốc Cốc' : /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : '?';
  return [v ? `${os} ${v}` : os, app, size].join(' · ');
}

const ERR: Record<string, T> = {
  busy: ['That is a lot of notes in one minute. Please wait a moment and send again.', 'Bạn vừa gửi xong, đợi một phút rồi bấm gửi lại nhé.'],
  other: ['It could not be sent. Your text is still here, so check the connection and try again.', 'Góp ý chưa gửi được nhưng những gì bạn viết vẫn còn đây. Bạn kiểm tra lại mạng rồi bấm gửi lại nhé.'],
};

export function feedbackButton(): HTMLElement {
  return h('p', {}, button(['Send feedback or report a bug', 'Góp ý, báo lỗi'], open, 'ghost'));
}

function open() {
  const page = location.hash.replace(/^#\/?/, '').split('/')[0] || 'home';
  const dev = device(navigator.userAgent, navigator.maxTouchPoints, `${innerWidth}×${innerHeight}`);
  let kind = 'bug';
  const text = h('textarea', { rows: 5, maxlength: 1000, required: true });
  const status = h('p', { class: 'error', role: 'alert' });
  const send = h('button', { type: 'submit' }, ['Send', 'Gửi cho thầy']);
  const close = button(['Close', 'Đóng'], () => box.close(), 'ghost');
  const form = h('form', { onsubmit: async (e: Event) => {
    e.preventDefault();
    status.textContent = '';
    if (text.value.trim().length < 2) { text.focus(); return; }
    send.disabled = true;
    let ok = false; let why = 'other';
    try {
      const r = await fetch('/api/feedback', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind, text: text.value, page, device: dev }), signal: AbortSignal.timeout(12_000) });
      ok = r.ok; if (r.status === 429) why = 'busy';
    } catch { /* offline */ }
    send.disabled = false;
    if (!ok) { status.replaceChildren(h('span', {}, ERR[why]!)); return; }
    form.replaceChildren(h('p', { class: 'lead', role: 'status' }, ['Got it, thank you. The masters read every note.', 'Thầy nhận được rồi, cảm ơn con. Góp ý nào hai thầy cũng đọc.']), close);
    close.focus();
  } },
  chips(['What is it about?', 'Bạn muốn nói chuyện gì?'], KINDS, kind, (v) => { kind = v; }),
  field(['Your note', 'Lời nhắn'], text, ['Please leave out names, phone numbers and birth dates.', 'Bạn đừng ghi tên, số điện thoại hay ngày sinh vào đây nhé.']),
  h('p', { class: 'note' }, ['Sent along with it: ', 'Gửi kèm: '], `${page} · ${dev}`), status, h('div', { class: 'acts' }, send, close));
  const box = h('dialog', { class: 'feedback', 'aria-label': ['Feedback', 'Góp ý, báo lỗi'], onclose: () => box.remove() }, h('h2', {}, ['Tell the masters', 'Nhắn cho hai thầy']), form);
  document.body.append(box);
  addEventListener('hashchange', () => box.close(), { once: true });
  box.showModal();
  text.focus();
}
