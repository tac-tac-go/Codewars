export function sumin(n: number): number {
  let total = 0
  for (let k = 1; k <= n; k++) {
    total += k * (2 * (n - k) + 1)
  }
  return total
}

export function sumax(n: number): number {
  let total = 0
  for (let k = 1; k <= n; k++) {
    total += k * (2 * k - 1)
  }
  return total
}

export function sumsum(n: number): number {
  const s = (n * (n + 1)) / 2 
  return 2 * n * s            
}