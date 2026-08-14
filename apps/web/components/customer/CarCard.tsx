'use client';
/* ============================================================
   مشوار · Customer — car card (grid + rails).
   Photo + category chip + favorite heart, then name/specs and the
   "from" price via lowestRate. Navigates to the car detail route.
   ============================================================ */
import { useRouter } from 'next/navigation';
import { Icon, Stars, CarImage } from '@/components/ui';
import { AGENCY_BY_ID, CATEGORIES, lowestRate } from '@maswahr/core';
import type { Car } from '@maswahr/core';
import { useI18n } from './LangProvider';
import { PriceTag, Fav } from './parts';

export function CarCard({ car, fav, onFav }: { car: Car; fav?: boolean; onFav?: () => void }) {
  const { t, L } = useI18n();
  const router = useRouter();
  const agency = AGENCY_BY_ID[car.agencyId];
  const low = lowestRate(car.rates);
  const cat = CATEGORIES.find((c) => c.id === car.category);

  return (
    <div role="button" onClick={() => router.push(`/app/car/${car.id}`)} style={{ textAlign: 'start', border: '1px solid var(--border)', background: 'var(--surface)', borderRadius: 16, cursor: 'pointer', width: '100%', overflow: 'hidden', boxShadow: '0 1px 2px rgba(16,24,40,.04)' }}>
      <div style={{ position: 'relative' }}>
        <CarImage car={car} height={120} radius={0} />
        <div style={{ position: 'absolute', top: 8, insetInlineStart: 8 }}>
          <span style={{ padding: '3px 9px', borderRadius: 999, fontSize: 10.5, fontWeight: 600, background: 'rgba(255,255,255,0.94)', color: 'var(--text-2)' }}>{L(cat)}</span>
        </div>
        {onFav && <div style={{ position: 'absolute', top: 6, insetInlineEnd: 6 }}><Fav on={!!fav} onClick={onFav} size={16} /></div>}
        {!car.available && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ padding: '4px 12px', borderRadius: 999, background: 'var(--text)', color: '#fff', fontSize: 12, fontWeight: 600 }}>{t('booked')}</span>
          </div>
        )}
      </div>
      <div style={{ padding: '11px 12px 13px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 6 }}>
          <div style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.25 }}>{L(car.name)}</div>
          <Stars value={car.rating} size={12} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '8px 0 10px', color: 'var(--text-3)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11.5 }}><Icon name="users" size={13} color="var(--text-3)" />{car.seats}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11.5 }}><Icon name="gear" size={13} color="var(--text-3)" />{car.gear === 'auto' ? t('auto') : t('manual')}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11.5 }}><Icon name={car.fuel === 'electric' ? 'zap' : 'fuel'} size={13} color="var(--text-3)" />{t(car.fuel)}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          {low && <PriceTag price={low.price} cur={agency.currency} unit={low.unit} size={16} />}
          <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{L(agency.name)}</span>
        </div>
      </div>
    </div>
  );
}
