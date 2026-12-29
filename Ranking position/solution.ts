export type inputMan = {
  name: string,
  points: number,
};

export type outputMan = {
  name: string,
  points: number,
  position: number,
};

export function ranking(people: inputMan[]): outputMan[] {
  const sorted = [...people].sort(
    (a, b) => b.points - a.points || a.name.localeCompare(b.name)
  );

  return sorted.map((p) => ({
    ...p,
    position: sorted.findIndex((q) => q.points === p.points) + 1,
  }));
}