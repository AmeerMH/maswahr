'use client';
/* ============================================================
   مشوار · Customer — language context (AR default, EN toggle).
   Holds the active language, exposes makeI18n() helpers, and keeps
   <html dir/lang> in sync so the whole surface flips RTL/LTR.
   ============================================================ */
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { makeI18n } from '@maswahr/core';
import type { Lang, Localized, StrKey } from '@maswahr/core';

// what every customer component reads from useI18n()
type I18nCtx = {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  t: (key: StrKey) => string;
  L: (obj: Localized | undefined) => string;
  setLang: (l: Lang) => void;
  // tiny inline helper for the few strings not in the core table
  T: (ar: string, en: string) => string;
};

const Ctx = createContext<I18nCtx | null>(null);

/** useI18n() — the bilingual helpers, bound to the current language. */
export function useI18n(): I18nCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useI18n must be used inside <LangProvider>');
  return ctx;
}

export function LangProvider({ children, initial = 'ar' }: { children: ReactNode; initial?: Lang }) {
  const [lang, setLangState] = useState<Lang>(initial);

  // flip the document direction/language whenever lang changes (RTL ↔ LTR)
  useEffect(() => {
    const r = document.documentElement;
    r.dir = lang === 'ar' ? 'rtl' : 'ltr';
    r.lang = lang;
  }, [lang]);

  const i18n = makeI18n(lang);
  const setLang = (l: Lang) => setLangState(l);
  const T = (ar: string, en: string) => (lang === 'ar' ? ar : en);

  return (
    <Ctx.Provider value={{ lang, dir: i18n.dir, t: i18n.t, L: i18n.L, setLang, T }}>
      {children}
    </Ctx.Provider>
  );
}
