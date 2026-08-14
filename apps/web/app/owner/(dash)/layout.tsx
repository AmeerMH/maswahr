/* ============================================================
   لوحة المعرض — الهيكل العام (خادم)
   شريط جانبي RTL + ترويسة + منطقة المحتوى. يقرأ معرض المالك الموقّع ويعدّ
   الطلبات الجديدة لشارة الشريط الجانبي. كل المنطقة عربية RTL على الثيم الفاتح.
   ============================================================ */
import { ToastProvider } from '@/components/ui';
import { listBookings } from '@/lib/data/bookings';
import { ownerContext } from './owner';
import Sidebar from '@/components/owner/Sidebar';
import Topbar from '@/components/owner/Topbar';
import { CITY_BY_ID } from '@maswahr/core';

export default async function OwnerLayout({ children }: { children: React.ReactNode }) {
  const { agency } = await ownerContext();
  // شارة "الطلبات": عدد الطلبات بانتظار الردّ (pending).
  const pending = await listBookings({ agencyId: agency.id, status: 'pending' });
  const city = CITY_BY_ID[agency.city]?.ar ?? agency.city;

  return (
    <ToastProvider>
      {/* row-reverse: الشريط الجانبي على يمين الشاشة (بداية RTL) */}
      <div style={{ display: 'flex', flexDirection: 'row-reverse', minHeight: '100vh', background: 'var(--bg)' }}>
        <Sidebar agencyName={agency.name.ar} city={city} pendingCount={pending.length} />
        <main style={{ flex: 1, minWidth: 0 }}>
          <Topbar handle={agency.handle} />
          {children}
        </main>
      </div>
    </ToastProvider>
  );
}
