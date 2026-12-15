import {
  render,
  screen,
  fireEvent,
  within,
  waitFor,
} from '@testing-library/react';
import { expect, it, vi, afterEach } from 'vitest';
import { App } from '../App';
import { copy } from '../i18n';
import { exampleIds } from '../scanner/types';
import { previewExample } from '../scanner/preview';

afterEach(() => vi.restoreAllMocks());
it.each(exampleIds)('opens only the explicitly selected %s example', (id) => {
  window.history.replaceState(null, '', '/scan');
  const request = vi.spyOn(window, 'fetch');
  const write = vi.spyOn(Storage.prototype, 'setItem');
  render(<App />);
  const sentinel = 'Private synthetic draft for isolation';
  fireEvent.change(screen.getByRole('textbox'), {
    target: { value: sentinel },
  });
  fireEvent.click(screen.getByRole('button', { name: copy.en.check }));
  expect(location.pathname).toBe('/scan');
  fireEvent.click(screen.getByRole('button', { name: copy.en[id] }));
  expect(location.pathname + location.search + location.hash).toBe(
    '/scan/result',
  );
  expect(history.state).toBeNull();
  expect(
    screen.getByRole('heading', { name: copy.en[id], level: 1 }),
  ).toHaveFocus();
  expect(screen.getByText(copy.en.exampleNotice)).toBeVisible();
  expect(screen.getByText(previewExample(id, 'en').explanation)).toBeVisible();
  expect(document.body).not.toHaveTextContent(sentinel);
  expect(write).not.toHaveBeenCalled();
  expect(request).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('link', { name: copy.en.backScanner }));
  expect(screen.getByRole('textbox')).toHaveValue('');
});
it('keeps explanation and interface languages independent on the result', () => {
  history.replaceState(null, '', '/scan');
  render(<App />);
  fireEvent.change(screen.getByLabelText(copy.en.explanation), {
    target: { value: 'hinglish' },
  });
  fireEvent.click(screen.getByRole('button', { name: copy.en.low }));
  fireEvent.change(screen.getByLabelText(copy.en.language), {
    target: { value: 'hi' },
  });
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    copy.hi.low,
  );
  expect(screen.getByText(copy.hi.exampleNotice)).toBeVisible();
  expect(
    screen.getByText(previewExample('low', 'hinglish').explanation),
  ).toHaveTextContent(/guarantee nahi/);
  fireEvent.change(screen.getByLabelText(copy.hi.explanation), {
    target: { value: 'hi' },
  });
  expect(
    screen.getByText(previewExample('low', 'hi').explanation),
  ).toHaveAttribute('lang', 'hi');
});
it('offers scanner recovery on direct arrival without a selection', () => {
  history.replaceState(null, '', '/scan/result');
  render(<App />);
  expect(
    screen.getByRole('heading', { name: copy.en.emptyResult }),
  ).toBeVisible();
  fireEvent.click(
    within(screen.getByRole('main')).getByRole('link', {
      name: copy.en.backScanner,
    }),
  );
  expect(screen.getByRole('textbox')).toBeVisible();
});
it('clears the selection when leaving and returning through browser history', async () => {
  history.replaceState(null, '', '/scan');
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: copy.en.unavailable }));
  expect(
    screen.getByRole('heading', { name: copy.en.missingContext }),
  ).toBeVisible();
  expect(screen.queryByText(copy.en.low)).toBeNull();
  history.back();
  await waitFor(() => expect(screen.getByRole('textbox')).toBeVisible());
  history.forward();
  await waitFor(() =>
    expect(
      screen.getByRole('heading', { name: copy.en.emptyResult }),
    ).toHaveFocus(),
  );
});
