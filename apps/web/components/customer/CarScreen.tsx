'use client';
/* ============================================================
   مشوار · Customer — car detail.
   Photo, title, availability, agency row, specs, features, rental
   requirements, the pickup/return range picker with a LIVE total
   (computePrice over the chosen hours), reviews, and a sticky book bar.
   The chosen date range rides into the booking flow as URL query params.
   ============================================================ */
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon, Button, Stars, CoAvatar, CarImage } from '@/components/ui';
import { CATEGORIES, FEATURE_LABEL, computePrice, lowestRate } from '@maswahr/core';
import type { Agency, Car, Review } from '@maswahr/core';
import { useI18n } from './LangProvider';
import { useFavorites } from './useFavorites';
import { BackHeader, SectionLabel, SpecTile, ReviewItem, PriceTag } from './parts';
import { DateTimePicker } from './DateTimePicker';
import { fmtDay, fmtTime, durationHours, durLabel, type DateRange, toDate } from './dates';

const ibtn = { width: 38, height: 38, borderRadius: 10, background: 'var(--bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' } as const;

export function CarScreen({ car, agency, reviews }: { car: Car; agency: Agency; reviews: Review[] }) {
  const { t, L, lang } = useI18n();
  const router = useRouter();
  const favs = useFavorites();
  const fav = favs.has(car.id);

  const [dt, setDt] = useState<DateRange>({ start: null, end: null, startH: 10, endH: 10 });
  const [calOpen, setCalOpen] = useState(false);

  const start = toDate(dt.start), end = toDate(dt.end);
  const hours = durationHours(start, dt.startH, end, dt.endH);
  const calc = hours > 0 ? computePrice(car.rates, hours) : null;
  const low = lowestRate(car.rates);
  const cur = agency.currency;

  // carry the range to the booking flow via query params
  function goBook() {
    const qs = new URLSearchParams({ start: dt.start ?? '', end: dt.end ?? '', sh: String(dt.startH), eh: String(dt.endH) });
    router.push(`/app/car/${car.id}/book?${qs.toString()}`);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <BackHeader title={L(car.name)} onBack={() => router.back()} right={
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => favs.toggle(car.id)} style={ibtn}><Icon name="heart" size={18} color={fav ? '#E5484D' : 'var(--text)'} fill={fav} /></button>
          <button style={ibtn}><Icon name="share" size={17} color="var(--text)" /></button>
        </div>
      } />

      <div style={{ flex: 1, overflow: 'auto' }}>
        <div style={{ padding: 16 }}><CarImage car={car} height={205} radius={16} big interactive /></div>
        <div style={{ padding: '0 16px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><h2 style={{ fontSize: 21, fontWeight: 800, margin: 0 }}>{L(car.name)}</h2><span style={{ fontSize: 13, color: 'var(--text-3)' }}>{car.year}</span></div>
              <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 3 }}>{car.name.en} · {car.trips} {lang === 'ar' ? 'رحلة' : 'trips'}</div>
            </div>
            {car.available
              ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 999, background: 'var(--green-tint)', color: 'var(--green)', fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap' }}><span style={{ width: 6, height: 6, borderRadius: 99, background: 'var(--green)' }} />{t('availableNow')}</span>
              : <span style={{ padding: '5px 10px', borderRadius: 999, background: 'var(--bg)', color: 'var(--text-3)', fontSize: 12, fontWeight: 600 }}>{t('booked')}</span>}
          </div>

          {/* agency row */}
          <button onClick={() => router.push(`/app/agency/${agency.id}`)} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', textAlign: 'start', marginTop: 14, padding: 12, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, cursor: 'pointer' }}>
            <CoAvatar name={agency.name} tint={agency.tint} size={38} radius={10} />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13.5, fontWeight: 700 }}>{L(agency.name)}{agency.verified && <Icon name="badge-check" size={14} color="var(--primary)" />}</div>
              <div style={{ marginTop: 2 }}><Stars value={agency.rating} size={11} count={agency.reviews} /></div>
            </div>
            <span style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>{t('viewAgency')}</span>
          </button>

          {/* specs */}
          <div style={{ marginTop: 18 }}><SectionLabel>{t('specs')}</SectionLabel></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 9 }}>
            <SpecTile icon="gear" label={t('transmission')} value={car.gear === 'auto' ? t('auto') : t('manual')} />
            <SpecTile icon="users" label={t('seats')} value={car.seats} />
            <SpecTile icon={car.fuel === 'electric' ? 'zap' : 'fuel'} label={t('fuel')} value={t(car.fuel)} />
            <SpecTile icon="calendar" label={t('year')} value={car.year} />
            <SpecTile icon="gauge" label={t('kmLimit')} value={car.mileage.unlimited ? t('unlimited') : `${car.mileage.day} ${t('kmDay')}`} />
            <SpecTile icon="car-front" label={t('category')} value={L(CATEGORIES.find((c) => c.id === car.category))} />
          </div>

          {/* features */}
          <div style={{ marginTop: 18 }}><SectionLabel>{t('features')}</SectionLabel></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {car.features.map((f) => <span key={f} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 12px', borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)', fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)' }}><Icon name={f === 'ac' ? 'snowflake' : f} size={14} color="var(--text-3)" />{L(FEATURE_LABEL[f])}</span>)}
          </div>

          {/* requirements */}
          <div style={{ marginTop: 18 }}><SectionLabel>{t('requirements')}</SectionLabel></div>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '4px 14px' }}>
            {(['age21', 'validLicense', 'idProof', 'depositReq'] as const).map((k, i) => <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 0', borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}><Icon name="check-circle" size={17} color="var(--green)" /><span style={{ fontSize: 13.5, color: 'var(--text-2)' }}>{t(k)}</span></div>)}
          </div>

          {/* dates */}
          <div style={{ marginTop: 18 }}><SectionLabel>{t('pickReturn')}</SectionLabel></div>
          <button onClick={() => setCalOpen((o) => !o)} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px', background: 'var(--surface)', border: calOpen ? '1px solid var(--primary)' : '1px solid var(--border-strong)', borderRadius: 12, cursor: 'pointer' }}>
            <Icon name="calendar" size={18} color="var(--primary)" />
            <div style={{ flex: 1, textAlign: 'start' }}>{start && end ? <span style={{ fontSize: 13.5, fontWeight: 600 }}>{fmtDay(start, lang)} {fmtTime(dt.startH)} → {fmtDay(end, lang)} {fmtTime(dt.endH)}</span> : <span style={{ fontSize: 13.5, color: 'var(--text-3)' }}>{t('selectDates')}</span>}</div>
            <Icon name="chevron-down" size={17} color="var(--text-3)" style={{ transform: calOpen ? 'rotate(180deg)' : 'none', transition: '.2s' }} />
          </button>
          {calOpen && <div style={{ marginTop: 12, padding: 14, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14 }}><DateTimePicker value={dt} onChange={setDt} /></div>}
          {calc && <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, padding: '12px 14px', background: 'var(--primary-tint)', border: '1px solid #D5E1FB', borderRadius: 12 }}>
            <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{durLabel(hours, lang)}</span>
            <PriceTag price={calc.total} cur={cur} size={20} />
          </div>}

          {/* reviews */}
          {reviews.length > 0 && <><div style={{ marginTop: 18 }}><SectionLabel>{t('reviews')}</SectionLabel></div><div>{reviews.map((r, i) => <ReviewItem key={i} r={r} />)}</div></>}
          <div style={{ height: 14 }} />
        </div>
      </div>

      {/* sticky book bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', borderTop: '1px solid var(--border)', background: 'var(--surface)', flexShrink: 0 }}>
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{calc ? t('total') : t('from')}</div>
          {calc ? <PriceTag price={calc.total} cur={cur} size={20} /> : low && <PriceTag price={low.price} cur={cur} unit={low.unit} size={20} />}
        </div>
        <Button size="lg" style={{ flex: 1 }} disabled={!car.available} onClick={() => { if (!calc) setCalOpen(true); else goBook(); }}>{calc ? t('book') : t('selectDates')}</Button>
      </div>
    </div>
  );
}
