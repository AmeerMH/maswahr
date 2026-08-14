/* ============================================================
   مشوار · كونسول الإدارة — التخطيط (شريط جانبي داكن + شريط علوي).
   Server Component: يحرس الوصول للمشرفين فقط (currentUser → role admin)،
   ويجلب أعداد الشارات الحيّة (طلبات الاعتماد/النزاعات) من platformOverview.
   موجود داخل مجموعة (console) حتى تبقى صفحة /admin/login خارج الحارس
   (لتفادي حلقة تحويل لا نهائية). عربي فقط، RTL (يرثها من الجذر).
   ============================================================ */
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
import { platformOverview } from '@/lib/data/metrics';
import { ToastProvider } from '@/components/ui';
import Sidebar from '@/components/admin/Sidebar';
import Topbar from '@/components/admin/Topbar';

export default async function AdminConsoleLayout({ children }: { children: React.ReactNode }) {
  // حارس الدخول: المشرف فقط. غير ذلك → صفحة دخول المشرف.
  const user = await currentUser();
  if (!user || user.role !== 'admin') redirect('/admin/login');

  // أعداد الشارات الحيّة للشريط الجانبي
  const overview = await platformOverview();

  return (
    <ToastProvider>
      {/* row-reverse يضع الشريط الجانبي يمينًا في الـ RTL، كما في التصميم */}
      <div style={{ display: 'flex', flexDirection: 'row-reverse', minHeight: '100vh', background: 'var(--bg)' }}>
        <Sidebar verifyCount={overview.verifications.pending} disputeCount={overview.disputes.open} />
        <main style={{ flex: 1, minWidth: 0 }}>
          <Topbar />
          {children}
        </main>
      </div>
    </ToastProvider>
  );
}
