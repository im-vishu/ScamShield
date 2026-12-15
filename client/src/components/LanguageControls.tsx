import type { ExplanationLanguage, InterfaceLanguage } from '../i18n';

type Props = { label: string } & (
  | {
      kind: 'interface';
      value: InterfaceLanguage;
      onChange: (language: InterfaceLanguage) => void;
    }
  | {
      kind: 'explanation';
      value: ExplanationLanguage;
      onChange: (language: ExplanationLanguage) => void;
    }
);
export function LanguageControls(props: Props) {
  return (
    <label className="language-control">
      {props.label}
      <select
        value={props.value}
        onChange={(event) => {
          const value = event.currentTarget.value;
          if (value === 'en' || value === 'hi') props.onChange(value);
          else if (value === 'hinglish' && props.kind === 'explanation')
            props.onChange(value);
        }}
      >
        <option value="en" lang="en">
          English
        </option>
        <option value="hi" lang="hi">
          हिन्दी
        </option>
        {props.kind === 'explanation' && (
          <option value="hinglish" lang="hi-Latn">
            Hinglish
          </option>
        )}
      </select>
    </label>
  );
}
