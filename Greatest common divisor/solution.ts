export function mygcd(x: number, y: number): number {
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x;
}