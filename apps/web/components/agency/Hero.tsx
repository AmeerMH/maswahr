'use client';
/* ============================================================
   Hero — الغلاف + الهوية الموثّقة + الإحصائيات + أزرار الإجراء.
   Cover gradient with a dotted texture, the agency avatar overlapping it,
   name + verified badge, city/handle line, bio, a 4-up stats strip, and the
   action row: browse / WhatsApp / call / share. The language toggle floats
   on the cover.
   ============================================================ */
import type { Agency, Lang } from '@maswahr/core';
import { L } from '@maswahr/core';
import { Icon, CoAvatar } from '@/components/ui';
import { as } from './strings';
import { intlPhone, phoneDigits, waLink, enquiryMsg, cityLine, responseLabel } from './helpers';
import LangToggle from './LangToggle';
import ShareBtn from './ShareBtn';

type Props = { agency: Agency; lang: Lang; onLang: (l: Lang) => void };

export default function Hero({ agency, lang, onLang }: Props) {
  // four headline numbers shown under the bio
  const stats = [
    { v: agency.rating.toFixed(1), l: `${agency.reviews} ${as('ratingsLabel', lang)}`, star: true },
    { v: String(agency.carsCount), l: as('carsLabel', lang) },
    { v: String(agency.years), l: as('yearsLabel', lang) },
    { v: responseLabel(agency, lang), l: as('responseSpeed', lang), small: true },
  ];

  return (
    <div>
      {/* cover */}
      <div style={{ height: 200, background: 'linear-gradient(135deg,#2457D6,#1C49B8 60%,#16357F)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.13) 1px,transparent 1px)', backgroundSize: '22px 22px', maskImage: 'radial-gradient(circle at 70% 30%,#000,transparent 75%)', WebkitMaskImage: 'radial-gradient(circle at 70% 30%,#000,transparent 75%)' }} />
        {/* language toggle — top trailing corner of the cover */}
        <div style={{ position: 'absolute', top: 16, insetInlineEnd: 20 }}>
          <LangToggle lang={lang} onChange={onLang} />
        </div>
      </div>

      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 20px' }}>
        <div style={{ marginTop: -56, position: 'relative' }}>
          {/* avatar overlapping the cover */}
          <div style={{ width: 104, height: 104, borderRadius: 26, background: '#fff', border: '4px solid #fff', boxShadow: 'var(--shadow-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            <CoAvatar name={agency.name} tint={agency.tint} size={104} radius={22} />
          </div>

          {/* name + verified */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14 }}>
            <h1 style={{ fontSize: 27, fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>{L(agency.name, lang)}</h1>
            {agency.verified && <Icon name="badge-check" size={22} color="var(--primary)" />}
          </div>

          {/* city + public handle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 9, color: 'var(--text-2)', fontSize: 13.5, flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Icon name="map-pin" size={15} color="var(--text-3)" />{cityLine(agency, lang)}
            </span>
            <span style={{ color: 'var(--border-strong)' }}>·</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'ui-monospace,monospace', color: 'var(--text-3)', direction: 'ltr' }}>
              mishwar.app/a/{agency.handle}
            </span>
          </div>

          {/* bio */}
          <p style={{ fontSize: 15, color: 'var(--text-2)', lineHeight: 1.7, margin: '16px 0 0', maxWidth: 620 }}>{L(agency.about, lang)}</p>

          {/* stats */}
          <div style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' }}>
            {stats.map((s, i) => (
              <div key={i} style={{ flex: '1 1 0', minWidth: 110, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '14px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  {s.star && <Icon name="star" size={17} color="#F59E0B" fill />}
                  <span style={{ fontSize: s.small ? 17 : 22, fontWeight: 800, letterSpacing: '-0.01em' }}>{s.v}</span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 3 }}>{s.l}</div>
              </div>
            ))}
          </div>

          {/* action buttons: browse / whatsapp / call / share */}
          <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
            <a href="#fleet" className="cta" style={{ flex: '2 1 200px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, textDecoration: 'none', background: 'var(--primary)', color: '#fff', fontWeight: 700, fontSize: 15, padding: '13px', borderRadius: 13 }}>
              <Icon name="car" size={19} color="#fff" />{as('browseCars', lang)}
            </a>
            <a href={waLink(intlPhone(agency), enquiryMsg(agency, lang))} target="_blank" rel="noopener" className="cta" style={{ flex: '1 1 140px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, textDecoration: 'none', background: '#25D366', color: '#06351A', fontWeight: 700, fontSize: 15, padding: '13px', borderRadius: 13 }}>
              <Icon name="whatsapp" size={19} color="#06351A" fill />{as('whatsapp', lang)}
            </a>
            <a href={`tel:${phoneDigits(agency.phone)}`} className="cta" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, textDecoration: 'none', background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border-strong)', fontWeight: 700, fontSize: 15, padding: '13px 18px', borderRadius: 13 }}>
              <Icon name="phone" size={18} color="var(--text-2)" />{as('call', lang)}
            </a>
            <ShareBtn agency={agency} lang={lang} />
          </div>
        </div>
      </div>
    </div>
  );
}
