/** How much fine detail a frame holds: the mean squared step between neighbouring grey pixels. Only comparable within one shot. */
export function sharpness(rgba: ArrayLike<number>, width: number): number {
  const grey = (i: number) => rgba[i]! * 0.3 + rgba[i + 1]! * 0.6 + rgba[i + 2]! * 0.1;
  const row = width * 4;
  let sum = 0;
  let n = 0;
  for (let i = 0; i + row + 4 < rgba.length; i += 4) {
    if ((i / 4 + 1) % width === 0) continue;
    const g = grey(i);
    sum += (g - grey(i + 4)) ** 2 + (g - grey(i + row)) ** 2;
    n++;
  }
  return n ? sum / n : 0;
}
