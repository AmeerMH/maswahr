'use client';
/* ============================================================
   مشوار · Customer — Trips (my bookings).
   Upcoming / Active / Past tabs over the customer's bookings; each card
   shows the car, agency, dates, booking number and total. Taps open the
   booking detail.
   ============================================================ */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Segmented, CarImage } from '@/components/ui';
import { AGENCY_BY_ID } from '@maswahr/core';
import type { Booking } from '@/lib/types';
import { useI18n } from './LangProvider';
import { PriceTag, EmptyState } from './parts';
import { fmtDay } from './dates';
import { TSTAT, tripBucket } from './trip-status';

export function TripsScreen({ bookings }: { bookings: Booking[] }) {
  const { t, L, lang } = useI18n();
  const router = useRouter();
  const [tab, setTab] = useState<'upcoming' | 'active' | 'past'>('upcoming');
  const filt = bookings.filter((b) => tripBucket(b.status) === tab);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '16px 16px 12px', flexShrink: 0 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 14px' }}>{t('trips')}</h1>
        <Segmented options={[{ v: 'upcoming', l: t('upcoming') }, { v: 'active', l: t('active') }, { v: 'past', l: t('past') }]} value={tab} onChange={(v) => setTab(v as typeof tab)} />
      </div>
      <div style={{ flex: 1, overflow: 'auto', padding: '4px 16px 16px' }}>
        {filt.length ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filt.map((b) => {
              const s = TSTAT[b.status];
              const agency = b.agency ?? AGENCY_BY_ID[b.car.agencyId];
              return (
                <div key={b.id} onClick={() => router.push(`/app/trips/${b.id}`)} style={{ padding: 14, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, cursor: 'pointer' }}>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <div style={{ width: 92, flexShrink: 0 }}><CarImage car={b.car} height={62} radius={10} /></div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}><span style={{ fontSize: 14, fontWeight: 700 }}>{L(b.car.name)}</span><span style={{ padding: '3px 9px', borderRadius: 999, fontSize: 10.5, fontWeight: 700, color: s.c, background: s.bg }}>{t(s.k)}</span></div>
                      <div style={{ fontSize: 12, color: 'var(--text-3)', margin: '5px 0' }}>{L(agency.name)}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-2)', fontWeight: 600 }}>{fmtDay(new Date(b.pickupAt), lang)} → {fmtDay(new Date(b.returnAt), lang)}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                    <span style={{ fontFamily: 'ui-monospace,monospace', fontSize: 12, color: 'var(--text-3)' }}>{b.id}</span>
                    <PriceTag price={b.total} cur={b.currency} size={16} />
                  </div>
                </div>
              );
            })}
          </div>
        ) : <EmptyState icon="calendar-check" text={t('noTrips')} action={t('startExplore')} onAction={() => router.push('/app')} />}
      </div>
    </div>
  );
}
