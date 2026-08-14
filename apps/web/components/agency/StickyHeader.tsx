'use client';
/* ============================================================
   StickyHeader — شريط علوي يظهر عند التمرير.
   Frosted bar with the agency avatar, name + verified badge, and a
   quick WhatsApp button. Slides in once the hero scrolls away.
   ============================================================ */
import type { Agency, Lang } from '@maswahr/core';
import { L } from '@maswahr/core';
import { Icon, CoAvatar } from '@/components/ui';
import { as } from './strings';
import { intlPhone, waLink, enquiryMsg } from './helpers';

type Props = { agency: Agency; lang: Lang; show: boolean };

export default function StickyHeader({ agency, lang, show }: Props) {
  return (
    <div
      style={{
        position: 'fixed', insetInlineStart: 0, insetInlineEnd: 0, top: 0, zIndex: 40,
        background: 'rgba(255,255,255,0.86)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
        transform: show ? 'none' : 'translateY(-100%)', transition: 'transform .25s ease',
      }}
    >
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <CoAvatar name={agency.name} tint={agency.tint} size={34} radius={9} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
          <span style={{ fontSize: 15, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {L(agency.name, lang)}
          </span>
          {agency.verified && <Icon name="badge-check" size={15} color="var(--primary)" />}
        </div>
        <a
          href={waLink(intlPhone(agency), enquiryMsg(agency, lang))}
          target="_blank"
          rel="noopener"
          className="cta"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 7, textDecoration: 'none',
            background: '#25D366', color: '#06351A', fontWeight: 700, fontSize: 13.5,
            padding: '8px 15px', borderRadius: 10,
          }}
        >
          <Icon name="whatsapp" size={16} color="#06351A" fill />
          {as('contact', lang)}
        </a>
      </div>
    </div>
  );
}
