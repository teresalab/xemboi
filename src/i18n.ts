/** Every user-visible string is an English/Vietnamese pair. English is the base language. */
export type Lang = 'en' | 'vi';
export type T = readonly [en: string, vi: string];

let current: Lang = 'en';
export const getLang = () => current;
export const setLang = (l: Lang) => { current = l; };
export const tr = (t: T, lang: Lang = current): string => t[lang === 'en' ? 0 : 1];

/** A link can ask for a language (?lang=vi). Then comes the visitor's own choice, then the phone: its language, or a clock set to Vietnam. */
export function pickLang(query: string, saved: string | null, language: string, zone: string): Lang {
  const asked = new URLSearchParams(query).get('lang');
  for (const x of [asked, saved]) if (x === 'vi' || x === 'en') return x;
  return language.toLowerCase().startsWith('vi') || zone === 'Asia/Ho_Chi_Minh' || zone === 'Asia/Saigon' ? 'vi' : 'en';
}
