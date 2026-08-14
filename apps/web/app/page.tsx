import Link from 'next/link';

/* The home hub. In production each surface lives on its own subdomain/app, but
   for one deployable build this page links to all four entry points. */

type Surface = {
  href: string;
  badge: string;
  title: string;
  desc: string;
  tint: string;
};

const SURFACES: Surface[] = [
  { href: '/app', badge: 'موبايل', title: 'تطبيق الزبون', desc: 'تصفّح كل المعارض، اختر سيارة، واحجز بعربون صغير.', tint: '#2457D6' },
  { href: '/owner', badge: 'ويب', title: 'لوحة المعرض', desc: 'أدر الأسطول والتسعير، واقبل الطلبات، وتابع التقويم والإيرادات.', tint: '#15803D' },
  { href: '/a/elite.rentals', badge: 'لينك عام', title: 'صفحة المعرض', desc: 'الصفحة المشاركة على إنستغرام وفيسبوك — يحجز منها الزبون مباشرة.', tint: '#D97706' },
  { href: '/admin', badge: 'إدارة', title: 'كونسول المنصّة', desc: 'اعتماد المعارض، فضّ النزاعات، والعمولات والتقارير.', tint: '#7C3AED' },
];

export default function HomePage() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, gap: 40 }}>
      <header style={{ textAlign: 'center', maxWidth: 560 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <span style={{ width: 44, height: 44, borderRadius: 13, background: 'var(--primary)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 22 }}>م</span>
          <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.01em' }}>مشوار</span>
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 8px' }}>منصّة تأجير السيارات للأردن وفلسطين</h1>
        <p style={{ fontSize: 15, color: 'var(--text-2)', margin: 0, lineHeight: 1.6 }}>
          أربع واجهات حول نواة واحدة — تطبيق الزبون، لوحة المعرض، الصفحة العامة، وكونسول الإدارة.
        </p>
      </header>

      <nav style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, width: '100%', maxWidth: 900 }}>
        {SURFACES.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            style={{ display: 'block', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 22, boxShadow: 'var(--shadow-card)', transition: 'transform .14s ease' }}
          >
            <span style={{ display: 'inline-block', fontSize: 12, fontWeight: 600, color: s.tint, background: s.tint + '14', padding: '3px 10px', borderRadius: 999, marginBottom: 12 }}>{s.badge}</span>
            <h2 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 6px' }}>{s.title}</h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-2)', margin: 0, lineHeight: 1.6 }}>{s.desc}</p>
          </Link>
        ))}
      </nav>

      <footer style={{ fontSize: 12.5, color: 'var(--text-3)' }}>مشوار · Mishwar — نسخة تطوير</footer>
    </main>
  );
}
