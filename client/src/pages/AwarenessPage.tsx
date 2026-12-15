import { useRef, useState } from 'react';
import { articlePath, searchArticles } from '../content/awareness';
import { copy, type InterfaceLanguage } from '../i18n';
export function AwarenessPage({ language }: { language: InterfaceLanguage }) {
  const t = copy[language];
  const [query, setQuery] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const matches = searchArticles(query);
  return (
    <div className="page-width public-page">
      <header>
        <h1 id="page-heading" tabIndex={-1} className="hero-title">
          {t.awareness}
        </h1>
        <p className="hero-copy">{t.libraryIntro}</p>
      </header>
      <div className="library-search" role="search">
        <label htmlFor="article-search">{t.searchArticles}</label>
        <div>
          <input
            id="article-search"
            type="search"
            autoComplete="off"
            spellCheck={false}
            value={query}
            ref={search}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            onClick={() => {
              setQuery('');
              search.current?.focus();
            }}
          >
            {t.resetSearch}
          </button>
        </div>
      </div>
      <p role="status">
        {matches.length
          ? t.articlesFound + ' ' + matches.length
          : t.emptyArticles}
      </p>
      {matches.map((article) => (
        <article className="article-card" key={article.slug}>
          <h2>
            <a href={articlePath(article)}>{article.content[language].title}</a>
          </h2>
          <p>{article.content[language].summary}</p>
        </article>
      ))}
    </div>
  );
}
