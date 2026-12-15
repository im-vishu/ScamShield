import type { Copy } from '../i18n';
export function PrivacyPage({ text }: { text: Copy }) {
  return (
    <article className="page-width public-page article-body">
      <h1 id="page-heading" tabIndex={-1} className="hero-title">
        {text.privacyTitle}
      </h1>
      <p className="hero-copy">{text.privacyIntro}</p>
      <section>
        <h2>{text.draftHeading}</h2>
        <p>{text.draftPolicy}</p>
      </section>
      <section>
        <h2>{text.examplesHeading}</h2>
        <p>{text.languagePolicy}</p>
      </section>
      <section>
        <h2>{text.productionHeading}</h2>
        <p>{text.policyLimits}</p>
      </section>
    </article>
  );
}
