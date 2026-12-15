import type { Copy } from '../i18n';
export function AboutPage({ text }: { text: Copy }) {
  return (
    <article className="page-width public-page article-body">
      <h1 id="page-heading" tabIndex={-1} className="hero-title">
        {text.about}
      </h1>
      <p className="hero-copy">{text.aboutIntro}</p>
      <section>
        <h2>{text.todayHeading}</h2>
        <p>{text.todayCopy}</p>
        <a href="/awareness">{text.awareness}</a>
      </section>
      <section>
        <h2>{text.scopeHeading}</h2>
        <p>{text.scopeCopy}</p>
      </section>
    </article>
  );
}
