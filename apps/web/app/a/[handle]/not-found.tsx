/* ============================================================
   صفحة "غير موجود" لمسار المعرض — friendly 404 when a handle has no agency.
   Arabic-first (the document is RTL), with a link back to Mishwar.
   ============================================================ */
import { Icon } from '@/components/ui';

export default function AgencyNotFound() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ textAlign: 'center', maxWidth: 360 }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--primary-tint)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
          <Icon name="map-pin" size={26} color="var(--primary)" />
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>هذا المعرض غير موجود</h1>
        <p style={{ fontSize: 14.5, color: 'var(--text-2)', lineHeight: 1.7, margin: '10px 0 22px' }}>
          الرابط الذي فتحته قد يكون غير صحيح أو أن المعرض لم يعد متاحًا على مشوار.
        </p>
        <a
          href="/"
          className="cta"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none', background: 'var(--primary)', color: '#fff', fontWeight: 700, fontSize: 14.5, padding: '12px 22px', borderRadius: 12 }}
        >
          <Icon name="arrow-left" size={18} color="#fff" />العودة إلى مشوار
        </a>
      </div>
    </div>
  );
}
