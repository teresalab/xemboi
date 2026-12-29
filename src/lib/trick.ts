/** The old 21-card trick. Three deals into three piles, the chosen pile always goes back in the middle, and the card ends up eleventh. */
import { type Rng, cryptoRng, shuffle } from './random';

export const TRICK_SIZE = 21;
/** Deal one card at a time, left to right. */
export const deal = <C>(pack: readonly C[]): C[][] => [0, 1, 2].map((p) => pack.filter((_, i) => i % 3 === p));
/** Pick the piles up again with the chosen one in the middle. */
export function gather<C>(piles: readonly (readonly C[])[], chosen: number): C[] {
  const [a, b] = [0, 1, 2].filter((p) => p !== chosen) as [number, number];
  return [...piles[a]!, ...piles[chosen]!, ...piles[b]!];
}
/** Cards that were in every chosen pile: one after three honest answers, none when an answer was wrong. */
export const possible = <C>(chosen: readonly (readonly C[])[]): C[] => (chosen[0] ?? []).filter((c) => chosen.every((p) => p.includes(c)));

/** A trouble that has not come up yet. When all of them have, the round starts again without repeating the last one. */
export function fresh(from: readonly number[], seen: readonly number[], rng: Rng = cryptoRng): number {
  const left = from.filter((i) => !seen.includes(i));
  return shuffle(left.length ? left : from.filter((i) => i !== seen.at(-1)), rng)[0]!;
}
