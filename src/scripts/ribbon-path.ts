/**
 * The ribbon outline as a CSS polygon. The left end is 100% of the height and the
 * right end is `left`%, both centred. The point count never changes, so the browser
 * can ease from one polygon to the next.
 */
const N = 48;
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

export function ribbonPath(left: number): string {
  const half = (x: number) => (100 + (left - 100) * ease(Math.min(1, Math.max(0, (x - 0.22) / 0.5)))) / 2;
  const at = (i: number, sign: 1 | -1) => {
    const x = i / N;
    return `${(x * 100).toFixed(2)}% ${(50 + sign * half(x)).toFixed(2)}%`;
  };
  const top = Array.from({ length: N + 1 }, (_, i) => at(i, -1));
  const bottom = Array.from({ length: N + 1 }, (_, i) => at(N - i, 1));
  return `polygon(${[...top, ...bottom].join(',')})`;
}
