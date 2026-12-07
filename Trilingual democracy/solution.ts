export function trilingualDemocracy(group: string): string {
  const chars = group.split("");
  const kinds = new Set(chars).size;
  if (kinds === 1) return group[0];
  if (kinds === 2) {
    return chars.find(c => group.indexOf(c) === group.lastIndexOf(c))!;
  }
  return "DFIK".split("").find(c => !group.includes(c))!;
}