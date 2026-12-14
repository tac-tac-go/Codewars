export function tapCodeTranslation(text: string): string {
  const grid = "abcdefghijlmnopqrstuvwxyz"; 
  return [...text]
    .map((ch) => {
      const i = grid.indexOf(ch === "k" ? "c" : ch); 
      const row = Math.floor(i / 5) + 1;
      const col = (i % 5) + 1;
      return ".".repeat(row) + " " + ".".repeat(col);
    })
    .join(" ");
}