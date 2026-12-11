import { expect, test } from 'vitest';
import { tripState } from './ride';

test('no stop chosen yet', () => {
  expect(tripState(0, -1).state).toBe('choose');
});

test('counts the stops left, the destination included', () => {
  expect(tripState(2, 6)).toEqual({ state: 'riding', left: 5 });
});

test('alerts when the destination is the next stop', () => {
  expect(tripState(6, 6)).toEqual({ state: 'next', left: 1 });
});

test('arrived once the destination is passed', () => {
  expect(tripState(7, 6).state).toBe('arrived');
  // Past the last stop of the route.
  expect(tripState(10, 9).state).toBe('arrived');
});
