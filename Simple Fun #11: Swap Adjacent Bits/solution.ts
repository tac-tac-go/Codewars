const HI_BITS = 0b10101010101010101010101010101010;
const LO_BITS = HI_BITS >>> 1;

export function swapAdjacentBits(n: number): number {
  return ((n & HI_BITS) >> 1) ^ ((n & LO_BITS) << 1);
}