export function isSatorSquare(tablet: string[][]): boolean {
  const n = tablet.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const c = tablet[i][j];
      if (c !== tablet[j][i]) return false;               
      if (c !== tablet[n - 1 - i][n - 1 - j]) return false;
    }
  }
  return true;
}