'use client';
/* ============================================================
   مشوار · Customer — booking detail.
   Status banner, the car (tap to view), pickup/return + receive method,
   driver info, the transparent price breakdown, and contextual actions:
   message agency, cancel (sheet), or write a review when the trip is done.
   ============================================================ */
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Button, Sheet, CarImage } from '@/components/ui';
import { AGENCY_BY_ID, currencyLabel } from '@maswahr/core';
import type { Booking } from '@/lib/types';
import { useI18n } from './LangProvider';
import { BackHeader, SectionLabel } from './parts';
import { Line } from './booking-parts';
import { fmtDay, fmtTime } from './dates';
import { TSTAT } from './trip-status';
import { cancelBookingAction } from '@/app/app/actions';

export function BookingDetailScreen({ booking, reviewed }: { booking: Booking; reviewed: boolean }) {
  const { t, L, lang, T } = useI18n();
  const router = useRouter();
  const [cancelOpen, setCancelOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const car = booking.car;
  const agency = booking.agency ?? AGENCY_BY_ID[car.agencyId];
  const cur = booking.currency;
  const s = TSTAT[booking.status];
  const start = new Date(booking.pickupAt), end = new Date(booking.returnAt);

  const isUpcoming = booking.status === 'pending' || booking.status === 'confirmed';
  const isActive = booking.status === 'active';
  const isDone = booking.status === 'completed';
  const addr = booking.pickupMode === 'delivery' ? T('موقعك المحدد', 'Your location') : T('مقرّ المعرض', 'At the agency');

  const banner =
    booking.status === 'pending' ? T('بانتظار تأكيد المعرض', 'Waiting for agency confirmation')
      : booking.status === 'confirmed' ? T('حجزك مؤكّد — جاهز للاستلام', 'Confirmed — ready for pickup')
        : isActive ? T('السيارة بحوزتك حاليًا', 'The car is currently with you')
          : isDone ? T('رحلة منتهية', 'Trip completed')
            : T('تم إلغاء الحجز', 'Booking cancelled');

  function doCancel() {
    setCancelOpen(false);
    startTransition(() => void (async () => { await cancelBookingAction(booking.id); router.refresh(); })());
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <BackHeader title={T('تفاصيل الحجز', 'Booking details')} onBack={() => router.back()} right={
        <button onClick={() => router.push(`/app/trips/${booking.id}/chat`)} style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Icon name="message" size={18} color="var(--text)" /></button>
      } />

      <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
        {/* status banner */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, borderRadius: 14, background: s.bg, marginBottom: 16 }}>
          <div style={{ width: 40, height: 40, borderRadius: 11, background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={s.icon} size={20} color={s.c} /></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: s.c }}>{t(s.k)}</div>
            <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 2 }}>{banner}</div>
          </div>
        </div>

        {/* car */}
        <button onClick={() => router.push(`/app/car/${car.id}`)} style={{ display: 'flex', gap: 12, padding: 12, width: '100%', textAlign: 'start', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, cursor: 'pointer' }}>
          <div style={{ width: 100, flexShrink: 0 }}><CarImage car={car} height={66} radius={10} /></div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14.5, fontWeight: 700 }}>{L(car.name)} <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{car.year}</span></div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', margin: '4px 0 7px' }}>{L(agency.name)}</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>{T('عرض السيارة', 'View car')}<Icon name="chevron-left" size={15} color="var(--primary)" style={{ transform: lang === 'en' ? 'rotate(180deg)' : 'none' }} /></div>
          </div>
        </button>

        {/* pickup / return */}
        <div style={{ marginTop: 18 }}><SectionLabel>{t('pickReturn')}</SectionLabel></div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '4px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--green-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="navigation" size={16} color="var(--green)" /></div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{t('pickup')}</div><div style={{ fontSize: 13.5, fontWeight: 600 }}>{fmtDay(start, lang)} · {fmtTime(start.getHours())}</div></div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--red-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="key" size={16} color="var(--red)" /></div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{t('ret')}</div><div style={{ fontSize: 13.5, fontWeight: 600 }}>{fmtDay(end, lang)} · {fmtTime(end.getHours())}</div></div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0' }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="map-pin" size={16} color="var(--text-2)" /></div>
            <div style={{ flex: 1 }}><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{booking.pickupMode === 'delivery' ? t('delivery') : t('fromBranch')}</div><div style={{ fontSize: 13.5, fontWeight: 600 }}>{addr}</div></div>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(agency.city)}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}><span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}><Icon name="navigation" size={14} color="var(--primary)" />{T('الاتجاهات', 'Map')}</span></a>
          </div>
        </div>

        {/* driver */}
        {booking.customerName && <>
          <div style={{ marginTop: 18 }}><SectionLabel>{t('driverInfo')}</SectionLabel></div>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 999, background: 'var(--primary-tint)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{booking.customerName.charAt(0)}</div>
            <div><div style={{ fontSize: 13.5, fontWeight: 600 }}>{booking.customerName}</div><div style={{ fontSize: 12, color: 'var(--text-3)', direction: 'ltr', textAlign: 'start' }}>{booking.customerPhone}</div></div>
          </div>
        </>}

        {/* price */}
        <div style={{ marginTop: 18 }}><SectionLabel>{t('priceDetails')}</SectionLabel></div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 14 }}>
          <Line k={t('rental')} v={`${booking.rental} ${currencyLabel(cur, lang)}`} />
          {booking.extrasTotal > 0 && <Line k={t('extras')} v={`${booking.extrasTotal} ${currencyLabel(cur, lang)}`} />}
          {booking.deliveryFee > 0 && <Line k={t('deliveryFee')} v={`${booking.deliveryFee} ${currencyLabel(cur, lang)}`} />}
          <Line k={t('serviceFee')} v={`${booking.serviceFee} ${currencyLabel(cur, lang)}`} />
          <div style={{ height: 1, background: 'var(--border)', margin: '8px 0' }} />
          <Line k={t('total')} v={`${booking.total} ${currencyLabel(cur, lang)}`} strong />
          <div style={{ height: 1, background: 'var(--border)', margin: '8px 0' }} />
          <Line k={T('العربون', 'Deposit')} v={`${booking.deposit} ${currencyLabel(cur, lang)}`} muted />
          <Line k={t('restOnPickup')} v={`${booking.total - booking.deposit} ${currencyLabel(cur, lang)}`} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 16, fontSize: 12.5, color: 'var(--text-3)' }}><Icon name="file-text" size={14} color="var(--text-3)" />{t('bookingNo')}: <b style={{ fontFamily: 'ui-monospace,monospace', color: 'var(--text-2)' }}>{booking.id}</b></div>
        <div style={{ height: 8 }} />
      </div>

      {/* actions */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', background: 'var(--surface)', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
        {isDone
          ? (reviewed
            ? <Button variant="secondary" size="lg" full icon="check-circle" disabled>{T('تم تقييم هذه الرحلة', 'You reviewed this trip')}</Button>
            : <Button size="lg" full icon="star" onClick={() => router.push(`/app/trips/${booking.id}/review`)}>{t('writeReview')}</Button>)
          : booking.status === 'cancelled'
            ? <Button variant="secondary" size="lg" full icon="refresh" onClick={() => router.push(`/app/car/${car.id}`)}>{T('احجز مرة أخرى', 'Book again')}</Button>
            : <div style={{ display: 'flex', gap: 9 }}>
              <Button variant="whatsapp" icon="whatsapp" style={{ flex: 1 }} onClick={() => router.push(`/app/trips/${booking.id}/chat`)}>{t('chat')}</Button>
              {(isUpcoming || isActive) && <Button variant="secondary" icon="x-circle" onClick={() => setCancelOpen(true)} style={{ color: 'var(--red)', borderColor: 'var(--red-border)' }}>{T('إلغاء', 'Cancel')}</Button>}
            </div>}
      </div>

      {/* cancel sheet */}
      <Sheet open={cancelOpen} onClose={() => setCancelOpen(false)} title={T('إلغاء الحجز', 'Cancel booking')}
        footer={<div style={{ display: 'flex', gap: 10 }}>
          <Button variant="secondary" style={{ flex: 1 }} onClick={() => setCancelOpen(false)}>{T('تراجع', 'Keep')}</Button>
          <Button style={{ flex: 1, background: 'var(--red)', borderColor: 'var(--red)', color: '#fff' }} disabled={pending} onClick={doCancel}>{T('تأكيد الإلغاء', 'Confirm cancel')}</Button>
        </div>}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, padding: '8px 0' }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--red-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="alert-circle" size={28} color="var(--red)" /></div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{T('متأكد من إلغاء الحجز؟', 'Cancel this booking?')}</div>
          <p style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.6, margin: 0 }}>{T('الإلغاء مجاني خلال 24 ساعة من الحجز. بعدها قد يُخصم جزء من العربون حسب سياسة المعرض.', 'Free cancellation within 24h. After that part of the deposit may be charged per agency policy.')}</p>
        </div>
      </Sheet>
    </div>
  );
}
