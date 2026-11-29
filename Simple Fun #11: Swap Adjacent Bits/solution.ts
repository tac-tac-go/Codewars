export function swapAdjacentBits(n: number): number {
  const even = (n & 0x55555555) << 1;   
  const odd  = (n & 0xAAAAAAAA) >>> 1;  
  return even | odd;                    
}