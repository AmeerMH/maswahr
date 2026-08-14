'use client';
/* ============================================================
   ShareBtn — مشاركة رابط الصفحة.
   Uses the Web Share API when available; otherwise copies the public
   link to the clipboard and shows a short "Copied" confirmation.
   ============================================================ */
import { useState } from 'react';
import type { Agency, Lang } from '@maswahr/core';
import { L } from '@maswahr/core';
import { Icon } from '@/components/ui';
import { as } from './strings';

type Props = { agency: Agency; lang: Lang };

export default function ShareBtn({ agency, lang }: Props) {
  const [done, setDone] = useState(false);

  function share() {
    const url = `https://mishwar.app/a/${agency.handle}`;
    const title = L(agency.name, lang);
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({ title, url }).catch(() => {});
    } else {
      try { navigator.clipboard.writeText(url); } catch { /* clipboard blocked */ }
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    }
  }

  return (
    <button
      onClick={share}
      className="cta"
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
        background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border-strong)',
        fontWeight: 700, fontSize: 15, padding: '13px 18px', borderRadius: 13, fontFamily: 'inherit',
      }}
    >
      <Icon name={done ? 'check' : 'share'} size={18} color={done ? 'var(--green)' : 'var(--text-2)'} />
      {done ? as('copied', lang) : as('share', lang)}
    </button>
  );
}
