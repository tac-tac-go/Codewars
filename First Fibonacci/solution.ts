export function solution(first: number, second: number): [number, number] {
  let [a, b] = [first, second];
  while (a > 0 && b - a <= a) {
    [a, b] = [b - a, a];
  }
  return [a, b];
}