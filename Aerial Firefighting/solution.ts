export function waterbombs(fire: string, w: number): number {
  return fire
    .split("Y")
    .map(v => Math.ceil(v.length / w))
    .reduce((sum, n) => sum + n, 0);
}