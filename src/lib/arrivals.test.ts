import { expect, test } from 'vitest';
import { filterByLines, filterLineOptions } from './arrivals';

const bus = (line: string) => ({ line, destination: 'Port', minutes: 5, position: null });
const arrivals = [bus('11'), bus('2'), bus('91'), bus('2')];

test('with no line picked, the list and map show every arrival', () => {
  expect(filterByLines(arrivals, new Set())).toEqual(arrivals);
});

test('picking lines shows only their arrivals, several lines at once', () => {
  expect(filterByLines(arrivals, new Set(['2'])).map((a) => a.line)).toEqual(['2', '2']);
  expect(filterByLines(arrivals, new Set(['2', '91'])).map((a) => a.line)).toEqual(['2', '91', '2']);
});

test('a picked line with no bus right now shows nothing, not everything', () => {
  expect(filterByLines(arrivals, new Set(['5']))).toEqual([]);
});

test('toggles list each line once, in number order, and keep a picked line whose bus has gone', () => {
  expect(filterLineOptions(arrivals, new Set())).toEqual(['2', '11', '91']);
  expect(filterLineOptions(arrivals, new Set(['5']))).toEqual(['2', '5', '11', '91']);
});
