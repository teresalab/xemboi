import { UPDATED } from './data/updated';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/yeseva-one/400.css';
import './style.css';
import { getLang, pickLang, setLang, tr } from './i18n';
import { h } from './ui/dom';
import { MODULES } from './ui/modules';
import { feedbackButton } from './ui/feedback';
import { themeButton } from './ui/theme';
import { menuArt } from './ui/art';

if (location.protocol === 'http:' && !['localhost', '127.0.0.1'].includes(location.hostname)) location.replace(location.href.replace('http:', 'https:'));

const LANG_KEY = 'xemboi.lang';
let saved: string | null = null;
try { saved = localStorage.getItem(LANG_KEY); } catch { /* private mode */ }
setLang(pickLang(location.search, saved, navigator.language, Intl.DateTimeFormat().resolvedOptions().timeZone));
if (/[?&]lang=/.test(location.search)) {
  // Remember the language of the link, and take it out of the address so that the switch still works after a reload.
  try { localStorage.setItem(LANG_KEY, getLang()); } catch { /* private mode */ }
  const q = new URLSearchParams(location.search);
  q.delete('lang');
  history.replaceState(null, '', `${location.pathname}${q.size ? `?${q}` : ''}${location.hash}`);
}

const app = document.getElementById('app')!;
let turn = 0;

/** Where people tend to go next from each page. */
const NEXT: Record<string, readonly string[]> = {
  'hoi-thay': ['bat-bai', 'xin-xam', 'van-nam'], 'bat-bai': ['hoi-thay', 'tarot', 'thay-de'],
  tarot: ['xin-xam', 'i-ching', 'astrology'], 'xin-xam': ['tarot', 'i-ching', 'thay-de'], 'i-ching': ['tarot', 'xin-xam', 'good-days'], 'thay-de': ['cau-doi', 'xin-xam', 'van-nam'], 'xin-chu': ['cau-doi', 'xin-xam', 'van-nam'], 'cau-doi': ['thay-de', 'xin-xam', 'van-nam'],
  'van-nam': ['tu-vi', 'xin-xam', 'good-days'], 'tu-vi': ['van-nam', 'astrology', 'compatibility'], astrology: ['tarot', 'tu-vi', 'compatibility'], numerology: ['tu-vi', 'astrology', 'compatibility'], compatibility: ['good-days', 'tarot', 'tu-vi'],
  palm: ['face', 'moles', 'tarot'], face: ['palm', 'moles', 'tarot'], moles: ['face', 'palm', 'tarot'], calendar: ['good-days', 'xin-xam', 'tu-vi'], 'good-days': ['calendar', 'compatibility', 'xin-xam'],
};
const nextUp = (id: string) => NEXT[id] && h('aside', { class: 'next' }, h('h2', {}, ['Try next', 'Coi tiếp']), h('ul', {}, NEXT[id].map((n) => { const m = MODULES.find((x) => x.id === n)!;
  return h('li', {}, h('a', { href: `#/${n}` }, h('img', { class: 'arch', src: menuArt(n), alt: '', width: 400, height: 520, loading: 'lazy' }), h('strong', {}, m.name))); })));

function retry(): boolean {
  try {
    const last = Number(sessionStorage.getItem('xemboi.retry') ?? 0);
    sessionStorage.setItem('xemboi.retry', String(Date.now()));
    return Date.now() - last > 60_000;
  } catch { return false; } // no storage: a loop could not be stopped
}

/** The count is shown once the total is worth showing. Visits are counted all along. */
const SHOW_FROM = 5000;
/** Visit count in the footer. One browser counts once a day; without storage it only looks. */
let visits: Promise<{ today: number; total: number } | null> | null = null;
async function countVisit() {
  let method = 'GET';
  try {
    const day = new Date(Date.now() + 7 * 3_600_000).toISOString().slice(0, 10);
    if (localStorage.getItem('xemboi.visit') !== day) { localStorage.setItem('xemboi.visit', day); method = 'POST'; }
  } catch { /* private mode */ }
  try {
    const res = await fetch('/api/visits', { method, signal: AbortSignal.timeout(8000) });
    const v = await res.json() as { today?: unknown; total?: unknown };
    return res.ok && typeof v.today === 'number' && typeof v.total === 'number' ? { today: v.today, total: v.total } : null;
  } catch { return null; } // offline, or no Worker: no line
}
const visitLine = () => {
  const line = h('p', { class: 'visits', hidden: true });
  void (visits ??= countVisit()).then((v) => {
    if (!v || v.total < SHOW_FROM) return;
    line.append(tr([`Visits today: ${v.today.toLocaleString('en')} · in all: ${v.total.toLocaleString('en')}`, `Hôm nay ${v.today.toLocaleString('vi')} lượt ghé · tổng cộng ${v.total.toLocaleString('vi')}`]));
    line.hidden = false;
  });
  return line;
};

