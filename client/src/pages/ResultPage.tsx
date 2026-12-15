import type { Copy, ExplanationLanguage } from '../i18n';
import type { ExampleId } from '../scanner/types';
import { AssessmentResult } from '../components/AssessmentResult';
export function ResultPage({
  id,
  ...props
}: {
  id: ExampleId | null;
  text: Copy;
  language: ExplanationLanguage;
  onLanguage: (language: ExplanationLanguage) => void;
}) {
  const { text } = props;
  return (
    <div className="page-width result-page">
      {id ? (
        <AssessmentResult id={id} {...props} />
      ) : (
        <>
          <h1 id="page-heading" tabIndex={-1} className="hero-title">
            {text.emptyResult}
          </h1>
          <p>{text.selectInstruction}</p>
        </>
      )}
      <a className="action-link" href="/scan">
        {text.backScanner}
      </a>
    </div>
  );
}
