'use client';
/* ============================================================
   مشوار · Customer — in-app agency page.
   Identity header (avatar, verified, city), about, mini-stats, WhatsApp/
   call actions, a category filter over the fleet grid, and recent reviews.
   ============================================================ */
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Button, CoAvatar } from '@/components/ui';
import { CATEGORIES, CITY_BY_ID } from '@maswahr/core';
import type { Agency, Car, Review } from '@maswahr/core';
import { useI18n } from './LangProvider';
import { useFavorites } from './useFavorites';
import { CarCard } from './CarCard';
import { BackHeader, SectionLabel, ReviewItem, MiniStat } from './parts';

export function AgencyScreen({ agency, fleet, reviews }: { agency: Agency; fleet: Car[]; reviews: Review[] }) {
  const { t, L, lang } = useI18n();
  const router = useRouter();
  const favs = useFavorites();
  const [cat, setCat] = useState<string>('all');

  const cats = useMemo(() => ['all', ...Array.from(new Set(fleet.map((c) => c.category)))], [fleet]);
  const shown = cat === 'all' ? fleet : fleet.filter((c) => c.category === cat);
  const city = CITY_BY_ID[agency.city];

  // wa.me deep link (digits only); phone may carry spaces in the seed
  const waNumber = agency.phone.replace(/\D/g, '');

  return (
    <div>
      <BackHeader title={L(agency.name)} onBack={() => router.back()} right={
        <button style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Icon name="share" size={17} color="var(--text)" /></button>
      } />

      <div style={{ padding: '18px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <CoAvatar name={agency.name} tint={agency.tint} size={64} radius={16} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><h3 style={{ fontSize: 19, fontWeight: 800, margin: 0 }}>{L(agency.name)}</h3>{agency.verified && <Icon name="badge-check" size={17} color="var(--primary)" />}</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="map-pin" size={13} color="var(--text-3)" />{L(city)} · {t(agency.country)}</div>
          </div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, margin: '14px 0' }}>{L(agency.about)}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 9, marginBottom: 14 }}>
          <MiniStat icon="star" v={agency.rating.toFixed(1)} l={`${agency.reviews} ${t('review')}`} />
          <MiniStat icon="car-front" v={fleet.length} l={t('cars')} />
          <MiniStat icon="clock" v={`${agency.response}`} l={`${t('responseTime')} ${t('min')}`} />
        </div>
        <div style={{ display: 'flex', gap: 9 }}>
          <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer" style={{ flex: 1, textDecoration: 'none' }}><Button variant="whatsapp" icon="whatsapp" full>{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</Button></a>
          <a href={`tel:${waNumber}`} style={{ flex: 1, textDecoration: 'none' }}><Button variant="secondary" icon="phone" full>{lang === 'ar' ? 'اتصال' : 'Call'}</Button></a>
        </div>
      </div>

      <div style={{ padding: '14px 16px 4px' }}><SectionLabel>{t('fleet')}</SectionLabel></div>
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '0 16px 4px', scrollbarWidth: 'none' }}>
        {cats.map((c) => <button key={c} onClick={() => setCat(c)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap', padding: '8px 14px', borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, border: cat === c ? '1px solid var(--primary)' : '1px solid var(--border-strong)', background: cat === c ? 'var(--primary)' : 'var(--surface)', color: cat === c ? '#fff' : 'var(--text-2)' }}>{c === 'all' ? t('any') : L(CATEGORIES.find((x) => x.id === c))}</button>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '14px 16px' }}>
        {shown.map((c) => <CarCard key={c.id} car={c} fav={favs.has(c.id)} onFav={() => favs.toggle(c.id)} />)}
      </div>

      {reviews.length > 0 && (
        <div style={{ padding: '4px 16px 24px' }}>
          <SectionLabel>{t('reviews')}</SectionLabel>
          <div>{reviews.map((r, i) => <ReviewItem key={i} r={r} />)}</div>
        </div>
      )}
    </div>
  );
}
