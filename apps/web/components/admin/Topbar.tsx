'use client';
/* ============================================================
   مشوار · كونسول الإدارة — الشريط العلوي (عنوان الصفحة + بحث + جرس).
   منقول من admin/app.jsx. العنوان والوصف يُشتقّان من المسار عبر META،
   حتى يبقى الشريط مشتركًا في الـ layout دون تمرير props من كل صفحة.
   ============================================================ */
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import AdminIcon from './AdminIcon';
import SearchInput from './SearchInput';

// عنوان/وصف كل صفحة (يطابق META في التصميم)
const META: Record<string, { t: string; s: string }> = {
  '/admin': { t: 'نظرة عامة', s: 'مؤشّرات أداء منصّة مشوار' },
  '/admin/agencies': { t: 'المعارض', s: 'إدارة المعارض المسجّلة على المنصّة' },
  '/admin/verification': { t: 'طلبات الاعتماد', s: 'مراجعة واعتماد المعارض الجديدة' },
  '/admin/bookings': { t: 'الحجوزات', s: 'كل الحجوزات عبر المنصّة' },
  '/admin/disputes': { t: 'النزاعات', s: 'فضّ النزاعات بين العملاء والمعارض' },
  '/admin/finance': { t: 'المالية والعمولات', s: 'إيرادات المنصّة وتحويلات المعارض' },
  '/admin/customers': { t: 'العملاء', s: 'قاعدة عملاء المنصّة' },
  '/admin/settings': { t: 'الإعدادات', s: 'إعدادات المنصّة العامة' },
};

export default function Topbar() {
  const pathname = usePathname();
  const [q, setQ] = useState('');
  // مطابقة المسار الأطول المناسب (مثلاً /admin/agencies/123 → /admin/agencies)
  const key = Object.keys(META).filter((k) => (k === '/admin' ? pathname === '/admin' : pathname.startsWith(k))).sort((a, b) => b.length - a.length)[0] ?? '/admin';
  const meta = META[key];

  return (
    <header style={{ height: 64, flexShrink: 0, background: 'var(--surface)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', position: 'sticky', top: 0, zIndex: 10 }}>
      <div>
        <h1 style={{ fontSize: 19, fontWeight: 700, margin: 0 }}>{meta.t}</h1>
        <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 1 }}>{meta.s}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <SearchInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="بحث سريع…" width={220} />
        <button style={{ position: 'relative', width: 38, height: 38, borderRadius: 9, border: '1px solid var(--border-strong)', background: 'var(--surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AdminIcon name="bell" size={18} color="var(--text-2)" />
          <span style={{ position: 'absolute', top: 8, insetInlineStart: 9, width: 7, height: 7, borderRadius: 99, background: 'var(--red)', border: '2px solid var(--surface)' }} />
        </button>
      </div>
    </header>
  );
}
