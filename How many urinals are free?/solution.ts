export function getFreeUrinals(urinals: string): number {
  if (urinals.includes("11")) return -1;

  const s = ("0" + urinals + "0").split("");
  let count = 0;

  for (let i = 1; i < s.length - 1; i++) {
    if (s[i - 1] === "0" && s[i] === "0" && s[i + 1] === "0") {
      s[i] = "1";
      count++;
    }
  }
  return count;
}