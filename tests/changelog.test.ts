import { expect, it } from 'vitest';
import { CHANGELOG } from '../src/data/changelog';
import { UPDATED } from '../src/data/updated';

it('the changelog runs newest first and the footer shows its newest day', () => {
  const days = CHANGELOG.map((x) => x.day);
  expect(days[0]).toBe(UPDATED);
  expect(days).toEqual([...new Set(days)].sort().reverse());
});
