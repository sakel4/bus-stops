import { describe, expect, it } from 'vitest';
import { getNearbyStops, getStops } from './stops';

describe('getNearbyStops', () => {
  it('returns the closest other stops, nearest first', () => {
    const stop = getStops('el')[0];
    const nearby = getNearbyStops(stop, 'el');
    expect(nearby).toHaveLength(5);
    expect(nearby.some((n) => n.stop.code === stop.code)).toBe(false);
    const meters = nearby.map((n) => n.meters);
    expect(meters).toEqual([...meters].sort((a, b) => a - b));
  });
});
