import type { Copy } from '../i18n';

export function NotFoundPage({ text }: { text: Copy }) {
  return (
    <div className="page-width missing-page">
      <p className="error-code">404</p>
      <h1 id="page-heading" tabIndex={-1} className="hero-title">
        {text.missing}
      </h1>
      <p className="hero-copy">{text.missingCopy}</p>
      <a className="action-link" href="/">
        {text.returnHome}
      </a>
    </div>
  );
}
