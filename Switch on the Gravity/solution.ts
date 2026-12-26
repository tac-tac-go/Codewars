export function switchGravity(arr: ('-'|'#')[][]): ('-'|'#')[][] {
  const rows = arr.length;
  const cols = arr[0]?.length ?? 0;
  const result = arr.map(row => row.map((): '-' | '#' => '-'));

  for (let c = 0; c < cols; c++) {
    const count = arr.filter(row => row[c] === '#').length;
    for (let r = rows - count; r < rows; r++) {
      result[r][c] = '#';
    }
  }
  return result;
}