import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import {
  countMessageGraphemes,
  MESSAGE_GRAPHEME_LIMIT,
} from '@scamshield/shared';
import { beforeEach, expect, it } from 'vitest';
import { App } from './App';
import { copy } from './i18n';

beforeEach(() => {
  window.history.replaceState(null, '', '/');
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

it('recovers from an unknown route and focuses the home heading', () => {
  window.history.replaceState(null, '', '/missing');
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: 'Page not found' }),
  ).toBeInTheDocument();
  expect(document.title).toBe('Page not found — ScamShield');
  fireEvent.click(screen.getByRole('link', { name: 'Return Home' }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
  expect(document.title).toBe('ScamShield — Think Before You Click');
});

it('switches the missing page to Hindi and keeps Hindi when recovering Home', () => {
  window.history.replaceState(null, '', '/missing');
  render(<App />);
  const main = within(screen.getByRole('main'));
  expect(main.getByText(copy.en.missingCopy)).toBeInTheDocument();

  const language = screen.getByLabelText(copy.en.language);
  language.focus();
  fireEvent.change(language, { target: { value: 'hi' } });
  expect(language).toHaveFocus();
  expect(document.documentElement.lang).toBe('hi');
  expect(document.title).toBe('पेज नहीं मिला — ScamShield');
  expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(
    copy.hi.missing,
  );
  expect(main.getByText(copy.hi.missingCopy)).toBeInTheDocument();
  expect(main.queryByText(copy.en.missingCopy)).not.toBeInTheDocument();

  const recovery = main.getByRole('link', { name: 'होम पर लौटें' });
  expect(recovery).toHaveAttribute('href', '/');
  fireEvent.click(recovery);
  expect(window.location.pathname).toBe('/');
  expect(document.documentElement.lang).toBe('hi');
  expect(document.title).toBe(copy.hi.homeTitle);
  expect(main.getByRole('heading', { name: copy.hi.headline })).toHaveFocus();
});
it('focuses the how-it-works heading on direct arrival', () => {
  window.history.replaceState(null, '', '/#how-it-works');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'How It Works' })).toHaveFocus();
});
it('restores routes and focus with browser Back and Forward', async () => {
  window.history.replaceState(null, '', '/missing');
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Return Home' }));
  fireEvent.click(screen.getAllByRole('link', { name: 'How It Works' })[0]!);
  expect(screen.getByRole('heading', { name: 'How It Works' })).toHaveFocus();
  window.history.back();
  await waitFor(() =>
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus(),
  );
  window.history.back();
  await waitFor(() =>
    expect(
      screen.getByRole('heading', { name: 'Page not found' }),
    ).toHaveFocus(),
  );
  window.history.forward();
  await waitFor(() =>
    expect(
      screen.getByRole('heading', { name: 'Think Before You Click.' }),
    ).toHaveFocus(),
  );
});
it('opens the navigation disclosure and returns focus on Escape', () => {
  render(<App />);
  const menu = screen.getByRole('button', { name: 'Menu' });
  expect(menu).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(menu);
  expect(menu).toHaveAttribute('aria-expanded', 'true');
  const nav = screen.getByRole('navigation');
  expect(menu).toHaveAttribute('aria-controls', nav.id);
  within(nav).getByRole('link', { name: 'Home' }).focus();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(menu).toHaveAttribute('aria-expanded', 'false');
  expect(menu).toHaveFocus();
});

