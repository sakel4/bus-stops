// The rider's progress on the "I'm on the bus" page (browser).

export type TripState = 'choose' | 'riding' | 'next' | 'arrived';

/**
 * Where the rider is in their trip. `next` is the index of the first stop not passed yet,
 * `target` the index of their stop (-1 when not chosen). `left` counts the destination too.
 */
export function tripState(next: number, target: number): { state: TripState; left: number } {
  const left = target - next + 1;
  if (target === -1) return { state: 'choose', left };
  if (left <= 0) return { state: 'arrived', left };
  return { state: left === 1 ? 'next' : 'riding', left };
}
