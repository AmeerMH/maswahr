'use client';
/* ============================================================
   Footer — دعوة ختامية + شارة "مدعوم من مشوار".
   A dark CTA card (WhatsApp + call) followed by the "powered by Mishwar /
   verified agency page" credit line.
   ============================================================ */
import type { Agency, Lang } from '@maswahr/core';
import { Icon } from '@/components/ui';
import { as } from './strings';
import { intlPhone, phoneDigits, waLink, enquiryMsg, responseLabel } from './helpers';

type Props = { agency: Agency; lang: Lang };

export default function Footer({ agency, lang }: Props) {
  const blurb = lang === 'ar'
    ? `تواصل معنا الآن واحجز سيارتك خلال دقائق — رد سريع خلال ${responseLabel(agency, lang)}.`
    : `Reach out now and book your car in minutes — quick reply within ${responseLabel(agency, lang)}.`;

  return (
    <div style={{ maxWidth: 1080, margin: '44px auto 0', padding: '0 20px' }}>
      <div style={{ background: 'linear-gradient(135deg,#131722,#1F2430)', borderRadius: 22, padding: '32px 28px', textAlign: 'center', color: '#fff' }}>
        <h3 style={{ fontSize: 21, fontWeight: 800, margin: 0 }}>{as('readyTrip', lang)}</h3>
        <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,0.7)', margin: '10px auto 22px', maxWidth: 420, lineHeight: 1.6 }}>{blurb}</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={waLink(intlPhone(agency), enquiryMsg(agency, lang))} target="_blank" rel="noopener" className="cta" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none', background: '#25D366', color: '#06351A', fontWeight: 700, fontSize: 15, padding: '13px 24px', borderRadius: 13 }}>
            <Icon name="whatsapp" size={19} color="#06351A" fill />{as('contactViaWa', lang)}
          </a>
          <a href={`tel:${phoneDigits(agency.phone)}`} className="cta" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none', background: 'rgba(255,255,255,0.12)', color: '#fff', fontWeight: 700, fontSize: 15, padding: '13px 24px', borderRadius: 13 }}>
            <Icon name="phone" size={18} color="#fff" />{as('call', lang)}
          </a>
        </div>
      </div>

      {/* powered-by credit */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '28px 0 36px', color: 'var(--text-3)', fontSize: 13, flexWrap: 'wrap' }}>
        <span>{as('poweredBy', lang)}</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 700, color: 'var(--text-2)' }}>
          <span style={{ width: 20, height: 20, borderRadius: 6, background: 'var(--primary)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>
            {lang === 'ar' ? 'م' : 'M'}
          </span>
          {lang === 'ar' ? 'مشوار' : 'Mishwar'}
        </span>
        <span>· {as('verifiedPage', lang)}</span>
      </div>
    </div>
  );
}
