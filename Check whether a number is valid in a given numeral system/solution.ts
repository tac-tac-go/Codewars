export function validateBase(num: string, base: number): boolean {
  return [...num].every((c) => parseInt(c, 36) < base);
}