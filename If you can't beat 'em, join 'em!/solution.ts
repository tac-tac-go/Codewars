export function cantBeatSoJoin(numbers: number[][]): number[] {
  const sum = (arr: number[]) => arr.reduce((acc, n) => acc + n, 0);
  return [...numbers].sort((a, b) => sum(b) - sum(a)).flat();
}