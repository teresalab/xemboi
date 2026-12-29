import { describe, expect, it, vi } from 'vitest';
import { FACE, FEATURES, PALM, sanitizePicks } from '../src/data/features';
import { MOLE_ZONES, locateMole } from '../src/data/moles';
import worker, { DailyCounter, VisitCounter, type Env, extractJson, handleVision, prompt } from '../worker/index';
import { MAX_BYTES } from '../worker/limits';
import { sharpness } from '../src/lib/sharpness';

const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);
const env = (out: unknown, extra: Partial<Env> = {}) => {
  const run = vi.fn(async () => { if (out instanceof Error) throw out; return out; });
  return { run, env: { AI: { run }, ASSETS: { fetch: async () => new Response('asset') }, ...extra } as Env };
};
const post = (kind = 'palm', body: Uint8Array = JPEG, headers: Record<string, string> = {}) =>
  new Request(`https://x.test/api/vision?kind=${kind}`, { method: 'POST', body: body as BodyInit, headers: { origin: 'https://x.test', 'content-type': 'image/jpeg', ...headers } });

describe('Photo endpoint', () => {
  it('returns only known options and drops everything else', async () => {
    const { env: e, run } = env({ response: 'Sure! {"visible": true, "features": {"hand": "air", "heart": "unclear", "life": "you will die", "age": "30"}}' });
    const res = await handleVision(post(), e);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ features: { hand: 'air' } });
    expect(res.headers.get('cache-control')).toBe('no-store');
    const [, input] = run.mock.calls[0] as unknown as [string, { store: boolean; messages: { content: { image_url?: { url: string } }[] }[] }];
    expect(input.messages[0]!.content[1]!.image_url!.url).toBe(`data:image/jpeg;base64,${btoa(String.fromCharCode(...JPEG))}`);
    expect(input.store).toBe(false);
  });
  it('takes a closer view of the palm as a second picture, and refuses a wrong cut', async () => {
    const two = new Uint8Array([...JPEG, ...JPEG, 9]);
    const at = (cut: string, kind = 'palm') => new Request(`https://x.test/api/vision?kind=${kind}&cut=${cut}`, { method: 'POST', body: two, headers: { origin: 'https://x.test' } });
    const { env: e, run } = env({ response: '{"visible":true,"features":{"hand":"air"}}' });
    expect((await handleVision(at(String(JPEG.length)), e)).status).toBe(200);
    const [, input] = run.mock.calls[0] as unknown as [string, { messages: { content: { text?: string; image_url?: { url: string } }[] }[] }];
    const [text, first, second] = input.messages[0]!.content;
    expect(text!.text).toContain('second picture');
    expect([first, second].map((p) => atob(p!.image_url!.url.split(',')[1]!).length)).toEqual([JPEG.length, JPEG.length + 1]);
    run.mockClear();
    expect(await Promise.all(['3', '-1', '1.5', '999'].map(async (c) => (await handleVision(at(c), e)).status))).toEqual([415, 400, 400, 400]);
    expect(run).not.toHaveBeenCalled();
    expect(prompt('palm')).not.toContain('second picture');
  });
  it('scores a sharp frame above a blurred one', () => {
    const picture = (f: (x: number) => number) => Array.from({ length: 16 * 16 * 4 }, (_, i) => (i % 4 === 3 ? 255 : f(Math.floor(i / 4) % 16)));
    expect(sharpness(picture((x) => (x < 8 ? 0 : 200)), 16)).toBeGreaterThan(sharpness(picture((x) => x * 12.5), 16));
    expect(sharpness(picture(() => 90), 16)).toBe(0);
  });
  it('accepts the chat-completions shape', async () => {
    const { env: e } = env({ choices: [{ message: { content: '```json\n{"visible":true,"features":{"nose":"straight"}}\n```' } }] });
    expect(await (await handleVision(post('face'), e)).json()).toEqual({ features: { nose: 'straight' } });
  });
  it.each([
    ['wrong method', () => new Request('https://x.test/api/vision?kind=palm'), 405], ['other origin', () => post('palm', JPEG, { origin: 'https://evil.test' }), 403],
    ['unknown kind', () => post('foot'), 400], ['not a JPEG', () => post('palm', new Uint8Array([1, 2, 3, 4])), 415], ['too large', () => post('palm', new Uint8Array(MAX_BYTES + 1)), 413],
  ])('refuses %s without calling the model', async (_n, req, status) => {
    const { env: e, run } = env({});
    expect((await handleVision(req(), e)).status).toBe(status);
    expect(run).not.toHaveBeenCalled();
  });
  it('says so when the photo shows something else, or the model fails', async () => {
    expect((await handleVision(post(), env({ response: '{"visible":false,"features":{"hand":"air"}}' }).env)).status).toBe(422);
    expect((await handleVision(post(), env({ response: 'no idea' }).env)).status).toBe(502);
    expect((await handleVision(post(), env(new Error('secret detail')).env)).status).toBe(502);
  });
  it('tells a used-up daily allowance apart from a broken model', async () => {
    const res = await handleVision(post(), env(new Error('4006: you have used up your daily free allocation of 10,000 neurons')).env);
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ error: 'quota' });
  });
  it('stops at the daily ceiling, starts again the next day, and fails closed', async () => {
    const kept = new Map<string, unknown>();
    const counter = new DailyCounter({ storage: { get: async <T>(k: string) => kept.get(k) as T | undefined, put: async (k, v) => { kept.set(k, v); } } });
    const DAILY = { idFromName: (x: string) => x, get: () => counter };
    const { env: e, run } = env({ response: '{"visible":true,"features":{"hand":"air"}}' }, { DAILY, DAILY_PHOTOS: '2' });
    vi.useFakeTimers({ now: new Date('2027-01-01T23:00:00Z'), toFake: ['Date'] });
    try {
      expect([(await handleVision(post(), e)).status, (await handleVision(post(), e)).status, (await handleVision(post(), e)).status]).toEqual([200, 200, 503]);
      expect(run).toHaveBeenCalledTimes(2);
      vi.setSystemTime(new Date('2027-01-02T00:00:01Z'));
      expect((await handleVision(post(), e)).status).toBe(200);
    } finally { vi.useRealTimers(); }
    const broken = env({}, { DAILY: { idFromName: (x: string) => x, get: () => ({ fetch: async () => { throw new Error('down'); } }) }, DAILY_PHOTOS: '2' });
    expect((await handleVision(post(), broken.env)).status).toBe(502);
    expect((await handleVision(post(), env({}, { DAILY }).env)).status).toBe(503); // no ceiling set means none allowed
    expect(broken.run).not.toHaveBeenCalled();
  });
  it('shows today\'s count without using a reading', async () => {
    const kept = new Map<string, unknown>();
    const counter = new DailyCounter({ storage: { get: async <T>(k: string) => kept.get(k) as T | undefined, put: async (k, v) => { kept.set(k, v); } } });
    const { env: e } = env({ response: '{"visible":true,"features":{"hand":"air"}}' }, { DAILY: { idFromName: (x: string) => x, get: () => counter }, DAILY_PHOTOS: '2' });
    const look = async () => (await worker.fetch(new Request('https://x.test/api/quota'), e)).json();
    vi.useFakeTimers({ now: new Date('2027-01-01T23:00:00Z'), toFake: ['Date'] });
    try {
      expect([await look(), await look()]).toEqual([{ used: 0, max: 2 }, { used: 0, max: 2 }]);
      for (let i = 0; i < 3; i++) await handleVision(post(), e);
      expect(await look()).toEqual({ used: 2, max: 2 });
      vi.setSystemTime(new Date('2027-01-02T00:00:01Z'));
      expect(await look()).toEqual({ used: 0, max: 2 });
    } finally { vi.useRealTimers(); }
    expect((await worker.fetch(new Request('https://x.test/api/quota'), env({}).env)).status).toBe(404);
  });
  it('counts visits by Vietnam day and keeps the total', async () => {
    const kept = new Map<string, unknown>();
    const counter = new VisitCounter({ storage: { get: async <T>(k: string) => kept.get(k) as T | undefined, put: async (k, v) => { kept.set(k, v); } } });
    let allow = true;
    const limit = vi.fn(async () => ({ success: allow }));
    const { env: e } = env({}, { VISITS: { idFromName: (x: string) => x, get: () => counter }, LIMITER: { limit } });
    const go = async (method: string, origin = 'https://x.test') => (await worker.fetch(new Request('https://x.test/api/visits', { method, headers: { origin } }), e)).json();
    vi.useFakeTimers({ now: new Date('2027-01-01T16:59:00Z'), toFake: ['Date'] });
    try {
      await go('POST');
      expect(await go('POST')).toEqual({ today: 2, total: 2 });
      expect(await go('POST', 'https://other.test')).toEqual({ today: 2, total: 2 });
      allow = false;
      expect(await go('POST')).toEqual({ today: 2, total: 2 });
      vi.setSystemTime(new Date('2027-01-01T17:00:00Z')); // midnight in Vietnam
      expect(await go('GET')).toEqual({ today: 0, total: 2 });
      allow = true;
      expect(await go('POST')).toEqual({ today: 1, total: 3 });
    } finally { vi.useRealTimers(); }
    expect((await worker.fetch(new Request('https://x.test/api/visits'), env({}).env)).status).toBe(404);
  });
  it('rate-limits', async () => {
    const { env: e, run } = env({}, { LIMITER: { limit: async () => ({ success: false }) } });
    expect((await handleVision(post(), e)).status).toBe(429);
    expect(run).not.toHaveBeenCalled();
  });
  it('has a second limit shared by all visitors, spent only on real photos', async () => {
    const limit = vi.fn(async () => ({ success: false }));
    const { env: e, run } = env({}, { LIMITER_ALL: { limit } });
    expect((await handleVision(post('palm', new Uint8Array([1, 2, 3, 4])), e)).status).toBe(415);
    expect(limit).not.toHaveBeenCalled();
    expect((await handleVision(post(), e)).status).toBe(429);
    expect(limit).toHaveBeenCalledWith({ key: 'all' });
    expect(run).not.toHaveBeenCalled();
  });
  it('never logs', async () => {
    const spies = (['log', 'error', 'warn', 'info'] as const).map((k) => vi.spyOn(console, k));
    await handleVision(post(), env(new Error('x')).env);
    await handleVision(post(), env({ response: '{}' }).env);
    for (const s of spies) expect(s).not.toHaveBeenCalled();
  });
  it('routes other paths to static files', async () => {
    const { env: e } = env({});
    expect(await (await worker.fetch(new Request('https://x.test/'), e)).text()).toBe('asset');
    expect((await worker.fetch(new Request('https://x.test/api/nope'), e)).status).toBe(404);
  });
  it('lists every option in the prompt', () => {
    for (const k of ['palm', 'face'] as const) for (const f of FEATURES[k]) for (const o of f.options) expect(prompt(k)).toContain(`"${o.id}"`);
  });
  it('survives odd model output', () => {
    expect([null, {}, { response: 5 }, { response: '}{' }, { response: '{bad}' }].map(extractJson)).toEqual([null, null, null, null, null]);
    expect(sanitizePicks('palm', null)).toEqual({});
    expect(sanitizePicks('palm', { hand: ['air'] })).toEqual({});
  });
});

