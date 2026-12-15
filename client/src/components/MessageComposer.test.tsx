import { render, screen, fireEvent } from '@testing-library/react';
import { useState } from 'react';
import { expect, it, vi } from 'vitest';
import { MESSAGE_GRAPHEME_LIMIT } from '@scamshield/shared';
import { MessageComposer } from './MessageComposer';
import { copy } from '../i18n';
function setup() {
  const next = vi.fn();
  function Harness() {
    const [draft, onDraft] = useState('');
    return (
      <MessageComposer
        text={copy.en}
        draft={draft}
        onDraft={onDraft}
        explanation="en"
        onExplanation={() => {}}
        onContinue={next}
      />
    );
  }
  render(<Harness />);
  return {
    field: screen.getByRole('textbox'),
    next,
    submit: () =>
      fireEvent.click(screen.getByRole('button', { name: copy.en.next })),
  };
}
it.each(['', '   \t\n'])('rejects empty or whitespace input %j', (value) => {
  const { field, next, submit } = setup();
  fireEvent.change(field, { target: { value } });
  submit();
  expect(field).toHaveFocus();
  expect(field).toHaveAttribute('aria-invalid', 'true');
  expect(screen.getByRole('status')).toHaveTextContent(copy.en.empty);
  expect(next).not.toHaveBeenCalled();
});
it('counts Unicode graphemes, preserves excess text and accepts the exact limit', () => {
  const { field, next, submit } = setup();
  const limit = 'e\u0301'.repeat(MESSAGE_GRAPHEME_LIMIT - 1) + '👨‍👩‍👧‍👦';
  fireEvent.change(field, { target: { value: limit + 'अ' } });
  expect(field).toHaveValue(limit + 'अ');
  expect(screen.getByText('2,501 / 2,500')).toBeInTheDocument();
  submit();
  expect(next).not.toHaveBeenCalled();
  fireEvent.change(field, { target: { value: limit } });
  expect(screen.getByText('2,500 / 2,500')).toBeInTheDocument();
  submit();
  expect(next).toHaveBeenCalledOnce();
});
it('clears the draft, counter and feedback and focuses the input', () => {
  const { field } = setup();
  fireEvent.change(field, { target: { value: 'Synthetic' } });
  fireEvent.click(screen.getByRole('button', { name: copy.en.clear }));
  expect(field).toHaveValue('');
  expect(field).toHaveFocus();
  expect(screen.getByText('0 / 2,500')).toBeInTheDocument();
});
