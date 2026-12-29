/** A PDF whose pages are JPEG pictures. Small enough to write by hand, so no library is needed. */
export interface PageImage { jpeg: Uint8Array; width: number; height: number }
export function imagePdf(pages: readonly PageImage[], title: string): Uint8Array<ArrayBuffer> {
  const text = new TextEncoder();
  const parts: Uint8Array[] = [];
  const at: number[] = [];
  let size = 0;
  const put = (x: string | Uint8Array) => { const b = typeof x === 'string' ? text.encode(x) : x; parts.push(b); size += b.length; };
  const object = (n: number, ...body: (string | Uint8Array)[]) => { at[n] = size; put(`${n} 0 obj\n`); body.forEach(put); put('\nendobj\n'); };
  // Titles outside ASCII are written as UTF-16BE in hex.
  const hex = `FEFF${Array.from(title, (c) => Array.from({ length: c.length }, (_, i) => c.charCodeAt(i).toString(16).padStart(4, '0')).join('')).join('')}`;
  const page = (i: number) => 4 + i * 3;
  put('%PDF-1.4\n%\u00e2\u00e3\n');
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  object(2, `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${page(i)} 0 R`).join(' ')}] >>`);
  object(3, `<< /Title <${hex}> /Creator (xemboi.app) >>`);
  pages.forEach((p, i) => {
    const [w, t] = [595, Math.round(595 * p.height / p.width)];
    const draw = `q ${w} 0 0 ${t} 0 0 cm /P Do Q`;
    object(page(i), `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${t}] /Resources << /XObject << /P ${page(i) + 2} 0 R >> >> /Contents ${page(i) + 1} 0 R >>`);
    object(page(i) + 1, `<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`);
    object(page(i) + 2, `<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`, p.jpeg, '\nendstream');
  });
  const start = size;
  put(`xref\n0 ${at.length}\n0000000000 65535 f \n${at.slice(1).map((x) => `${String(x).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${at.length} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${start}\n%%EOF\n`);
  const out = new Uint8Array(size);
  let i = 0;
  for (const p of parts) { out.set(p, i); i += p.length; }
  return out;
}

/** Where to end a page: as low as the limit allows without cutting through anything that must stay whole. */
export function pageBreak(from: number, limit: number, keep: readonly (readonly [number, number])[]): number {
  let y = limit;
  for (;;) {
    let next = y;
    for (const [a, b] of keep) if (a < y && b > y && a < next) next = a;
    if (next === y) return y;
    if (next <= from + (limit - from) * .35) return limit; // one block taller than a page has to be cut
    y = next;
  }
}
