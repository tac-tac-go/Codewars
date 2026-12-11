export function mod256WithoutMod(n: number): number {
  return n - Math.trunc(n / 256) * 256;
}