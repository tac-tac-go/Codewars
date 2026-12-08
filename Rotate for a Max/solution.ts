export function maxRot(n: number): number {
  let s = String(n)
  let max = n
  for (let i = 0; i < s.length - 1; i++) {
    s = s.slice(0, i) + s.slice(i + 1) + s[i]
    max = Math.max(max, Number(s))
  }
  return max
}