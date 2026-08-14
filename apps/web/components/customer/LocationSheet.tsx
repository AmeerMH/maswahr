'use client';
/* ============================================================
   مشوار · Customer — location onboarding sheet.
   Country (Jordan / Palestine) then a city grid. Doubles as the
   first-run onboarding and the "change location" picker from the top bar.
   ============================================================ */
import { useEffect, useState } from 'react';
import { Sheet, Icon } from '@/components/ui';
import { CITIES } from '@maswahr/core';
import type { Country } from '@maswahr/core';
import { useI18n } from './LangProvider';

const COUNTRIES: Country[] = ['jordan', 'palestine'];

export function LocationSheet({ open, onClose, country, city, onPick }: {
  open: boolean; onClose: () => void; country: Country; city: string;
  onPick: (c: Country, city: string) => void;
}) {
  const { t, L } = useI18n();
  const [c, setC] = useState<Country>(country);
  useEffect(() => { if (open) setC(country); }, [open, country]);
  const cities = CITIES[c] || [];

  return (
    <Sheet open={open} onClose={onClose} title={t('selectLocation')}>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-3)', marginBottom: 9 }}>{t('country')}</div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
        {COUNTRIES.map((v) => (
          <button key={v} onClick={() => setC(v)} style={{ flex: 1, padding: 13, borderRadius: 12, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 700, border: c === v ? '1px solid var(--primary)' : '1px solid var(--border-strong)', background: c === v ? 'var(--primary-tint)' : 'var(--surface)', color: c === v ? 'var(--primary)' : 'var(--text)' }}>{t(v)}</button>
        ))}
      </div>
      <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-3)', marginBottom: 9 }}>{t('city')}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
        {cities.map((ci) => (
          <button key={ci.id} onClick={() => onPick(c, ci.id)} style={{ padding: 13, borderRadius: 12, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, textAlign: 'start', border: city === ci.id ? '1px solid var(--primary)' : '1px solid var(--border)', background: city === ci.id ? 'var(--primary-tint)' : 'var(--surface)', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="map-pin" size={15} color="var(--text-3)" />{L(ci)}
          </button>
        ))}
      </div>
    </Sheet>
  );
}
