import { expect, it } from 'vitest';
import { internalDestination, matchRoute } from './navigation';

it('recognises the public pathnames', () => {
  expect(matchRoute('/')).toBe('home');
  expect(matchRoute('/scan')).toBe('scan');
  expect(matchRoute('/scan/result')).toBe('result');
  expect(matchRoute('/missing')).toBe('not-found');
});

it('intercepts a plain internal how-it-works click', () => {
  const a = document.createElement('a');
  a.href = '/#how-it-works';
  expect(internalDestination(new MouseEvent('click'), a)?.hash).toBe(
    '#how-it-works',
  );
});

it.each([
  { ctrlKey: true },
  { metaKey: true },
  { altKey: true },
  { shiftKey: true },
  { button: 1 },
])('preserves native click %o', (options) => {
  const a = document.createElement('a');
  a.href = '/';
  expect(internalDestination(new MouseEvent('click', options), a)).toBeNull();
});

it.each([
  ['https://example.invalid/', ''],
  ['/', '_blank'],
  ['/#main-content', ''],
])('leaves %s %s to the browser', (href, target) => {
  const a = document.createElement('a');
  a.href = href!;
  a.target = target!;
  expect(internalDestination(new MouseEvent('click'), a)).toBeNull();
});
