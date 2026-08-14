'use client';
/* ============================================================
   لوحة المعرض — الشريط الجانبي (RTL)
   روابط التنقّل + بطاقة المعرض في الأسفل. يبرز الرابط النشط حسب المسار.
   ============================================================ */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/ui';

type NavItem = { href: string; label: string; icon: string; badge?: number };

export default function Sidebar({
  agencyName,
  city,
  pendingCount,
}: {
  agencyName: string;
  city: string;
  pendingCount: number;
}) {
  const path = usePathname();

  const nav: NavItem[] = [
    { href: '/owner/dashboard', label: 'لوحة التحكم', icon: 'dashboard' },
    { href: '/owner/cars', label: 'السيارات', icon: 'car' },
    { href: '/owner/requests', label: 'الطلبات', icon: 'inbox', badge: pendingCount || undefined },
    { href: '/owner/calendar', label: 'التقويم', icon: 'calendar' },
    { href: '/owner/page', label: 'صفحتي العامة', icon: 'file' },
    { href: '/owner/reviews', label: 'التقييمات', icon: 'star' },
  ];

  // المسار النشط: مطابقة بالبادئة (الجذر /owner يعيد التوجيه للطلبات).
  const isActive = (href: string) => path.startsWith(href);

  return (
    <aside style={{
      width: 248, flexShrink: 0, background: 'var(--surface)', borderInlineStart: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0,
    }}>
      {/* شعار المنصّة */}
      <div style={{ padding: '20px 20px 16px', display: 'flex', alignItems: 'center', gap: 11 }}>
        <div style={{ width: 36, height: 36, borderRadius: 9, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="car-front" size={21} color="#fff" />
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>مشوار</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>لوحة المعرض</div>
        </div>
      </div>

      {/* روابط */}
      <nav style={{ flex: 1, padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {nav.map((n) => {
          const on = isActive(n.href);
          return (
            <Link key={n.href} href={n.href} style={{
              display: 'flex', alignItems: 'center', gap: 11, padding: '9px 12px', borderRadius: 9,
              background: on ? 'var(--primary-tint)' : 'transparent', color: on ? 'var(--primary)' : 'var(--text-2)',
              fontSize: 14, fontWeight: on ? 600 : 500, position: 'relative',
            }}>
              <Icon name={n.icon} size={19} sw={on ? 2 : 1.7} />
              <span style={{ flex: 1 }}>{n.label}</span>
              {n.badge ? (
                <span style={{ minWidth: 19, height: 19, padding: '0 5px', borderRadius: 999, background: 'var(--red)', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n.badge}</span>
              ) : null}
            </Link>
          );
        })}

        <div style={{ height: 1, background: 'var(--border)', margin: '10px 4px' }} />

        <Link href="/owner/settings" style={{
          display: 'flex', alignItems: 'center', gap: 11, padding: '9px 12px', borderRadius: 9,
          background: isActive('/owner/settings') ? 'var(--primary-tint)' : 'transparent',
          color: isActive('/owner/settings') ? 'var(--primary)' : 'var(--text-2)', fontSize: 14, fontWeight: 500,
        }}>
          <Icon name="settings" size={19} /><span>الإعدادات</span>
        </Link>
      </nav>

      {/* بطاقة المعرض */}
      <div style={{ padding: 12, borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px' }}>
          <div style={{ width: 38, height: 38, borderRadius: 9, background: 'linear-gradient(135deg,#2457D6,#1C49B8)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16 }}>
            {agencyName.replace(/^(ال|شركة)\s*/, '').trim()[0] || 'م'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{agencyName}</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 3 }}>
              <Icon name="map-pin" size={11} />{city} · الأردن
            </div>
          </div>
          <Icon name="log-in" size={17} color="var(--text-3)" style={{ cursor: 'pointer', transform: 'scaleX(-1)' }} />
        </div>
      </div>
    </aside>
  );
}
