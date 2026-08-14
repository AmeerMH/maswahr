'use client';
/* ============================================================
   CarCard — بطاقة سيارة في شبكة الأسطول.
   Photo (CarImage from the kit) with a category chip + "booked" veil,
   name/year, quick specs (seats / gearbox / fuel) and the headline price
   from lowestRate(), formatted in the agency currency. Click opens the modal.
   ============================================================ */
import type { Agency, Car, Lang } from '@maswahr/core';
import { L, lowestRate, formatPrice, CATEGORY_TINT, CATEGORIES, t } from '@maswahr/core';
import { Icon, CarImage } from '@/components/ui';
import { as } from './strings';

type Props = { car: Car; agency: Agency; lang: Lang; onOpen: (car: Car) => void };

export default function CarCard({ car, agency, lang, onOpen }: Props) {
  const tint = CATEGORY_TINT[car.category];
  const catLabel = L(CATEGORIES.find((c) => c.id === car.category), lang);
  const low = lowestRate(car.rates); // cheapest headline { price, unit }
  const fuelIcon = car.fuel === 'electric' ? 'zap' : 'fuel';

  return (
    <div
      className="car-card"
      onClick={() => onOpen(car)}
      style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden', cursor: 'pointer' }}
    >
      {/* photo + category chip + availability veil */}
      <div style={{ position: 'relative' }}>
        <CarImage car={car} height={168} radius={0} />
        <span style={{ position: 'absolute', top: 10, insetInlineStart: 10, padding: '4px 11px', borderRadius: 999, fontSize: 11.5, fontWeight: 700, background: 'rgba(255,255,255,0.94)', color: tint }}>{catLabel}</span>
        {!car.available && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ padding: '6px 16px', borderRadius: 999, background: 'var(--text)', color: '#fff', fontSize: 13, fontWeight: 700 }}>{as('bookedNow', lang)}</span>
          </div>
        )}
      </div>

      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 16, fontWeight: 700 }}>{L(car.name, lang)}</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{car.name.en} · {car.year}</div>
          </div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 12.5, fontWeight: 700, color: 'var(--text-2)', whiteSpace: 'nowrap' }}>
            <Icon name="star" size={13} color="#F59E0B" fill />{car.rating.toFixed(1)}
          </span>
        </div>

        {/* quick specs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '12px 0 14px', color: 'var(--text-3)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5 }}><Icon name="users" size={15} color="var(--text-3)" />{car.seats}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5 }}><Icon name="gear" size={15} color="var(--text-3)" />{car.gear === 'auto' ? as('auto', lang) : t('manual', lang)}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5 }}><Icon name={fuelIcon} size={15} color="var(--text-3)" />{t(car.fuel, lang)}</span>
        </div>

        {/* headline price + details affordance */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', paddingTop: 13, borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{as('from', lang)}</span>
            {low && <span style={{ fontSize: 21, fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.01em' }}>{formatPrice(low.price, agency.currency, lang)}</span>}
            <span style={{ fontSize: 12, color: 'var(--text-3)', fontWeight: 600 }}>/{low ? t(low.unit, lang) : as('perDay', lang)}</span>
          </div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 700, color: 'var(--primary)' }}>
            {as('details', lang)}<Icon name={lang === 'ar' ? 'arrow-left' : 'arrow-right'} size={16} color="var(--primary)" />
          </span>
        </div>
      </div>
    </div>
  );
}