it('switches the interface and keeps the draft and explanation language independent', () => {
  render(<App />);
  expect(document.documentElement.lang).toBe('en');
  fireEvent.change(screen.getByRole('textbox'), {
    target: { value: 'Synthetic draft' },
  });
  fireEvent.change(screen.getByLabelText('Explanation language'), {
    target: { value: 'hinglish' },
  });
  fireEvent.change(screen.getByLabelText('Interface language'), {
    target: { value: 'hi' },
  });
  expect(document.documentElement.lang).toBe('hi');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    'क्लिक करने से पहले सोचें।',
  );
  expect(screen.getByRole('textbox')).toHaveValue('Synthetic draft');
  expect(screen.getByLabelText('स्पष्टीकरण की भाषा')).toHaveValue('hinglish');
});
it('hands off a draft privately, checks it locally and clears it on leaving the scanner', () => {
  render(<App />);
  const sample = 'Synthetic draft only';
  fireEvent.change(screen.getByRole('textbox'), { target: { value: sample } });
  fireEvent.click(screen.getByRole('button', { name: 'Continue to scanner' }));
  expect(
    window.location.pathname + window.location.search + window.location.hash,
  ).toBe('/scan');
  expect(window.history.state).toBeNull();
  expect(screen.getByRole('textbox')).toHaveValue(sample);
  fireEvent.click(screen.getByRole('button', { name: 'Check draft' }));
  expect(screen.getByRole('status')).toHaveTextContent(
    'No scam assessment has been made',
  );
  expect(
    screen.getByText(/Real scam analysis is not available/),
  ).toBeInTheDocument();
  expect(localStorage.length).toBe(0);
  expect(sessionStorage.length).toBe(0);
  fireEvent.click(screen.getByRole('link', { name: 'ScamShield home' }));
  expect(screen.getByRole('textbox')).toHaveValue('');
});
it('clears drafts on browser pagehide and ordinary scanner navigation', () => {
  render(<App />);
  const field = screen.getByRole('textbox');
  fireEvent.change(field, { target: { value: 'Synthetic' } });
  fireEvent(window, new Event('pagehide'));
  expect(field).toHaveValue('');
  fireEvent.change(field, { target: { value: 'Synthetic' } });
  fireEvent.click(screen.getByRole('link', { name: 'Scanner' }));
  expect(screen.getByRole('textbox')).toHaveValue('');
});

it('preserves the scanner draft and count across skip, Back and Forward', async () => {
  history.replaceState(null, '', '/scan');
  render(<App />);
  const field = screen.getByRole('textbox');
  const main = screen.getByRole('main');
  const sample = 'A👩‍👩‍👧‍👦';
  fireEvent.change(field, { target: { value: sample } });
  fireEvent.click(screen.getByRole('link', { name: copy.en.skip }));
  await waitFor(() => expect(main).toHaveFocus());
  expect(field).toHaveValue(sample);
  expect(screen.getByText('2 / 2,500')).toBeVisible();

  history.back();
  await waitFor(() =>
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus(),
  );
  expect(field).toHaveValue(sample);
  history.forward();
  await waitFor(() => expect(main).toHaveFocus());
  expect(field).toHaveValue(sample);
  expect(screen.getByText('2 / 2,500')).toBeVisible();

  fireEvent.click(screen.getByRole('link', { name: copy.en.privacyTitle }));
  history.back();
  await waitFor(() => expect(screen.getByRole('textbox')).toHaveValue(''));
});

it('keeps the Home draft through How It Works and scanner handoff', () => {
  render(<App />);
  const sample = 'Synthetic handoff';
  fireEvent.change(screen.getByRole('textbox'), { target: { value: sample } });
  fireEvent.click(screen.getAllByRole('link', { name: copy.en.how })[0]!);
  expect(screen.getByRole('heading', { name: copy.en.how })).toHaveFocus();
  fireEvent.click(screen.getByRole('button', { name: copy.en.next }));
  expect(location.pathname).toBe('/scan');
  expect(screen.getByRole('textbox')).toHaveValue(sample);
});

it('keeps a selected example on skip and clears it on workflow exit', async () => {
  history.replaceState(null, '', '/scan');
  render(<App />);
  fireEvent.change(screen.getByRole('textbox'), {
    target: { value: 'Sample' },
  });
  fireEvent.click(screen.getByRole('button', { name: copy.en.high }));
  fireEvent.click(screen.getByRole('link', { name: copy.en.skip }));
  await waitFor(() => expect(screen.getByRole('main')).toHaveFocus());
  expect(screen.getByRole('heading', { name: copy.en.high })).toBeVisible();
  fireEvent.click(screen.getByRole('link', { name: copy.en.backScanner }));
  expect(screen.getByRole('textbox')).toHaveValue('');
  history.back();
  await waitFor(() =>
    expect(
      screen.getByRole('heading', { name: copy.en.emptyResult }),
    ).toBeVisible(),
  );
});
