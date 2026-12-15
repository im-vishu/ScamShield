import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { MouseEvent } from 'react';
import { PublicShell } from './components/PublicShell';
import { internalDestination, matchRoute } from './navigation';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ScannerPage } from './pages/ScannerPage';
import { copy, type InterfaceLanguage, type ExplanationLanguage } from './i18n';

import { ResultPage } from './pages/ResultPage';
import type { ExampleId } from './scanner/types';
import { AwarenessPage } from './pages/AwarenessPage';
import { ArticlePage } from './pages/ArticlePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { AboutPage } from './pages/AboutPage';
import { upiArticle } from './content/awareness';
function documentPath(location: Location | URL) {
  return location.pathname + location.search;
}
function readLocation(focus: boolean): {
  route: ReturnType<typeof matchRoute>;
  hash: string;
  focus: boolean;
} {
  return {
    route: matchRoute(window.location.pathname),
    hash: window.location.hash,
    focus,
  };
}
export function App() {
  const [page, setPage] = useState(() => readLocation(false));
  const currentPath = useRef(documentPath(window.location));
  const [language, setLanguage] = useState<InterfaceLanguage>('en');
  const [explanation, onExplanation] = useState<ExplanationLanguage>('en');
  const [draft, onDraft] = useState('');
  const [example, setExample] = useState<ExampleId | null>(null);
  const text = copy[language];
  useEffect(() => {
    const sync = () => {
      const nextPath = documentPath(window.location);
      if (currentPath.current !== nextPath) {
        currentPath.current = nextPath;
        onDraft('');
        setExample(null);
      }
      setPage(readLocation(true));
    };
    const clearOnLeave = () =>
      flushSync(() => {
        onDraft('');
        setExample(null);
      });
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    window.addEventListener('pagehide', clearOnLeave);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('pagehide', clearOnLeave);
    };
  }, []);
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    const titles = {
      home: text.homeTitle,
      scan: text.scannerHeading,
      result: text.example,
      awareness: text.awareness,
      article: upiArticle.content[language].title,
      privacy: text.privacyTitle,
      about: text.about,
      'not-found': text.missing,
    };
    document.title =
      page.route === 'home'
        ? titles.home
        : titles[page.route] + ' — ScamShield';
  }, [language, page.route, text]);
  useLayoutEffect(() => {
    const target =
      page.hash === '#how-it-works' && page.route === 'home'
        ? 'how-it-works'
        : page.hash === '#main-content'
          ? 'main-content'
          : 'page-heading';
    if (page.focus || page.hash) {
      const el = document.getElementById(target);
      el?.focus({ preventScroll: true });
      el?.scrollIntoView?.({ block: 'start' });
    }
  }, [page]);
  function go(path: string) {
    window.history.pushState(null, '', path);
    currentPath.current = documentPath(window.location);
    setPage(readLocation(true));
  }
  function navigate(event: MouseEvent<HTMLElement>) {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (!link) return;
    const url = internalDestination(event, link);
    if (!url) return;
    event.preventDefault();
    if (url.href !== window.location.href) {
      if (documentPath(url) !== currentPath.current) {
        onDraft('');
        setExample(null);
      }
      go(url.pathname + url.hash);
    } else setPage(readLocation(true));
  }
  const composer = { text, draft, onDraft, explanation, onExplanation };
  return (
    <PublicShell
      route={page.route}
      text={text}
      language={language}
      onLanguage={setLanguage}
      locationKey={page}
      onNavigate={navigate}
    >
      {page.route === 'home' ? (
        <HomePage {...composer} onContinue={() => go('/scan')} />
      ) : page.route === 'scan' ? (
        <ScannerPage
          {...composer}
          onExample={(id) => {
            onDraft('');
            setExample(id);
            go('/scan/result');
          }}
        />
      ) : page.route === 'result' ? (
        <ResultPage
          id={example}
          text={text}
          language={explanation}
          onLanguage={onExplanation}
        />
      ) : page.route === 'awareness' ? (
        <AwarenessPage language={language} />
      ) : page.route === 'article' ? (
        <ArticlePage language={language} />
      ) : page.route === 'privacy' ? (
        <PrivacyPage text={text} />
      ) : page.route === 'about' ? (
        <AboutPage text={text} />
      ) : (
        <NotFoundPage text={text} />
      )}
    </PublicShell>
  );
}
