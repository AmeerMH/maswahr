'use client';
/* ============================================================
   مشوار · Customer — booking confirmation.
   Big success check, the booking number, a car/date summary card, and the
   amount paid-now (deposit) vs total. Actions: message agency, view trips,
   back to explore.
   ============================================================ */
import { useRouter } from 'next/navigation';
import { Icon, Button, CarImage } from '@/components/ui';
import { AGENCY_BY_ID } from '@maswahr/core';
import type { Booking } from '@/lib/types';
import { useI18n } from './LangProvider';
import { PriceTag } from './parts';
import { fmtDay } from './dates';

export function ConfirmScreen({ booking, pay }: { booking: Booking; pay: 'card' | 'cash' }) {
  const { t, L, lang } = useI18n();
  const router = useRouter();
  const car = booking.car;
  const agency = booking.agency ?? AGENCY_BY_ID[car.agencyId];
  const cur = booking.currency;
  const start = new Date(booking.pickupAt), end = new Date(booking.returnAt);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ flex: 1, overflow: 'auto', padding: '40px 20px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ width: 78, height: 78, borderRadius: 999, background: 'var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={40} color="#fff" sw={2.6} /></div>
        <h2 style={{ fontSize: 23, fontWeight: 800, marginTop: 20 }}>{t('done')}</h2>
        <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.6, marginTop: 8, maxWidth: 300 }}>{t('doneMsg')}</p>
        <div style={{ marginTop: 14, padding: '8px 16px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 999, fontSize: 14, fontWeight: 700, fontFamily: 'ui-monospace,monospace', letterSpacing: '0.04em' }}>{booking.id}</div>

        <div style={{ width: '100%', marginTop: 24, padding: 16, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, textAlign: 'start' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ width: 88, flexShrink: 0 }}><CarImage car={car} height={58} radius={10} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{L(car.name)} {car.year}</div>
              <div style={{ fontSize: 12, color: 'var(--text-2)', fontWeight: 600, marginTop: 6 }}>{fmtDay(start, lang)} → {fmtDay(end, lang)}</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 3 }}>{L(agency.name)}</div>
            </div>
          </div>
          <div style={{ height: 1, background: 'var(--border)', margin: '12px 0' }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, color: 'var(--text-3)' }}>{pay === 'card' ? t('dueNow') : t('total')}</span>
            <PriceTag price={pay === 'card' ? booking.deposit : booking.total} cur={cur} size={20} />
          </div>
        </div>
      </div>

      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 9, background: 'var(--surface)', flexShrink: 0 }}>
        <Button variant="whatsapp" icon="whatsapp" full onClick={() => router.push(`/app/trips/${booking.id}/chat`)}>{t('chat')}</Button>
        <div style={{ display: 'flex', gap: 9 }}>
          <Button variant="secondary" style={{ flex: 1 }} onClick={() => router.push('/app/trips')}>{t('viewTrips')}</Button>
          <Button variant="ghost" style={{ flex: 1 }} onClick={() => router.push('/app')}>{t('backHome')}</Button>
        </div>
      </div>
    </div>
  );
}
