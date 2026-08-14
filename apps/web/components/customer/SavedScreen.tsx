'use client';
/* ============================================================
   مشوار · Customer — Saved (favorite cars).
   Filters the full catalog by the localStorage favorites; tapping a heart
   removes it. Empty state nudges back to Explore.
   ============================================================ */
import { useRouter } from 'next/navigation';
import type { Car } from '@maswahr/core';
import { useI18n } from './LangProvider';
import { useFavorites } from './useFavorites';
import { CarCard } from './CarCard';
import { EmptyState } from './parts';

export function SavedScreen({ cars }: { cars: Car[] }) {
  const { t } = useI18n();
  const router = useRouter();
  const favs = useFavorites();
  const saved = cars.filter((c) => favs.has(c.id));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: 16, flexShrink: 0 }}><h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>{t('saved')}</h1></div>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 16px' }}>
        {saved.length
          ? <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>{saved.map((c) => <CarCard key={c.id} car={c} fav onFav={() => favs.toggle(c.id)} />)}</div>
          : <EmptyState icon="heart" text={t('noSaved')} action={t('startExplore')} onAction={() => router.push('/app')} />}
      </div>
    </div>
  );
}
