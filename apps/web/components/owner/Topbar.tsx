'use client';
/* ============================================================
   لوحة المعرض — الترويسة العلوية
   عنوان الصفحة + وصف، زرّ معاينة الصفحة العامة، وجرس الإشعارات.
   العنوان يُشتقّ من المسار الحالي حتى تبقى الترويسة في الـ layout (خادم→عميل).
   ============================================================ */
import { usePathname } from 'next/navigation';
import { Button, Icon } from '@/components/ui';

// عنوان/وصف كل صفحة
const META: Record<string, { t: string; s: string }> = {
  '/owner/dashboard': { t: 'لوحة التحكم', s: 'نظرة عامة على معرضك' },
  '/owner/cars': { t: 'السيارات', s: 'أضف وأدِر أسطول سياراتك' },
  '/owner/requests': { t: 'الطلبات', s: 'طلبات التأجير الواردة' },
  '/owner/calendar': { t: 'التقويم', s: 'مواعيد الاستلام والتسليم' },
  '/owner/page': { t: 'صفحتي العامة', s: 'الصفحة التي يراها العملاء' },
  '/owner/reviews': { t: 'التقييمات', s: 'آراء العملاء' },
  '/owner/settings': { t: 'الإعدادات', s: 'إعدادات الحساب والمعرض' },
};

export default function Topbar({ handle }: { handle: string }) {
  const path = usePathname();
  // أطول مفتاح مطابق كبادئة (لتغطية المسارات الفرعية).
  const key = Object.keys(META).filter((k) => path.startsWith(k)).sort((a, b) => b.length - a.length)[0] ?? '/owner/dashboard';
  const meta = META[key];

  return (
    <header style={{
      height: 64, flexShrink: 0, background: 'var(--surface)', borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px',
      position: 'sticky', top: 0, zIndex: 10,
    }}>
      <div>
        <h1 style={{ fontSize: 19, fontWeight: 700, color: 'var(--text)', margin: 0 }}>{meta.t}</h1>
        <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 1 }}>{meta.s}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Button variant="secondary" icon="external" size="sm" onClick={() => window.open(`/a/${handle}`, '_blank')}>معاينة صفحتي</Button>
        <button style={{ position: 'relative', width: 38, height: 38, borderRadius: 9, border: '1px solid var(--border-strong)', background: 'var(--surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }} aria-label="الإشعارات">
          <Icon name="bell" size={18} color="var(--text-2)" />
          <span style={{ position: 'absolute', top: 8, insetInlineStart: 9, width: 7, height: 7, borderRadius: 99, background: 'var(--red)', border: '2px solid var(--surface)' }} />
        </button>
      </div>
    </header>
  );
}