describe('Reading data', () => {
  it('gives a good and a bad side in both languages', () => {
    for (const f of [...PALM, ...FACE]) for (const o of f.options) for (const t of [...o.label, ...o.good, ...o.bad]) expect(t.length).toBeGreaterThan(1);
    for (const z of MOLE_ZONES) for (const t of [...z.name, ...z.good, ...z.bad]) expect(t?.length).toBeGreaterThan(1);
    expect(FACE.map((f) => f.id)).toEqual(expect.arrayContaining(['ears', 'nose', 'eyes']));
  });
  it('has no duplicate ids', () => {
    for (const f of [...PALM, ...FACE]) expect(new Set(f.options.map((o) => o.id)).size).toBe(f.options.length);
    expect(new Set(MOLE_ZONES.map((z) => z.id)).size).toBe(MOLE_ZONES.length);
  });
});

describe('Moles', () => {
  it('finds each zone at its own spot, on both sides', () => {
    for (const z of MOLE_ZONES) {
      expect(locateMole(z.x, z.y)?.zone.id).toBe(z.id);
      expect(locateMole(200 - z.x, z.y)?.zone.id).toBe(z.id);
    }
  });
  it('names the side from the person’s point of view', () => {
    expect(locateMole(52, 142)?.side).toBe('right');
    expect(locateMole(148, 142)?.side).toBe('left');
    expect(locateMole(101, 136)?.side).toBe('centre');
  });
  it('ignores taps outside the face', () => expect([locateMole(3, 5), locateMole(198, 255), locateMole(8, 250)]).toEqual([null, null, null]));
});
