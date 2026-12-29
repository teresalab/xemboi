/** Birth-data form shared by the modules. Data stays in this browser. */
import { PLACES } from '../data/places';
import type { T } from '../i18n';
import { MAX_YEAR, MIN_YEAR } from '../lib/lunar';
import { type Civil, isValidDate } from '../lib/time';
import { ANIMALS, BRANCHES } from '../lib/canchi';
import { type Child, chips, field, h, pad, section, select } from './dom';

export interface Profile {
  name: string; d: string; m: string; y: string; time: string; noTime: boolean;
  gender: 'male' | 'female'; place: string; zone: string; lat: string; lon: string;
}
export const blank = (): Profile => ({ name: '', d: '', m: '', y: '', time: '', noTime: false, gender: 'female', place: '0', zone: 'Asia/Bangkok', lat: '', lon: '' });

const KEY = 'xemboi.profiles';
function load(): Profile[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]') as Partial<Profile>[];
    return [0, 1].map((i) => ({ ...blank(), ...raw[i] }));
  } catch { return [blank(), blank()]; }
}
/** Index 0 is the user, 1 the other person in a compatibility check. */
export const profiles = load();
export function save() { try { localStorage.setItem(KEY, JSON.stringify(profiles)); } catch { /* private mode */ } }
export function forget() {
  profiles.splice(0, 2, blank(), blank());
  try { localStorage.removeItem(KEY); } catch { /* private mode */ }
}

export interface Needs { name?: boolean; time?: 'required' | 'optional'; /** 'old': only for births before 1976, when Vietnam's two halves kept different clocks. */ place?: boolean | 'old'; gender?: boolean; optional?: boolean }

export interface Birth { name: string; date: { y: number; m: number; d: number }; civil: Civil; timeKnown: boolean; gender: 'male' | 'female'; zone: string; lat: number; lon: number }

export class FormError extends Error { constructor(public text: T) { super(text[0]); } }

/** From 1976 on, a Tử Vi chart is the same wherever the person was born. */
export const askPlace = (needs: Needs, y: string) => needs.place === true || (needs.place === 'old' && /^\d{4}$/.test(y) && Number(y) < 1976);

export function parse(p: Profile, needs: Needs): Birth {
  const [y, m, d] = [Number(p.y), Number(p.m), Number(p.d)];
  if (![p.y, p.m, p.d].every((v) => /^\d+$/.test(v)) || !isValidDate(y, m, d)) throw new FormError(['Enter a real birth date: day, month and four-digit year.', 'Bạn kiểm tra lại ngày tháng sinh theo dương lịch và ghi đủ 4 chữ số của năm sinh.']);
  if (y < MIN_YEAR + 1 || y > MAX_YEAR - 1) throw new FormError([`Years ${MIN_YEAR + 1} to ${MAX_YEAR - 1} are supported.`, `Ở đây chỉ xem được cho người sinh từ năm ${MIN_YEAR + 1} đến năm ${MAX_YEAR - 1}.`]);
  const time = /^(\d{1,2}):(\d{2})/.exec(p.time);
  const timeKnown = !!time && !p.noTime;
  if (needs.time === 'required' && !timeKnown) throw new FormError(['Tử Vi needs the birth time. If you only know the two-hour period, pick it from the list. If not, try Numerology or Astrology.', 'Muốn coi Tử Vi, bạn cần biết giờ sinh. Nếu chỉ nhớ canh giờ, bạn chọn trong danh sách. Nếu không nhớ cả canh giờ, bạn có thể coi Thần số học hoặc Chiêm tinh.']);
  if (needs.time === 'optional' && !timeKnown && !p.noTime) throw new FormError(['Enter the birth time, or tick "I do not know the time".', 'Bạn nhập giờ sinh hoặc chọn “Không biết giờ sinh”.']);
  if (needs.name && !p.name.trim()) throw new FormError(['Enter the full birth name.', 'Bạn nhập đủ họ tên khai sinh nhé.']);
  const custom = p.place === 'custom';
  const place = custom ? null : PLACES[Number(p.place)] ?? PLACES[0]!;
  const lat = place?.lat ?? Number(p.lat);
  const lon = place?.lon ?? Number(p.lon);
  if (askPlace(needs, p.y) && custom && (!p.lat || !p.lon || !(Math.abs(lat) <= 90) || !(Math.abs(lon) <= 180))) {
    throw new FormError(['Enter latitude (-90 to 90) and longitude (-180 to 180).', 'Bạn nhập vĩ độ (-90 đến 90) và kinh độ (-180 đến 180) nhé.']);
  }
  return { name: p.name.trim(), date: { y, m, d }, timeKnown, gender: p.gender, lat, lon, zone: place?.zone ?? p.zone,
    civil: { y, m, d, h: timeKnown ? Number(time[1]) : 12, mi: timeKnown ? Number(time[2]) : 0 } };
}

const zones = () => (typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : ['Asia/Bangkok', 'Asia/Ho_Chi_Minh', 'Europe/London', 'America/New_York']);

