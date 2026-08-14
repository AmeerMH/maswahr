'use client';
/* ============================================================
   مشوار · Customer — agency row (Agencies tab).
   Avatar + verified badge + city + rating + available-cars count.
   Navigates to the in-app agency page.
   ============================================================ */
import { useRouter } from 'next/navigation';
import { Icon, Stars, CoAvatar } from '@/components/ui';
import { CARS, CITY_BY_ID } from '@maswahr/core';
import type { Agency } from '@maswahr/core';
import { useI18n } from './LangProvider';

export function AgencyCard({ agency }: { agency: Agency }) {
  const { t, L, dir } = useI18n();
  const router = useRouter();
  const city = CITY_BY_ID[agency.city];
  const carCount = CARS.filter((c) => c.agencyId === agency.id && c.available).length;

  return (
    <button onClick={() => router.push(`/app/agency/${agency.id}`)} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: 14, width: '100%', textAlign: 'start', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, cursor: 'pointer' }}>
      <CoAvatar name={agency.name} tint={agency.tint} size={52} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ fontSize: 15, fontWeight: 700 }}>{L(agency.name)}</span>{agency.verified && <Icon name="badge-check" size={15} color="var(--primary)" />}</div>
        <div style={{ fontSize: 12, color: 'var(--text-3)', margin: '3px 0 7px', display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="map-pin" size={12} color="var(--text-3)" />{L(city)}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><Stars value={agency.rating} size={12} count={agency.reviews} /><span style={{ fontSize: 12, color: 'var(--text-2)' }}>{carCount} {t('cars')}</span></div>
      </div>
      <Icon name="chevron-left" size={20} color="var(--text-3)" style={{ transform: dir === 'ltr' ? 'rotate(180deg)' : 'none' }} />
    </button>
  );
}
