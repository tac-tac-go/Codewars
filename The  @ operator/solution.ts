export function evaluate(equation: string): BigInt | null {
  const [first, ...rest] = equation.split("@").map(s => BigInt(s));
  let acc = first;
  for (const b of rest) {
    if (b === 0n) return null;
    let q = acc / b; 
    if (acc % b !== 0n && (acc < 0n) !== (b < 0n)) q -= 1n; 
    acc = (acc + b) + (acc - b) + (acc * b) + q;
  }
  return acc;
}