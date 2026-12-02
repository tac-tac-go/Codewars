export function startSmoking(bars: number, boxes: number): number {
  let total = bars * 10 * 18 + boxes * 18; 
  let stubs = total;                       

  while (stubs >= 5) {
    const made = Math.floor(stubs / 5);    
    total += made;                         
    stubs = (stubs % 5) + made;            
  }
  return total;
}