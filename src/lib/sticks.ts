import { STICKS, type Stick, type StickMood } from '../data/sticks';
import { type Rng, cryptoRng } from './random';

/** Every stick is equally likely, bad ones included. */
export const drawStick = (mood: StickMood, rng: Rng = cryptoRng): Stick => STICKS[mood][rng(STICKS[mood].length)]!;

/**
 * Two moon blocks (xin keo), each landing flat side up or down. One of each is
 * "yes" (1/2); two flat sides up is a laugh, two down is "no" (1/4 each).
 */
export type Keo = 'yes' | 'laugh' | 'no';
export interface Toss { flat: [boolean, boolean]; answer: Keo }
export function tossKeo(rng: Rng = cryptoRng): Toss {
  const flat: [boolean, boolean] = [rng(2) === 1, rng(2) === 1];
  return { flat, answer: flat[0] !== flat[1] ? 'yes' : flat[0] ? 'laugh' : 'no' };
}
