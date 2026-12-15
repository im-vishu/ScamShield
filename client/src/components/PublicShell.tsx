import { useEffect, useRef, useState } from 'react';
import type { MouseEventHandler, ReactNode } from 'react';

import { LanguageControls } from './LanguageControls';
import type { Copy, InterfaceLanguage } from '../i18n';
import type { matchRoute } from '../navigation';
interface Props {
  children: ReactNode;
  route: ReturnType<typeof matchRoute>;
  text: Copy;
  language: InterfaceLanguage;
  onLanguage: (language: InterfaceLanguage) => void;
  locationKey: object;
  onNavigate: MouseEventHandler<HTMLDivElement>;
}

export function PublicShell({
  children,
  route,
  text,
  language,
  onLanguage,
  locationKey,
  onNavigate,
}: Props) {
  const [openedAt, setOpenedAt] = useState<object | null>(null);
  const open = openedAt === locationKey;
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenedAt(null);
        trigger.current?.focus();
      }
    }
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [open]);
  return (
    <div className="public-shell" onClick={onNavigate}>
      <a className="skip-link" href="#main-content">
        {text.skip}
      </a>
      <header className="border-b border-line bg-white">
        <div className="page-width masthead">
          <a className="brand" href="/" aria-label={text.brand}>
            <svg
              aria-hidden="true"
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
            >
              <path
                d="M16 2.5L5 7V14.8C5 21.8 9.7 28.2 16 30C22.3 28.2 27 21.8 27 14.8V7L16 2.5Z"
                fill="#0F172A"
                stroke="#0D9488"
                strokeWidth="2"
              />
              <path
                d="M11.5 16.2L14.5 19.2L21 12.7"
                stroke="#14B8A6"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>{' '}
            ScamShield
          </a>
          <button
            type="button"
            ref={trigger}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="public-navigation"
            onClick={() => setOpenedAt(open ? null : locationKey)}
          >
            {text.menu}
          </button>
          <nav
            id="public-navigation"
            aria-label={text.primary}
            className={open ? 'public-nav is-open' : 'public-nav'}
          >
            <a href="/" aria-current={route === 'home' ? 'page' : undefined}>
              {text.home}
            </a>
            <a
              href="/scan"
              aria-current={route === 'scan' ? 'page' : undefined}
            >
              {text.scan}
            </a>
            <a
              href="/awareness"
              aria-current={route === 'awareness' ? 'page' : undefined}
            >
              {text.awareness}
            </a>
            <a href="/#how-it-works">{text.how}</a>
          </nav>
          <LanguageControls
            kind="interface"
            label={text.language}
            value={language}
            onChange={onLanguage}
          />
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <footer className="border-t border-line bg-white">
        <div className="page-width footer-inner">
          <span className="font-heading font-bold">ScamShield</span>
          <div className="footer-links">
            <a href="/">{text.home}</a>
            <a
              href="/privacy"
              aria-current={route === 'privacy' ? 'page' : undefined}
            >
              {text.privacyTitle}
            </a>
            <a
              href="/about"
              aria-current={route === 'about' ? 'page' : undefined}
            >
              {text.about}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
