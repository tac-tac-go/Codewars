export function* allRationals(): IterableIterator<[number, number]> {
  const q: [number, number][] = [[1, 1]];
  let head = 0;
  while (true) {
    const [a, b] = q[head++];
    yield [a, b];
    q.push([a, a + b], [a + b, b]); 
  }
}