'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { en, type Copy } from './locales/en';
import { uz } from './locales/uz';
import { ru } from './locales/ru';

// The Belvest Tech pages keep their own EN/UZ/RU choice, separate from the borrower site's
// LanguageContext. `?lang=uz|ru` on the URL picks the language on first load; the choice then
// stays while moving between Belvest Tech pages.
export type Locale = 'en' | 'uz' | 'ru';
export const locales: Record<Locale, Copy> = { en, uz, ru };

const LocaleContext = createContext<{ t: Copy; lang: Locale; setLang: (lang: Locale) => void }>({
  t: en,
  lang: 'en',
  setLang: () => {},
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>('en');
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'uz' || q === 'ru') setLangState(q);
  }, []);
  const setLang = (value: Locale) => {
    setLangState(value);
    const url = new URL(window.location.href);
    if (value === 'en') url.searchParams.delete('lang');
    else url.searchParams.set('lang', value);
    window.history.replaceState(null, '', url);
  };
  return <LocaleContext.Provider value={{ t: locales[lang], lang, setLang }}>{children}</LocaleContext.Provider>;
}

export const useLocale = () => useContext(LocaleContext);
