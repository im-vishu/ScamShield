import type { Copy, ExplanationLanguage } from '../i18n';
import { previewExample } from '../scanner/preview';
import type { ExampleId } from '../scanner/types';
import { ScanStatus } from './ScanStatus';
import { LanguageControls } from './LanguageControls';

export function AssessmentResult({
  id,
  text,
  language,
  onLanguage,
}: {
  id: ExampleId;
  text: Copy;
  language: ExplanationLanguage;
  onLanguage: (language: ExplanationLanguage) => void;
}) {
  const fixture = previewExample(id, language);
  const lang = language === 'hinglish' ? 'hi-Latn' : language;
  return (
    <>
      <aside className="example-notice" aria-label={text.example}>
        <strong>{text.example}</strong>
        <p id="example-disclaimer">{text.exampleNotice}</p>
      </aside>
      <ScanStatus id={id} text={text} />
      <LanguageControls
        kind="explanation"
        label={text.explanation}
        value={language}
        onChange={onLanguage}
      />
      <div className="result-grid">
        <div className="result-card">
          <h2>{text.sampleMessage}</h2>
          <blockquote lang={lang}>{fixture.message}</blockquote>
          <h2>{text.interpretation}</h2>
          <p lang={lang}>{fixture.explanation}</p>
          <h2>
            {id === 'unavailable' ? text.missingContext : text.observations}
          </h2>
          <p lang={lang}>{fixture.evidence}</p>
        </div>
        <div className="result-card">
          <h2>{text.nextSteps}</h2>
          <p lang={lang}>{fixture.action}</p>
          <h2>{text.reporting}</h2>
          <p>{text.financialHelp}</p>
          <a href="https://cybercrime.gov.in/">{text.reportPortal}</a>
        </div>
      </div>
    </>
  );
}
