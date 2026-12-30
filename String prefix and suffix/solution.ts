export function solve(s: string): number {
  for (let len = Math.floor(s.length / 2); len > 0; len--) {
    if (s.slice(0, len) === s.slice(-len)) return len;
  }
  return 0;
}