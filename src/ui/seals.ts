/** The two masters' seals. Letters are built from straight strokes, the way seal carvers square them off, under a pair of goat horns. */
export type Master = 'duc' | 'thanh';

/** Strokes on a grid of 4 by 6 for each letter. */
const LETTER: Record<string, string> = {
  'Đ': 'M0 0H2.6Q4 0 4 1.4V4.6Q4 6 2.6 6H0ZM-.9 3H1.9', 'Ứ': 'M0 0V4.6Q0 6 1.4 6H2.6Q4 6 4 4.6V0M4 .6H5V-.7M1.6 -1L2.7 -2.2', C: 'M4 0H1.4Q0 0 0 1.4V4.6Q0 6 1.4 6H4',
  T: 'M0 0H4M2 0V6', H: 'M0 0V6M4 0V6M0 3H4', 'À': 'M0 6V1.4Q0 0 1.4 0H2.6Q4 0 4 1.4V6M0 3.6H4M2.6 -1L1.3 -2.2', N: 'M0 6V0H2.6Q4 0 4 1.4V6',
};
const word = (text: string, x: number, y: number, s: number, gap: number) => [...text].map((c, i) => `<path transform="translate(${x + i * (4 * s + gap)} ${y}) scale(${s})" d="${LETTER[c]}"/>`).join('');
/** Horns and beard, so nobody mistakes whose seal it is. */
const horns = (x: number, y: number, s: number) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-2 0C-3 -6 -9 -9 -14 -6C-18 -3 -17 3 -12 3C-9 3 -8 0 -10 -1M2 0C3 -6 9 -9 14 -6C18 -3 17 3 12 3C9 3 8 0 10 -1"/>`;

export function seal(who: Master): string {
  // Rough edges and gaps where the paste did not reach the paper.
  const worn = '<filter id="w" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -10 7.6" result="h"/><feComposite in="d" in2="h" operator="in"/></filter>';
  const body = who === 'duc'
    // Thầy Đức: a square seal, white letters cut out of red.
    ? `<rect x="6" y="6" width="148" height="148" rx="13" fill="#b9201a"/><g fill="none" stroke="#f3e6c6" stroke-width="6.4" stroke-linecap="square" stroke-linejoin="round"><rect x="15" y="15" width="130" height="130" rx="7" stroke-width="3"/>${horns(80, 47, 1.45).replace('d=', 'stroke-width="4.2" d=')}</g><g fill="none" stroke="#f3e6c6" stroke-width="1" stroke-linecap="square">${word('ĐỨC', 30, 77, 6.2, 14)}</g><path d="M74 131q6 9 12 0" fill="none" stroke="#f3e6c6" stroke-width="4"/>`
    // Thầy Thành: a round seal, red letters on bare paper.
    : `<g fill="none" stroke="#b9201a"><circle cx="80" cy="80" r="71" stroke-width="7"/><circle cx="80" cy="80" r="62" stroke-width="2"/>${horns(80, 43, 1.35).replace('d=', 'stroke-width="4.4" d=')}<g stroke-width="1.15" stroke-linecap="square">${word('THÀNH', 32, 76, 4.1, 3.6)}</g><path d="M66 111Q68 122 76 131M80 111V136M94 111Q92 122 84 131" stroke-width="4.4" stroke-linecap="round"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="320" height="320">${worn}<g filter="url(#w)">${body}</g></svg>`;
}
export const sealUrl = (who: Master) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(seal(who))}`;
