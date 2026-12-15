import { useRef, useState } from 'react';
import {
  countMessageGraphemes,
  MESSAGE_GRAPHEME_LIMIT,
} from '@scamshield/shared';
import type { Copy, ExplanationLanguage } from '../i18n';
import { LanguageControls } from './LanguageControls';

export interface ComposerProps {
  text: Copy;
  draft: string;
  onDraft: (draft: string) => void;
  explanation: ExplanationLanguage;
  onExplanation: (language: ExplanationLanguage) => void;
  onContinue?: () => void;
}
export function MessageComposer({
  text,
  draft,
  onDraft,
  explanation,
  onExplanation,
  onContinue,
}: ComposerProps) {
  const [checked, setChecked] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const length = countMessageGraphemes(draft);
  const over = length > MESSAGE_GRAPHEME_LIMIT;
  const empty = !draft.trim();
  const error = over ? text.long : checked && empty ? text.empty : '';
  return (
    <form
      className="composer rounded-2xl"
      autoComplete="off"
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
        if (empty || over) {
          input.current?.focus();
          return;
        }
        onContinue?.();
      }}
    >
      {onContinue && <h2>{text.quick}</h2>}
      <label htmlFor="message-text">{text.message}</label>
      <p id="draft-privacy">{text.privacy}</p>
      <textarea
        id="message-text"
        ref={input}
        rows={5}
        value={draft}
        autoComplete="off"
        spellCheck={false}
        placeholder={text.placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby="draft-privacy draft-limit draft-count draft-feedback"
        onChange={(event) => {
          setChecked(false);
          onDraft(event.target.value);
        }}
      />
      <div className="counter-row">
        <span id="draft-limit">
          {text.limit}: {MESSAGE_GRAPHEME_LIMIT.toLocaleString('en-IN')}{' '}
          {text.characters}
        </span>
        <span id="draft-count">
          {length.toLocaleString('en-IN')} /{' '}
          {MESSAGE_GRAPHEME_LIMIT.toLocaleString('en-IN')}
        </span>
      </div>
      <LanguageControls
        kind="explanation"
        label={text.explanation}
        value={explanation}
        onChange={onExplanation}
      />
      <p className="local-notice">{text.local}</p>
      <div
        id="draft-feedback"
        role="status"
        className={error ? 'draft-error' : undefined}
      >
        {error || (checked && !onContinue ? text.valid : '')}
      </div>
      <div className="composer-actions">
        <button type="submit" className="action-link">
          {onContinue ? text.next : text.check}
        </button>
        <button
          type="button"
          className="clear-action"
          onClick={() => {
            onDraft('');
            setChecked(false);
            input.current?.focus();
          }}
        >
          {text.clear}
        </button>
      </div>
    </form>
  );
}
