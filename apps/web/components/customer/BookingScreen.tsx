'use client';
/* ============================================================
   مشوار · Customer — booking flow (two steps).
   Step 1 (details): branch vs delivery, extras steppers, driver KYC
   (name + phone + license/ID photos). Step 2 (pay): method, card form,
   and a TRANSPARENT breakdown — rental + extras + delivery + 6% service
   fee = total; 15% deposit due now, the rest on pickup, plus the
   refundable security hold. ALL money comes from @maswahr/core.
   On confirm we POST /api/bookings (server recomputes money) and go to
   the confirmation screen.
   ============================================================ */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Button, CarImage } from '@/components/ui';
import { inputBase } from '@/components/ui';
import { EXTRAS, computePrice, bookingCosts, currencyLabel } from '@maswahr/core';
import type { Agency, Car } from '@maswahr/core';
import { useI18n } from './LangProvider';
import { BackHeader, SectionLabel, PriceTag, Stepper } from './parts';
import { PickOpt, PayOpt, FieldC, DocUpload, Line } from './booking-parts';
import { fmtDay, fmtTime, durationHours, durLabel, type DateRange, toDate } from './dates';

export function BookingScreen({ car, agency, dt }: { car: Car; agency: Agency; dt: DateRange }) {
  const { t, L, lang } = useI18n();
  const router = useRouter();
  const cur = agency.currency;

  const start = toDate(dt.start), end = toDate(dt.end);
  const hours = durationHours(start, dt.startH, end, dt.endH);
  const days = Math.max(1, Math.ceil(hours / 24));
  const rental = (computePrice(car.rates, hours) || { total: 0 }).total;

  const [step, setStep] = useState<'details' | 'pay'>('details');
  const [receive, setReceive] = useState<'branch' | 'delivery'>('branch');
  const [qty, setQty] = useState<Record<string, number>>({});
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [docs, setDocs] = useState({ license: false, id: false });
  const [pay, setPay] = useState<'card' | 'cash'>('card');
  const [submitting, setSubmitting] = useState(false);

  // delivery fee = 40% of the day rate (or the rental when no day rate), per the design
  const dayRate = car.rates.day?.enabled ? car.rates.day.price : rental;
  const deliveryFee = receive === 'delivery' ? Math.round(dayRate * 0.4) : 0;
  const extrasTotal = EXTRAS.reduce((s, e) => s + (qty[e.id] || 0) * e.price * (e.per === 'day' ? days : 1), 0);

  // the single source of truth for fee/total/deposit (core)
  const costs = bookingCosts({ rental, extras: extrasTotal, delivery: deliveryFee });
  const validDetails = name.trim() && phone.trim().length >= 8 && docs.license;

  async function confirm() {
    if (submitting) return;
    setSubmitting(true);
    const extras = EXTRAS.filter((e) => qty[e.id]).map((e) => ({ id: e.id, qty: qty[e.id] }));
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          carId: car.id, customerName: name.trim(), customerPhone: phone.trim(),
          pickupAt: dt.start, returnAt: dt.end, pickupMode: receive, extras, deliveryFee,
        }),
      });
      const booking = await res.json();
      if (!res.ok) throw new Error(booking?.error || 'failed');
      // confirmation knows the deposit-vs-cash framing via ?pay=
      router.replace(`/app/confirm/${booking.id}?pay=${pay}`);
    } catch {
      setSubmitting(false);
      // surface nothing fancy — keep the user on the form to retry
      alert(lang === 'ar' ? 'تعذّر إنشاء الحجز، حاول مرة أخرى.' : 'Could not create the booking, please try again.');
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <BackHeader title={t('bookingSummary')} onBack={() => (step === 'pay' ? setStep('details') : router.back())} />

      <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
        {/* car summary */}
        <div style={{ display: 'flex', gap: 12, padding: 12, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14 }}>
          <div style={{ width: 92, flexShrink: 0 }}><CarImage car={car} height={62} radius={10} /></div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14.5, fontWeight: 700 }}>{L(car.name)} <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{car.year}</span></div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', margin: '4px 0 7px' }}>{L(agency.name)}</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-2)', fontWeight: 600 }}>{fmtDay(start, lang)} {fmtTime(dt.startH)} → {fmtDay(end, lang)} {fmtTime(dt.endH)} · {durLabel(hours, lang)}</div>
          </div>
        </div>

        {step === 'details' ? (
          <>
            {/* receive */}
            <div style={{ marginTop: 18 }}><SectionLabel>{t('howReceive')}</SectionLabel></div>
            <div style={{ display: 'flex', gap: 9 }}>
              <PickOpt active={receive === 'branch'} onClick={() => setReceive('branch')} icon="map-pin" title={t('fromBranch')} sub={t('free')} />
              <PickOpt active={receive === 'delivery'} onClick={() => setReceive('delivery')} icon="navigation" title={t('delivery')} sub={`+${deliveryFee || Math.round(dayRate * 0.4)} ${currencyLabel(cur, lang)}`} />
            </div>

            {/* extras */}
            <div style={{ marginTop: 18 }}><SectionLabel>{t('extras')}</SectionLabel></div>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '4px 14px' }}>
              {EXTRAS.map((e, i) => (
                <div key={e.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: i < EXTRAS.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={e.icon} size={17} color="var(--text-2)" /></div>
                  <div style={{ flex: 1 }}><div style={{ fontSize: 13.5, fontWeight: 600 }}>{L(e.label)}</div><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{e.price} {currencyLabel(cur, lang)} {e.per === 'day' ? t('perDay2') : t('perTrip')}</div></div>
                  <Stepper value={qty[e.id] || 0} onChange={(v) => setQty((p) => ({ ...p, [e.id]: v }))} max={e.id === 'driver' || e.id === 'insurance' ? 1 : 3} />
                </div>
              ))}
            </div>

            {/* driver KYC */}
            <div style={{ marginTop: 18 }}><SectionLabel>{t('driverInfo')}</SectionLabel></div>
            <FieldC label={t('fullName')} value={name} onChange={setName} placeholder={lang === 'ar' ? 'مثال: محمد العلي' : 'e.g. Mohammad Ali'} />
            <FieldC label={t('phone')} value={phone} onChange={setPhone} placeholder="07 0000 0000" mono />
            <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
              <DocUpload label={t('license')} on={docs.license} onPick={() => setDocs((p) => ({ ...p, license: true }))} required />
              <DocUpload label={t('idCard')} on={docs.id} onPick={() => setDocs((p) => ({ ...p, id: true }))} />
            </div>
            <div style={{ height: 12 }} />
          </>
        ) : (
          <>
            {/* payment method */}
            <div style={{ marginTop: 18 }}><SectionLabel>{t('payMethod')}</SectionLabel></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              <PayOpt active={pay === 'card'} onClick={() => setPay('card')} icon="credit-card" title={t('card')} sub={lang === 'ar' ? 'ادفع العربون الآن بأمان' : 'Pay the deposit securely now'} />
              <PayOpt active={pay === 'cash'} onClick={() => setPay('cash')} icon="phone" title={t('cash')} sub={lang === 'ar' ? 'يؤكّد المعرض الطلب أولًا' : 'Agency confirms your request first'} />
            </div>
            {pay === 'card' && (
              <div style={{ marginTop: 12, padding: 14, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ position: 'relative' }}><input placeholder="0000 0000 0000 0000" className="inp" style={{ ...inputBase, paddingInlineStart: 42 }} dir="ltr" /><Icon name="credit-card" size={17} color="var(--text-3)" style={{ position: 'absolute', insetInlineStart: 13, top: '50%', transform: 'translateY(-50%)' }} /></div>
                <div style={{ display: 'flex', gap: 10 }}><input placeholder="MM/YY" className="inp" style={{ ...inputBase }} dir="ltr" /><input placeholder="CVV" className="inp" style={{ ...inputBase }} dir="ltr" /></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--text-3)' }}><Icon name="lock" size={13} />{lang === 'ar' ? 'دفع آمن ومشفّر' : 'Secure encrypted payment'}</div>
              </div>
            )}

            {/* transparent breakdown */}
            <div style={{ marginTop: 18 }}><SectionLabel>{t('priceDetails')}</SectionLabel></div>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 14 }}>
              <Line k={`${t('rental')} · ${durLabel(hours, lang)}`} v={`${costs.rental} ${currencyLabel(cur, lang)}`} />
              {costs.extras > 0 && <Line k={t('extras')} v={`${costs.extras} ${currencyLabel(cur, lang)}`} />}
              {costs.delivery > 0 && <Line k={t('deliveryFee')} v={`${costs.delivery} ${currencyLabel(cur, lang)}`} />}
              <Line k={t('insurance')} v={t('included')} muted />
              <Line k={t('serviceFee')} v={`${costs.serviceFee} ${currencyLabel(cur, lang)}`} />
              <div style={{ height: 1, background: 'var(--border)', margin: '8px 0' }} />
              <Line k={t('total')} v={`${costs.total} ${currencyLabel(cur, lang)}`} strong />
              <div style={{ height: 1, background: 'var(--border)', margin: '8px 0' }} />
              <Line k={`${t('deposit')} (${t('dueNow')})`} v={`${costs.deposit} ${currencyLabel(cur, lang)}`} />
              <Line k={t('restOnPickup')} v={`${costs.restOnPickup} ${currencyLabel(cur, lang)}`} muted />
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, fontSize: 11.5, color: 'var(--text-3)' }}><Icon name="shield-check" size={14} color="var(--green)" />{t('refundable')}: {car.deposit} {currencyLabel(cur, lang)}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center', marginTop: 12, fontSize: 12, color: 'var(--text-3)' }}><Icon name="check-circle" size={14} color="var(--green)" />{t('freeCancel')}</div>
            <div style={{ height: 12 }} />
          </>
        )}
      </div>

      {/* footer */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', background: 'var(--surface)', flexShrink: 0 }}>
        {step === 'details' ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}><span style={{ fontSize: 13, color: 'var(--text-3)' }}>{t('total')}</span><PriceTag price={costs.total} cur={cur} size={20} /></div>
            <Button size="lg" full disabled={!validDetails} onClick={() => setStep('pay')}>{t('continue')}</Button>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}><span style={{ fontSize: 13, color: 'var(--text-3)' }}>{t('dueNow')}</span><PriceTag price={pay === 'card' ? costs.deposit : 0} cur={cur} size={20} /></div>
            <Button size="lg" full disabled={submitting} icon={pay === 'card' ? 'lock' : 'whatsapp'} onClick={confirm}>{pay === 'card' ? t('payDeposit') : t('book')}</Button>
          </>
        )}
      </div>
    </div>
  );
}
