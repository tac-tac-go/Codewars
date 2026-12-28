export function toIndustrial(time: number|string): number {
  let minutes: number;
  if (typeof time === "string") {
    const [h, m] = time.split(":").map(Number);
    minutes = h * 60 + m;
  } else {
    minutes = time;
  }
  return Math.round(minutes * 100 / 60) / 100;
}

export function toNormal(time: number): string {
  const total = Math.round(time * 60);
  const h = Math.floor(total / 60);
  const m = String(total % 60).padStart(2, "0");
  return `${h}:${m}`;
}