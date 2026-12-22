export function sort(initialArray: any[], sortingArray: number[]): any[] {
  const result: any[] = new Array(initialArray.length);
  initialArray.forEach((value, i) => {
    result[sortingArray[i]] = value;
  });
  return result;
}