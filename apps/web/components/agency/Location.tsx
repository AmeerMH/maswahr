'use client';
/* ============================================================
   Location — الموقع وأوقات الدوام.
   Two cards: the address (with a Google-Maps "directions" link) and the
   weekly working-hours table. Hours/address are derived helpers since the
   Agency type doesn't carry them.
   ============================================================ */
import type { Agency, Lang } from '@maswahr/core';
import { Icon } from '@/components/ui';
import { as } from './strings';
import { addressOf, workingHours } from './helpers';

type Props = { agency: Agency; lang: Lang };

export default function Location({ agency, lang }: Props) {
  const address = addressOf(agency, lang);
  const hours = workingHours(lang);

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '48px 20px 0' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>{as('locationHours', lang)}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 18, marginTop: 20 }}>
        {/* address */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 18, padding: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--primary-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="map-pin" size={19} color="var(--primary)" />
            </div>
            <h3 style={{ fontSize: 15.5, fontWeight: 700, margin: 0 }}>{as('address', lang)}</h3>
          </div>
          <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.7, margin: 0 }}>{address}</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
            target="_blank"
            rel="noopener"
            className="cta"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 7, marginTop: 16, textDecoration: 'none', background: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--border-strong)', fontWeight: 700, fontSize: 13.5, padding: '10px 16px', borderRadius: 11 }}
          >
            <Icon name="navigation" size={16} color="var(--primary)" />{as('directions', lang)}
          </a>
        </div>

        {/* working hours */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 18, padding: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--primary-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="clock" size={19} color="var(--primary)" />
            </div>
            <h3 style={{ fontSize: 15.5, fontWeight: 700, margin: 0 }}>{as('workingHours', lang)}</h3>
          </div>
          {hours.map((h, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < hours.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <span style={{ fontSize: 14, color: 'var(--text-2)', fontWeight: 600 }}>{h.day}</span>
              <span style={{ fontSize: 13.5, color: h.closed ? 'var(--text-3)' : 'var(--text)', fontWeight: 700 }}>{h.hours}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
