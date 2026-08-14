'use client';
/* ============================================================
   مشوار · كونسول الإدارة — الشريط الجانبي الداكن (تنقّل).
   منقول من admin/app.jsx. روابط حقيقية (next/link) مع تمييز الصفحة
   الحالية عبر usePathname. الشارات (طلبات الاعتماد/النزاعات) تأتي من
   الخادم كأرقام. الجسم فاتح بينما الشريط داكن (INK).
   ============================================================ */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AdminIcon from './AdminIcon';
import { INK, INK_3, GRAD, NAV_TEXT, NAV_MUTED } from './theme';

type NavDef = { href: string; l: string; icon: string; badge?: number; danger?: boolean };

export default function Sidebar({ verifyCount = 0, disputeCount = 0 }: { verifyCount?: number; disputeCount?: number }) {
  const pathname = usePathname();
  // العناصر الرئيسية للتنقّل (الإعدادات منفصلة أسفل القائمة)
  const nav: NavDef[] = [
    { href: '/admin', l: 'نظرة عامة', icon: 'grid' },
    { href: '/admin/agencies', l: 'المعارض', icon: 'store' },
    { href: '/admin/verification', l: 'طلبات الاعتماد', icon: 'badge-check', badge: verifyCount },
    { href: '/admin/bookings', l: 'الحجوزات', icon: 'receipt' },
    { href: '/admin/disputes', l: 'النزاعات', icon: 'scale', badge: disputeCount, danger: true },
    { href: '/admin/finance', l: 'المالية والعمولات', icon: 'wallet' },
    { href: '/admin/customers', l: 'العملاء', icon: 'users' },
  ];
  // الصفحة الحالية: مطابقة تامّة للجذر، وبادئة لما عداه
  const isOn = (href: string) => (href === '/admin' ? pathname === '/admin' : pathname.startsWith(href));

  return (
    <aside style={{ width: 252, flexShrink: 0, background: INK, display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0 }}>
      {/* الهوية */}
      <div style={{ padding: '20px 20px 16px', display: 'flex', alignItems: 'center', gap: 11 }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: GRAD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#fff', fontSize: 17 }}>م</div>
        <div>
          <div style={{ fontSize: 15.5, fontWeight: 700, color: '#fff' }}>مشوار</div>
          <div style={{ fontSize: 11, color: NAV_MUTED, display: 'flex', alignItems: 'center', gap: 4 }}>
            <AdminIcon name="shield-check" size={11} color={NAV_MUTED} />كونسول الإدارة
          </div>
        </div>
      </div>

      {/* روابط التنقّل */}
      <nav style={{ flex: 1, padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: 2, overflow: 'auto' }}>
        {nav.map((n) => {
          const on = isOn(n.href);
          return (
            <Link key={n.href} href={n.href} className="navbtn" style={{
              display: 'flex', alignItems: 'center', gap: 11, padding: '9px 12px', borderRadius: 9,
              background: on ? INK_3 : 'transparent', color: on ? '#fff' : NAV_TEXT, fontSize: 14, fontWeight: on ? 600 : 500, textAlign: 'start',
            }}>
              <AdminIcon name={n.icon} size={19} sw={on ? 2 : 1.7} color={on ? '#fff' : NAV_MUTED} />
              <span style={{ flex: 1 }}>{n.l}</span>
              {n.badge ? (
                <span style={{ minWidth: 19, height: 19, padding: '0 5px', borderRadius: 999, background: n.danger ? 'var(--red)' : 'var(--primary)', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n.badge}</span>
              ) : null}
            </Link>
          );
        })}

        <div style={{ height: 1, background: INK_3, margin: '10px 4px' }} />

        <Link href="/admin/settings" className="navbtn" style={{
          display: 'flex', alignItems: 'center', gap: 11, padding: '9px 12px', borderRadius: 9,
          background: isOn('/admin/settings') ? INK_3 : 'transparent', color: isOn('/admin/settings') ? '#fff' : NAV_TEXT, fontSize: 14, fontWeight: 500, textAlign: 'start',
        }}>
          <AdminIcon name="settings" size={19} color={isOn('/admin/settings') ? '#fff' : NAV_MUTED} />
          <span>الإعدادات</span>
        </Link>
      </nav>

      {/* المستخدم الحالي */}
      <div style={{ padding: 12, borderTop: `1px solid ${INK_3}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px' }}>
          <div style={{ width: 38, height: 38, borderRadius: 999, background: GRAD, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 15 }}>ع</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: '#fff' }}>عمر المدير</div>
            <div style={{ fontSize: 11, color: NAV_MUTED }}>مشرف المنصّة</div>
          </div>
          <AdminIcon name="logout" size={17} color={NAV_MUTED} style={{ cursor: 'pointer' }} />
        </div>
      </div>
    </aside>
  );
}