export function birthFields(p: Profile, needs: Needs): HTMLElement {
  const num = (k: 'd' | 'm' | 'y', ph: string, max: number, auto: string) => h('input', {
    type: 'text', inputmode: 'numeric', maxlength: max, placeholder: ph, value: p[k], autocomplete: auto,
    oninput: (e: Event) => {
      const box = e.target as HTMLInputElement;
      p[k] = box.value.trim(); // kept as typed: dropping a minus sign would turn -1 into a real day
      save();
      placeBox.hidden = !askPlace(needs, p.y);
      // A full day or month moves on to the next empty box.
      const next = box.closest('.field')?.nextElementSibling?.querySelector('input');
      if (next && !next.value && p[k].length === max && /^\d+$/.test(p[k]) && (e as InputEvent).inputType === 'insertText') next.focus();
    },
  });
  const box = h('div', { class: 'fields' });
  const placeBox = h('div', { class: 'fields' });
  if (needs.name) box.append(field(['Full birth name', 'Họ tên khai sinh'], h('input', { type: 'text', value: p.name, autocomplete: 'name', oninput: (e: Event) => { p.name = (e.target as HTMLInputElement).value; save(); } })));
  box.append(h('div', { class: 'row three' }, field(['Day', 'Ngày'], num('d', 'dd', 2, 'bday-day')), field(['Month', 'Tháng'], num('m', 'mm', 2, 'bday-month')), field(['Year', 'Năm'], num('y', 'yyyy', 4, 'bday-year'))));
  if (needs.time) {
    const time = h('input', { type: 'time', value: p.time, disabled: p.noTime && needs.time === 'optional', oninput: () => { p.time = time.value; save(); } });
    if (needs.time === 'required') { p.noTime = false; }
    box.append(field(['Birth time (local clock)', 'Giờ sinh (giờ địa phương)'], time));
    // Many families remember only the traditional two-hour period; its middle seats the same chart.
    if (needs.time === 'required') { const canh = select([['', ['Choose…', 'Chọn canh giờ…']], ['00:30', ['Tý, Rat, after midnight (0-1h)', 'Tý, sau nửa đêm (0-1h)']],
      ...BRANCHES.slice(1).map((b, i) => [`${pad(i * 2 + 2)}:00`, [`${b}, ${ANIMALS[i + 1]![0]} (${i * 2 + 1}-${i * 2 + 3}h)`, `${b} (${i * 2 + 1}-${i * 2 + 3}h)`] as T] as const), ['23:30', ['Tý, Rat, before midnight (23-24h)', 'Tý, trước nửa đêm (23-24h)']]], '', (v) => { if (v) { p.time = time.value = v; save(); } });
      time.addEventListener('input', () => { canh.value = ''; });
      box.append(field(['Or pick the two-hour period', 'Hoặc chỉ nhớ canh giờ'], canh)); }
    if (needs.time === 'optional') {
      const box2 = h('input', { type: 'checkbox', checked: p.noTime, onchange: () => { p.noTime = box2.checked; time.disabled = p.noTime; save(); } });
      box.append(h('label', { class: 'check' }, box2, h('span', {}, ['I do not know the time', 'Không biết giờ sinh'])));
    }
  }
  if (needs.gender) box.append(chips(['Sex', 'Giới tính'], [['female', ['Female', 'Nữ']], ['male', ['Male', 'Nam']]], p.gender, (v) => { p.gender = v; save(); }));
  if (needs.place) {
    const extra = h('div', {});
    const text = (k: 'lat' | 'lon') => h('input', { type: 'text', inputmode: 'text', value: p[k], oninput: (e: Event) => { p[k] = (e.target as HTMLInputElement).value.trim().replace(',', '.'); save(); } });
    const draw = () => {
      extra.replaceChildren();
      if (p.place === 'custom') {
        extra.append(h('div', { class: 'row three' }, field(['Latitude', 'Vĩ độ'], text('lat')), field(['Longitude', 'Kinh độ'], text('lon')),
          field(['Time zone', 'Múi giờ'], select(zones().map((z) => [z, z] as const), p.zone, (v) => { p.zone = v; save(); }))));
      }
    };
    placeBox.append(field(['Birthplace', 'Nơi sinh'], select([...PLACES.map((x, i) => [String(i), x.name] as const), ['custom', ['Other place (coordinates)', 'Nơi khác (nhập tọa độ)']]], p.place, (v) => { p.place = v; save(); draw(); }),
      needs.place === 'old' ? ['Asked only for births before 1976: north and south Vietnam kept different clocks then, which can move the birth hour.', 'Bạn chỉ cần cho biết nơi sinh nếu sinh trước năm 1976. Hồi đó có lúc hai miền Nam Bắc dùng giờ khác nhau nên khi tính lại, giờ sinh có thể rơi vào canh giờ khác.']
        : ['Pick the nearest city.', 'Bạn chọn thành phố gần nhất.']), extra);
    placeBox.hidden = !askPlace(needs, p.y);
    box.append(placeBox);
    draw();
  }
  return box;
}

/** Form with validation message and a submit button; remembers whether it was run, so a language switch can redraw. */
export function form(opts: { title: Child; button: Child; body: Child[]; submit: () => void; ran?: boolean }): HTMLElement {
  const error = h('p', { class: 'error', role: 'alert' });
  const run = () => {
    error.textContent = '';
    try { opts.submit(); } catch (e) {
      if (!(e instanceof FormError)) throw e;
      error.append(h('span', {}, e.text));
      // An older answer left on the page would look like the answer to what was just typed.
      const old = box.nextElementSibling;
      if (old?.hasAttribute('aria-live')) old.replaceChildren();
    }
  };
  const el = h('form', { novalidate: true, onsubmit: (e: Event) => { e.preventDefault(); run(); } }, ...opts.body, error, h('button', { type: 'submit' }, opts.button));
  if (opts.ran) queueMicrotask(run);
  const box = section(opts.title, el);
  return box;
}

/** Birth details as one line for the cover of a saved copy. */
export const birthLine = (d: { y: number; m: number; d: number }, time = ''): T => [`Born ${d.d}/${d.m}/${d.y}${time && `, ${time}`}`, `Sinh ${d.d}/${d.m}/${d.y}${time && `, ${time}`}`];
