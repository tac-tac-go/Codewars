export function change(string: string): string {
  const lower = string.toLowerCase();
  return "abcdefghijklmnopqrstuvwxyz"
    .split("")
    .map((c) => (lower.includes(c) ? "1" : "0"))
    .join("");
}