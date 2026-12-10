'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Globe2, Menu, Moon, Sun, X } from 'lucide-react';
import { Button, ButtonLink } from './ui';
import { useLocale, type Locale } from './locale';

const destinations = ['/tech/platform/', '/tech/for-lenders/', '/tech/security/', '/tech/about/'] as const;
export const INVESTOR_PATH = '/investor/';
export const PORTAL_URL = 'https://app.belvest.uz/portal/';

const samePath = (a: string | null, b: string) => (a ?? '').replace(/\/$/, '') === b.replace(/\/$/, '');

export function Brand() {
  return (
    <Link href="/" className="wordmark" aria-label="Belvest Tech">
      <svg className="brand-symbol" viewBox="0 0 30 32" aria-hidden="true">
        <path d="M5 8h13l7 7-7 7H5M12 2l-7 6 7 7M18 17l7 7-7 6" />
      </svg>
      <span>
        belvest tech<span className="text-warm">.</span>
      </span>
    </Link>
  );
}

function LanguageSelect() {
  const { lang, setLang, t } = useLocale();
  return (
    <div className="language-control">
      <Globe2 size={13} aria-hidden="true" />
      <select
        className="language-select"
        aria-label={t.language}
        value={lang}
        onChange={(e) => setLang(e.target.value as Locale)}
      >
        <option value="en">EN</option>
        <option value="uz">UZ</option>
        <option value="ru">RU</option>
      </select>
      <ChevronDown size={10} aria-hidden="true" />
    </div>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const { t, lang } = useLocale();
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navLinks = destinations.map((path, i) => (
    <Link key={path} href={path} className={`nav-link${samePath(pathname, path) ? ' active' : ''}`}>
      {t.nav[i]}
    </Link>
  ));
  // The investor page is a separate site (its own layout), so a plain <a> does a full page load.
  const investorLink = (
    <a href={INVESTOR_PATH} className="nav-link">
      {t.investors}
    </a>
  );

  return (
    <>
      <header className="site-header">
        <div className="site-container header-inner">
          <Brand />
          <nav className="header-nav" aria-label={t.menu}>
            {navLinks}
            {investorLink}
          </nav>
          <div className="header-actions">
            <LanguageSelect />
            <a href={PORTAL_URL} className="nav-link header-signin">
              {t.signIn}
            </a>
            <Button variant="ghost" aria-label={t.theme} title={t.theme} onClick={() => setDark((d) => !d)}>
              {dark ? <Sun /> : <Moon />}
            </Button>
            <ButtonLink href="/tech/contact/" variant="cta" className="header-demo">
              {t.demo}
              <ArrowUpRight />
            </ButtonLink>
            <Button
              className="mobile-trigger"
              variant="ghost"
              aria-label={menuOpen ? t.close : t.menu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label={t.menu}>
            {navLinks}
            {investorLink}
            <a href={PORTAL_URL} className="nav-link">
              {t.signIn}
            </a>
            <ButtonLink href="/tech/contact/" variant="cta">
              {t.demo}
              <ArrowUpRight />
            </ButtonLink>
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="site-container">
          <div className="footer-top">
            <div>
              <Brand />
              <p>{t.footerLine}</p>
            </div>
            <nav className="footer-links">
              {navLinks}
              {investorLink}
              <LanguageSelect />
            </nav>
          </div>
          <div className="footer-company">
            <span>{t.company}</span>
            <span>{t.location}</span>
          </div>
          <div className="footer-bottom">
            <p>{t.copyright}</p>
            <p>{t.legal}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
