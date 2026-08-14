'use client';
/* ============================================================
   LangToggle — مبدّل اللغة (عربي / EN).
   Sits over the cover; flips the page language (and RTL/LTR) held
   by the parent shell. A small frosted pill to match the cover.
   ============================================================ */
import type { Lang } from '@maswahr/core';

type Props = { lang: Lang; onChange: (l: Lang) => void };

export default function LangToggle({ lang, onChange }: Props) {
  return (
    <button
      onClick={() => onChange(lang === 'ar' ? 'en' : 'ar')}
      className="cta"
      aria-label="Toggle language"
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer',
        background: 'rgba(255,255,255,0.18)', color: '#fff', fontFamily: 'inherit',
        border: '1px solid rgba(255,255,255,0.35)', backdropFilter: 'blur(8px)',
        fontWeight: 700, fontSize: 13, padding: '7px 13px', borderRadius: 999,
      }}
    >
      {/* show the language you'll switch TO */}
      {lang === 'ar' ? 'EN' : 'عربي'}
    </button>
  );
}
