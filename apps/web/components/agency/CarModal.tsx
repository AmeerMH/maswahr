'use client';
/* ============================================================
   CarModal — تفاصيل سيارة في نافذة منبثقة.
   Big photo, title + rating + availability, a specs grid, feature chips,
   rental requirements, and the price block. Price = lowestRate() headline
   plus a weekly figure from computePrice(rates, 168). "Book via WhatsApp"
   deep-links a prefilled message (disabled when the car is booked).
   Locks page scroll while open and closes on overlay click / Esc.
   ============================================================ */
import { useEffect } from 'react';
import type { Agency, Car, Lang } from '@maswahr/core';
import { L, lowestRate, computePrice, formatPrice, currencyLabel, CATEGORY_TINT, CATEGORIES, FEATURE_LABEL, t } from '@maswahr/core';
import { Icon } from '@/components/ui';
import StarRow from './StarRow';
import { as } from './strings';
import { intlPhone, waLink, bookCarMsg } from './helpers';

type Props = { car: Car; agency: Agency; lang: Lang; onClose: () => void };

export default function CarModal({ car, agency, lang, onClose }: Props) {
  // lock body scroll + close on Esc while the modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  const tint = CATEGORY_TINT[car.category];
  const catLabel = L(CATEGORIES.find((c) => c.id === car.category), lang);
  const fuelIcon = car.fuel === 'electric' ? 'zap' : 'fuel';

  // mileage label from the structured policy
  const mileage = car.mileage.unlimited
    ? as('unlimited', lang)
    : `${car.mileage.day} ${as('kmDay', lang)}`;

  // pricing: cheapest headline + a weekly figure
  const low = lowestRate(car.rates);
  const week = computePrice(car.rates, 168); // 7 days
  const cur = currencyLabel(agency.currency, lang);

  const specs = [
    { icon: 'gear', l: as('transmission', lang), v: car.gear === 'auto' ? t('auto', lang) : t('manual', lang) },
    { icon: 'users', l: as('seatsSpec', lang), v: String(car.seats) },
    { icon: fuelIcon, l: as('fuelSpec', lang), v: t(car.fuel, lang) },
    { icon: 'calendar', l: as('madeYear', lang), v: String(car.year) },
    { icon: 'gauge', l: as('mileageSpec', lang), v: mileage },
    { icon: 'shield-check', l: as('insuranceSpec', lang), v: as('insuranceIncluded', lang) },
  ];

  // rental requirements — last line names the refundable deposit
  const reqs = [
    as('req21', lang),
    as('reqLicense', lang),
    as('reqId', lang),
    lang === 'ar'
      ? `تأمين مسترد ${formatPrice(car.deposit, agency.currency, lang)} عند الاستلام`
      : `Refundable hold of ${formatPrice(car.deposit, agency.currency, lang)} at pickup`,
  ];

  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(16,22,30,0.55)', backdropFilter: 'blur(3px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, animation: 'fadeIn .2s ease' }}
    >
      {/* keyframe scoped here — globals.css is foundation and ships fadeIn but not modalIn */}
      <style>{'@keyframes modalIn{from{opacity:0;transform:translateY(20px) scale(.98)}to{opacity:1;transform:none}}'}</style>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: 'var(--surface)', borderRadius: 22, width: 'min(680px,100%)', maxHeight: '92vh', overflow: 'auto', animation: 'modalIn .26s cubic-bezier(.2,.8,.2,1)', boxShadow: 'var(--shadow-lg)' }}
      >
        {/* hero image with close + category chip. Plain <img> so it can fill 240px. */}
        <div style={{ position: 'relative', height: 240, background: `linear-gradient(160deg, ${tint}14, ${tint}06)` }}>
          <img
            src={`https://images.unsplash.com/photo-${photoId(car)}?w=720&q=62&auto=format&fit=crop`}
            alt={car.name.en}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <button onClick={onClose} aria-label="Close" style={{ position: 'absolute', top: 14, insetInlineEnd: 14, width: 38, height: 38, borderRadius: 999, border: 'none', background: 'rgba(255,255,255,0.92)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
            <Icon name="x" size={20} color="var(--text)" />
          </button>
          <span style={{ position: 'absolute', bottom: 14, insetInlineStart: 16, padding: '5px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700, background: 'rgba(255,255,255,0.94)', color: tint }}>{catLabel}</span>
        </div>

        <div style={{ padding: 24 }}>
          {/* title + rating + availability */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 23, fontWeight: 800, margin: 0 }}>
                {L(car.name, lang)} <span style={{ fontSize: 15, color: 'var(--text-3)', fontWeight: 600 }}>{car.year}</span>
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><StarRow value={car.rating} size={15} /><b style={{ fontSize: 13.5 }}>{car.rating.toFixed(1)}</b></span>
                <span style={{ color: 'var(--border-strong)' }}>·</span>
                <span style={{ fontSize: 13, color: 'var(--text-3)' }}>{car.trips} {as('trip', lang)}</span>
              </div>
            </div>
            {car.available
              ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 999, background: 'var(--green-tint)', color: 'var(--green)', fontSize: 12.5, fontWeight: 700, whiteSpace: 'nowrap' }}><span style={{ width: 7, height: 7, borderRadius: 99, background: 'var(--green)' }} />{as('availableNow', lang)}</span>
              : <span style={{ padding: '6px 12px', borderRadius: 999, background: 'var(--bg)', color: 'var(--text-3)', fontSize: 12.5, fontWeight: 700 }}>{as('booked', lang)}</span>}
          </div>

          {/* specs */}
          <div style={{ fontSize: 13.5, fontWeight: 700, margin: '22px 0 10px' }}>{as('specs', lang)}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
            {specs.map((s, i) => (
              <div key={i} style={{ background: 'var(--bg)', borderRadius: 12, padding: 13 }}>
                <Icon name={s.icon} size={18} color="var(--text-3)" />
                <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 7 }}>{s.l}</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 2 }}>{s.v}</div>
              </div>
            ))}
          </div>

          {/* features */}
          {car.features.length > 0 && (
            <>
              <div style={{ fontSize: 13.5, fontWeight: 700, margin: '22px 0 10px' }}>{as('featuresTitle', lang)}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {car.features.map((f) => (
                  <span key={f} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 13px', borderRadius: 10, background: 'var(--bg)', fontSize: 13, fontWeight: 600, color: 'var(--text-2)' }}>
                    <Icon name={f === 'ac' ? 'snowflake' : 'check-circle'} size={14} color="var(--text-3)" />{L(FEATURE_LABEL[f], lang) || f}
                  </span>
                ))}
              </div>
            </>
          )}

          {/* rental requirements */}
          <div style={{ fontSize: 13.5, fontWeight: 700, margin: '22px 0 10px' }}>{as('rentalReqs', lang)}</div>
          <div style={{ background: 'var(--bg)', borderRadius: 12, padding: '4px 16px' }}>
            {reqs.map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 0', borderBottom: i < reqs.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <Icon name="check-circle" size={17} color="var(--green)" /><span style={{ fontSize: 13.5, color: 'var(--text-2)' }}>{r}</span>
              </div>
            ))}
          </div>

          {/* price + book via WhatsApp */}
          <div style={{ display: 'flex', gap: 16, marginTop: 22, flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 140px' }}>
              <div style={{ fontSize: 12, color: 'var(--text-3)' }}>{as('startsFrom', lang)}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, marginTop: 3 }}>
                {low && <span style={{ fontSize: 28, fontWeight: 800 }}>{formatPrice(low.price, agency.currency, lang)}</span>}
                <span style={{ fontSize: 13, color: 'var(--text-3)', fontWeight: 600 }}>/{low ? t(low.unit, lang) : as('perDay', lang)}</span>
              </div>
              {week && <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{formatPrice(week.total, agency.currency, lang)} / {as('perWeek', lang)}</div>}
            </div>
            <a
              href={car.available ? waLink(intlPhone(agency), bookCarMsg(agency, L(car.name, lang), car.year, lang)) : undefined}
              target="_blank"
              rel="noopener"
              className="cta"
              style={{
                flex: '2 1 220px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, textDecoration: 'none',
                background: car.available ? '#25D366' : 'var(--bg)', color: car.available ? '#06351A' : 'var(--text-3)',
                pointerEvents: car.available ? 'auto' : 'none', fontWeight: 700, fontSize: 15.5, padding: '15px', borderRadius: 14,
              }}
            >
              <Icon name="whatsapp" size={20} color={car.available ? '#06351A' : 'var(--text-3)'} fill />
              {car.available ? as('bookViaWa', lang) : as('notAvailable', lang)}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// Same Unsplash pools as the kit's CarImage, so the modal photo matches the card.
const POOL: Record<string, string[]> = {
  economy: ['1494976388531-d1058494cdd8', '1560958089-b8a1929cea89'],
  family: ['1570125909232-eb263c188f7e', '1494976388531-d1058494cdd8'],
  suv: ['1519641471654-76ce0107ad1b', '1606664515524-ed2f786a0bd6'],
  luxury: ['1503376780353-7e6692767b70', '1605559424843-9e4c228bf1c2', '1552519507-da3b142c6e3d'],
  van: ['1519641471654-76ce0107ad1b', '1570125909232-eb263c188f7e'],
  ev: ['1617704548623-340376564e68', '1560958089-b8a1929cea89'],
};
function photoId(car: Car): string {
  const pool = POOL[car.category] || POOL.family;
  const n = parseInt(String(car.id).replace(/\D/g, '') || '1', 10);
  return pool[n % pool.length];
}
