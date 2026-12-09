export function fusc(n: number): number {
  if (n < 2) return n;
  const h = Math.floor(n / 2);
  return n % 2 === 0 ? fusc(h) : fusc(h) + fusc(h + 1);
}