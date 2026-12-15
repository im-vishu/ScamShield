import type { Copy } from '../i18n';
import type { ExampleId } from '../scanner/types';
const symbols: Record<ExampleId, string> = {
  high: '!',
  suspicious: '?',
  low: 'i',
  unavailable: '…',
};
export function ScanStatus({ id, text }: { id: ExampleId; text: Copy }) {
  return (
    <h1
      className="hero-title result-title"
      id="page-heading"
      aria-describedby="example-disclaimer"
      tabIndex={-1}
    >
      <span aria-hidden="true" className={'status-symbol status-' + id}>
        {symbols[id]}
      </span>
      {text[id]}
    </h1>
  );
}
