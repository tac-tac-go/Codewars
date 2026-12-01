export function wordPattern(word: string): string {
  const seen = new Map<string, number>();
  return [...word.toLowerCase()]
    .map((ch) => {
      if (!seen.has(ch)) seen.set(ch, seen.size);
      return seen.get(ch)!;
    })
    .join(".");
}