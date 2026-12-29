import { describe, expect, it } from 'vitest';
import { device } from '../src/ui/feedback';
import { DatabaseSync } from 'node:sqlite';
import { type Env, NoteBox, cleanNote, handleFeedback, sender } from '../worker/index';

const U = 'https://x.test/api/feedback';
const KEY = 'một khóa đủ dài';
function setup(over: Partial<Env> = {}, allow = true) {
  const seen: string[] = [];
  const NOTES = { idFromName: (n: string) => n, get: () => ({ fetch: async (r: Request) => { seen.push(`${r.method} ${new URL(r.url).search} ${await r.text()}`); return Response.json({ notes: [] }); } }) };
  return { seen, env: { NOTES, FEEDBACK_KEY: KEY, LIMITER: { limit: async () => ({ success: allow }) }, ...over } as unknown as Env };
}
const post = (body: string, origin = 'https://x.test') => new Request(U, { method: 'POST', headers: { origin }, body });
const auth = (key: string, method = 'GET') => new Request(`${U}?id=3`, { method, headers: { origin: 'https://x.test', authorization: `Bearer ${encodeURIComponent(key)}` } });

describe('Feedback', () => {
  it('keeps known fields only and cuts them to size', () => {
    expect(cleanNote({ kind: 'words', text: ' câu\nnày kỳ ', page: 'van-nam', device: 'iPhone', ip: '1.2.3.4' })).toEqual({ kind: 'words', text: 'câu\nnày kỳ', page: 'van-nam', device: 'iPhone' });
    expect(cleanNote({ kind: 'x', text: 'a'.repeat(5000) })).toMatchObject({ kind: 'bug', page: '' });
    expect(cleanNote({ text: 'a'.repeat(5000) })!.text).toHaveLength(1000);
    for (const bad of [null, 'x', {}, { text: ' ' }, { text: 5 }]) expect(cleanNote(bad)).toBeNull();
  });
  it('takes a note from the site and refuses the rest', async () => {
    const { env, seen } = setup();
    expect((await handleFeedback(post('{"text":"xin chào"}'), env)).status).toBe(200);
    expect(seen).toHaveLength(1);
    expect((await handleFeedback(post('{"text":"xin chào"}', 'https://evil.test'), env)).status).toBe(403);
    expect((await handleFeedback(post('nope'), env)).status).toBe(400);
    expect((await handleFeedback(post('a'.repeat(9000)), env)).status).toBe(413);
    expect((await handleFeedback(post('{"text":"xin chào"}'), setup({}, false).env)).status).toBe(429);
    expect(seen).toHaveLength(1);
  });
  /** The real box on a real SQLite, the way Durable Objects offer it. */
  function realBox() {
    const db = new DatabaseSync(':memory:');
    const box = new NoteBox({ storage: { sql: { exec: (q: string, ...v: unknown[]) => { const st = db.prepare(q); const rows = /^SELECT/.test(q) ? st.all(...v as string[]) : (st.run(...v as string[]), []); return { toArray: () => rows as Record<string, unknown>[] }; } } } });
    return { env: { NOTES: { idFromName: (n: string) => n, get: () => box }, FEEDBACK_KEY: KEY } as unknown as Env, db };
  }
  const from = (ip: string, r: Request) => { r.headers.set('cf-connecting-ip', ip); return r; };
  it('lets only the key holder read or delete', async () => {
    const { env } = realBox();
    await handleFeedback(post('{"text":"xin chào"}'), env);
    expect((await handleFeedback(new Request(U), env)).status).toBe(401);
    expect((await handleFeedback(auth('sai'), env)).status).toBe(401);
    expect((await handleFeedback(auth('sai', 'DELETE'), env)).status).toBe(401);
    expect((await (await handleFeedback(auth(KEY), env)).json() as { notes: { text: string }[] }).notes.map((n) => n.text)).toEqual(['xin chào']);
    const del = new Request(`${U}?id=1`, { method: 'DELETE', headers: { origin: 'https://x.test', authorization: `Bearer ${encodeURIComponent(KEY)}` } });
    expect((await handleFeedback(del, env)).status).toBe(200);
    expect((await (await handleFeedback(auth(KEY), env)).json() as { notes: unknown[] }).notes).toEqual([]);
    for (const k of [undefined, '', 'ngắn']) expect((await handleFeedback(auth(k ?? ''), setup({ FEEDBACK_KEY: k }).env)).status).toBe(503);
  });
  it('shuts the inbox after ten wrong keys, even for the right one', async () => {
    const { env, db } = realBox();
    for (let i = 0; i < 30; i++) expect((await handleFeedback(from('9.9.9.9', auth(KEY)), env)).status).toBe(200); // right keys cost nothing
    const burst = await Promise.all(Array.from({ length: 40 }, () => handleFeedback(from('1.1.1.1', auth('sai')), env)));
    expect(burst.filter((r) => r.status === 401)).toHaveLength(10);
    expect((await handleFeedback(from('1.1.1.1', auth(KEY)), env)).status).toBe(429);
    expect((await handleFeedback(from('9.9.9.9', auth(KEY)), env)).status).toBe(200);
    for (let i = 0; i < 400; i++) await handleFeedback(from(`2.2.${i}.1`, auth('sai')), env);
    expect((await handleFeedback(from('3.3.3.3', auth('sai')), env)).status).toBe(429); // 300 a day over all senders
    db.exec("UPDATE misses SET day = '2000-01-01'"); // the next day
    expect((await handleFeedback(from('1.1.1.1', auth(KEY)), env)).status).toBe(200);
    expect(db.prepare("SELECT COUNT(*) AS n FROM misses WHERE day = '2000-01-01'").get()).toEqual({ n: 0 });
  });
  it('counts one IPv6 network as one sender', () => {
    const s = (ip: string) => sender(from(ip, new Request(U)));
    expect(s('203.0.113.7')).toBe('203.0.113.7');
    expect(s('2001:db8:1:2:3:4:5:6')).toBe('2001:db8:1:2');
    expect(s('2001:0DB8:1:2::9')).toBe('2001:db8:1:2');
    expect(s('2001:db8::1')).toBe('2001:db8:0:0');
    expect(s('::1')).toBe('0:0:0:0');
    expect(sender(new Request(U))).toBe('unknown');
  });
  it('names the phone and the app it was opened in', () => {
    const ios = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)';
    expect(device(`${ios} Version/26.1 Mobile/15E148 Safari/604.1`, 5, '390×844')).toBe('iPhone 26.1 · Safari · 390×844');
    expect(device(`${ios} Mobile/15E148 Zalo iOS/600`, 5, 's')).toBe('iPhone · Zalo · s');
    expect(device('Mozilla/5.0 (Linux; Android 15; SM-S938B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36', 5, 's')).toBe('Android 15 · Chrome · s');
  });
});