async function render(keepScroll = false) {
  const mine = ++turn;
  const [id = '', part] = location.hash.replace(/^#\/?/, '').split('/');
  const mod = MODULES.find((x) => x.id === id);
  const inbox = id === 'hop-thu'; // the owner's page; linked from nowhere
  const news = id === 'co-gi-moi'; // linked from the footer
  if (id && !mod && !inbox && !news) history.replaceState(null, '', '#/'); // unknown address: this is the home page
  const lang = getLang();
  document.documentElement.lang = lang;
  document.title = mod || news ? `${tr(mod ? mod.name : ['What’s new', 'Có gì mới'])} · Xem Bói` : 'Xem Bói';

  let content: Node;
  try { content = (await (mod ? mod.load() : inbox ? import('./ui/pages/inbox') : news ? import('./ui/pages/changelog') : import('./ui/pages/home'))).default(); } catch (e) {
    // Right after an update the old page asks for files that are gone: fetch the new page, at most once a minute.
    if (navigator.onLine && retry()) { location.reload(); return; }
    console.error(e);
    content = h('p', { class: 'error' }, ['This page could not load. Check the connection and reload.', 'Không tải được trang. Bạn kiểm tra mạng rồi tải lại nhé.']);
  }
  if (mine !== turn) return; // a newer navigation won

  const y = scrollY;
  const switchTo = lang === 'en' ? 'vi' : 'en';
  app.replaceChildren(
    h('a', { class: 'skip', href: '#main', onclick: (e: Event) => { e.preventDefault(); document.getElementById('main')?.focus(); } }, ['Skip to content', 'Tới nội dung']),
    h('header', {},
      h('a', { class: 'brand', href: '#/' }, 'Xem Bói'),
      h('div', { class: 'tools' }, themeButton(lang === 'vi'), h('button', { type: 'button', class: 'lang', 'aria-label': lang === 'en' ? 'Chuyển sang tiếng Việt' : 'Switch to English', onclick: () => {
        setLang(switchTo);
        try { localStorage.setItem(LANG_KEY, switchTo); } catch { /* private mode */ }
        void render(true);
      } }, h('span', { class: lang === 'en' ? 'on' : '' }, 'EN'), h('span', { class: lang === 'vi' ? 'on' : '' }, 'VI')))),
    mod ? h('nav', { 'aria-label': ['Modules', 'Các mục'] }, MODULES.map((x) => h('a', { href: `#/${x.id}`, 'aria-current': x.id === id ? 'page' : null }, x.name))) : '',
    h('main', { id: 'main', tabindex: -1 }, mod && h('div', { class: 'title' }, mod.group && h('img', { class: 'arch', src: menuArt(mod.id), alt: '', width: 400, height: 520 }), h('div', {}, h('h1', {}, mod.name), h('p', {}, mod.about))), content, nextUp(id)),
    h('footer', {},
      feedbackButton(),
      h('p', { class: 'fun' }, ['For entertainment only. Not advice on health, money, law or relationships.', 'Chỉ để giải trí. Không phải lời khuyên về sức khỏe, tiền bạc, pháp lý hay tình cảm.']),
      h('p', {}, h('a', { href: '#/about' }, ['Methods, privacy and credits', 'Cách tính, quyền riêng tư và ghi công'])),
      h('p', {}, h('a', { href: '#/co-gi-moi' }, [`What’s new · updated ${UPDATED.split('-').reverse().map(Number).join('/')}`, `Có gì mới · cập nhật ${UPDATED.split('-').reverse().map(Number).join('/')}`])), visitLine()));
  const current = app.querySelector<HTMLElement>('nav a[aria-current]');
  if (current) current.parentElement!.scrollLeft = current.offsetLeft - current.parentElement!.offsetLeft - 60;
  scrollTo(0, keepScroll ? y : 0);
  if (part) { history.replaceState(null, '', `#/${id}`); document.getElementById(part)?.scrollIntoView(); }
}
addEventListener('hashchange', () => void render());
void render();
