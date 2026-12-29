/** The owner's page for reading visitors' notes. The key is checked by the Worker. */
import { button, field, h, section } from '../dom';
import { KINDS } from '../feedback';

interface Note { id: number; at: string; kind: string; text: string; page: string; device: string }
const KEY = 'xemboi.inbox';
const load = () => { try { return localStorage.getItem(KEY) ?? ''; } catch { return ''; } };
const save = (v: string) => { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch { /* private mode */ } };
const when = (iso: string) => new Date(iso).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short', timeStyle: 'short' });

export default function page(): Node {
  const out = h('div', { 'aria-live': 'polite' });
  let key = load();
  const call = (method: string, query = '') => fetch(`/api/feedback${query}`, { method, headers: { authorization: `Bearer ${encodeURIComponent(key)}` }, signal: AbortSignal.timeout(12_000) });
  const ask = (msg = '') => {
    const input = h('input', { type: 'password', autocomplete: 'current-password', required: true });
    out.replaceChildren(h('form', { onsubmit: (e: Event) => { e.preventDefault(); key = input.value.trim(); void show(); } }, field(['Key', 'Mật khẩu'], input), msg && h('p', { class: 'error' }, msg), h('button', { type: 'submit' }, ['Open', 'Mở hộp thư'])));
  };
  const show = async () => {
    let r: Response;
    try { r = await call('GET'); } catch { ask('Không có mạng.'); return; }
    if (!r.ok) { if (r.status === 401) save(''); ask(({ 401: 'Sai mật khẩu.', 429: 'Hôm nay nhập sai nhiều quá nên hộp thư tạm khóa, mai mở lại (7 giờ sáng).', 503: 'Chưa đặt FEEDBACK_KEY trên Cloudflare (ít nhất 12 ký tự).' } as Record<number, string>)[r.status] ?? 'Chưa mở được.'); return; }
    save(key);
    const { notes } = await r.json() as { notes: Note[] };
    const kind = (k: string) => KINDS.find(([v]) => v === k)?.[1] ?? k;
    const copy = button(['Copy all', 'Chép tất cả'], () => void navigator.clipboard.writeText(notes.map((n) => `[${n.kind}] ${n.page} · ${n.device} · ${when(n.at)}\n${n.text}`).join('\n\n')).then(() => { copy.textContent = '✓'; }));
    out.replaceChildren(h('div', { class: 'acts' }, notes.length > 0 && copy, button(['Log out', 'Khóa lại'], () => { save(''); key = ''; ask(); }, 'ghost')),
      section([`${notes.length} notes`, `${notes.length} góp ý`], notes.length ? h('ul', { class: 'steps' }, notes.map((n) => { const li = h('li', {}, h('strong', {}, kind(n.kind)), h('span', { class: 'note' }, `${n.page} · ${n.device} · ${when(n.at)}`), h('p', { class: 'said' }, n.text),
        button(['Done, delete', 'Xong, xóa'], () => void call('DELETE', `?id=${n.id}`).then((x) => { if (x.ok) li.remove(); }), 'ghost')); return li; })) : h('p', {}, ['Nothing yet.', 'Chưa có ai nhắn.'])));
  };
  if (key) void show(); else ask();
  return h('div', {}, h('h1', {}, ['Inbox', 'Hộp thư góp ý']), out);
}
