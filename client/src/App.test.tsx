import { render, screen } from '@testing-library/react';
import {
  countMessageGraphemes,
  MESSAGE_GRAPHEME_LIMIT,
} from '@scamshield/shared';
import { beforeEach, expect, it } from 'vitest';
import { App } from './App';

beforeEach(() => {
  expect(document.body).toBeEmptyDOMElement();
});

it('renders the landing heading inside one main landmark', () => {
  render(<App />);
  const heading = screen.getByRole('heading', {
    level: 1,
    name: 'Think Before You Click.',
  });
  expect(screen.getByRole('main')).toContainElement(heading);
  expect(screen.getByText(/2,500 characters/)).toBeInTheDocument();
});

it('offers an accessible skip link to a focusable main landmark', () => {
  render(<App />);
  const skip = screen.getByRole('link', { name: 'Skip to main content' });
  const main = screen.getByRole('main');
  expect(skip).toHaveAttribute('href', '#' + main.id);
  skip.focus();
  expect(skip).toHaveFocus();
  main.focus();
  expect(main).toHaveFocus();
});

it('uses the public shared package for the message limit', () => {
  expect(MESSAGE_GRAPHEME_LIMIT).toBe(2500);
});

it.each([
  ['हिंदी', 2],
  ['e\u0301', 1],
  ['👨‍👩‍👧‍👦', 1],
] as const)('uses shared grapheme rules for %s', (message, length) => {
  expect(countMessageGraphemes(message)).toBe(length);
});
