type State = {modifier: number}

const state:State = {modifier: 2}

export function solution(arr: number[], options: State): number[] {
  return arr.map((n) => n + 2 * options.modifier);
}