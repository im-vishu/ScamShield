import { upiArticle } from '../content/awareness';
import { copy, type InterfaceLanguage } from '../i18n';
export function ArticlePage({ language }: { language: InterfaceLanguage }) {
  const t = copy[language];
  const article = upiArticle.content[language];
  return (
    <article className="page-width public-page article-body">
      <a href="/awareness">{t.backLibrary}</a>
      <h1 id="page-heading" tabIndex={-1} className="hero-title">
        {article.title}
      </h1>
      <p className="hero-copy">{article.summary}</p>
      {article.sections.map(([title, body]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
      <a href="https://cybercrime.gov.in/" referrerPolicy="no-referrer">
        {t.reportPortal}
      </a>
      <section>
        <h2>{t.officialGuidance}</h2>
        <ul>
          <li>
            <a
              href="https://www.npci.org.in/fraud-awareness"
              referrerPolicy="no-referrer"
            >
              {t.npciGuide}
            </a>
          </li>
          <li>
            <a
              href="https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=53185"
              referrerPolicy="no-referrer"
            >
              {t.rbiGuide}
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
