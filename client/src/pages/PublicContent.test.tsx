import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { App } from '../App';
import { articlePath, upiArticle } from '../content/awareness';
import { copy } from '../i18n';
function visit(path: string) {
  history.replaceState(null, '', path);
  render(<App />);
}
function hindi() {
  fireEvent.change(screen.getByLabelText(copy.en.language), {
    target: { value: 'hi' },
  });
}
afterEach(() => {
  vi.restoreAllMocks();
});
it('searches both languages locally, handles blank input and resets an inert query', () => {
  const request = vi.spyOn(window, 'fetch');
  const storage = vi.spyOn(Storage.prototype, 'setItem');
  visit('/awareness');
  const input = screen.getByRole('searchbox', { name: copy.en.searchArticles });
  for (const q of ['   ', 'QR', 'रिफंड', 'payment request']) {
    fireEvent.change(input, { target: { value: q } });
    expect(screen.getByRole('article')).toBeVisible();
  }
  fireEvent.change(input, {
    target: { value: '<img src=x onerror=alert(1)>' },
  });
  expect(screen.getByRole('status')).toHaveTextContent(copy.en.emptyArticles);
  expect(screen.queryByRole('article')).toBeNull();
  expect(document.querySelector('main img')).toBeNull();
  expect(location.search).toBe('');
  expect(history.state).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: copy.en.resetSearch }));
  expect(input).toHaveFocus();
  expect(input).toHaveValue('');
  expect(screen.getByRole('article')).toBeVisible();
  expect(request).not.toHaveBeenCalled();
  expect(storage).not.toHaveBeenCalled();
});
it('navigates to the published article in Hindi and handles browser history', async () => {
  visit('/awareness');
  hindi();
  fireEvent.click(
    screen.getByRole('link', { name: upiArticle.content.hi.title }),
  );
  expect(location.pathname).toBe(articlePath(upiArticle));
  expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
  expect(document.title).toBe(upiArticle.content.hi.title + ' — ScamShield');
  history.back();
  await waitFor(() =>
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      copy.hi.awareness,
    ),
  );
  history.forward();
  await waitFor(() =>
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      upiArticle.content.hi.title,
    ),
  );
});
it('opens the article directly and provides a deliberate reporting link', () => {
  visit(articlePath(upiArticle));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    upiArticle.content.en.title,
  );
  expect(screen.getByText(/1930/)).toBeVisible();
  expect(
    screen.getByRole('link', { name: copy.en.reportPortal }),
  ).toHaveAttribute('href', 'https://cybercrime.gov.in/');
});
it('recovers from an unpublished article in the selected language', () => {
  visit('/awareness/unpublished');
  hindi();
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    copy.hi.missing,
  );
  fireEvent.click(screen.getByRole('link', { name: copy.hi.returnHome }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
});
it.each([
  ['/privacy', 'privacyTitle'],
  ['/about', 'about'],
] as const)('opens and localizes %s from the public shell', (path, key) => {
  visit('/');
  fireEvent.click(
    within(screen.getByRole('contentinfo')).getByRole('link', {
      name: copy.en[key],
    }),
  );
  expect(location.pathname).toBe(path);
  expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
  expect(document.title).toBe(copy.en[key] + ' — ScamShield');
  hindi();
  expect(document.documentElement.lang).toBe('hi');
  expect(document.title).toBe(copy.hi[key] + ' — ScamShield');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    copy.hi[key],
  );
});
it('discards scanner drafts and selected examples on public-page navigation', async () => {
  visit('/scan');
  fireEvent.change(screen.getByRole('textbox'), {
    target: { value: 'Synthetic private draft' },
  });
  fireEvent.click(screen.getByRole('link', { name: copy.en.awareness }));
  expect(screen.getByRole('searchbox')).toHaveValue('');
  expect(document.body).not.toHaveTextContent('Synthetic private draft');
  expect(location.href).not.toContain('draft');
  history.back();
  await waitFor(() => expect(screen.getByRole('textbox')).toHaveValue(''));
  fireEvent.click(screen.getByRole('button', { name: copy.en.high }));
  fireEvent.click(screen.getByRole('link', { name: copy.en.privacyTitle }));
  history.back();
  await waitFor(() =>
    expect(
      screen.getByRole('heading', { name: copy.en.emptyResult }),
    ).toHaveFocus(),
  );
});
