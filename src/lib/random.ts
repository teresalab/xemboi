/** Unbiased randomness from the browser's cryptographic generator. */
export type Rng = (n: number) => number;
export const cryptoRng: Rng = (n) => {
  const limit = Math.floor(0x100000000 / n) * n;
  const buf = new Uint32Array(1);
  do crypto.getRandomValues(buf); while (buf[0]! >= limit);
  return buf[0]! % n;
};
export function shuffle<A>(items: readonly A[], rng: Rng = cryptoRng): A[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rng(i + 1);
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
