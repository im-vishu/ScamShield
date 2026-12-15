import {
  MessageComposer,
  type ComposerProps,
} from '../components/MessageComposer';
import { exampleIds, type ExampleId } from '../scanner/types';
export function ScannerPage({
  onExample,
  ...props
}: ComposerProps & { onExample: (id: ExampleId) => void }) {
  return (
    <div className="page-width scanner-page">
      <h1 id="page-heading" tabIndex={-1} className="hero-title">
        {props.text.scannerHeading}
      </h1>
      <p className="hero-copy">{props.text.scannerIntro}</p>
      <MessageComposer {...props} />
      <fieldset className="example-picker">
        <legend>{props.text.selectExample}</legend>
        <p>{props.text.chooserHelp}</p>
        <div className="example-options">
          {exampleIds.map((id) => (
            <button key={id} type="button" onClick={() => onExample(id)}>
              {props.text[id]}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
