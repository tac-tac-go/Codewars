export function swapAdjacentBits(n: number): number {
  return Number.parseInt(n.toString(2).padStart(32, '0').replace(/(\d)(\d)/g, '$2$1'), 2);
}