export function getFreeUrinals(urinals: string): number {
  const stalls = urinals.split("");
  let freeUrinals = 0;

  for (let index = 0; index < stalls.length - 1; index++) {
    if (stalls[index] === "1" && stalls[index + 1] === "1") {
      return -1;
    }
  }

  for (let index = 0; index < stalls.length; index++) {
    const leftIsFree = index === 0 || stalls[index - 1] === "0";
    const rightIsFree = index === stalls.length - 1 || stalls[index + 1] === "0";

    if (stalls[index] === "0" && leftIsFree && rightIsFree) {
      stalls[index] = "1";
      freeUrinals++;
    }
  }

  return freeUrinals;
}