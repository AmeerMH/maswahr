/* ============================================================
   مشوار · كونسول الإدارة — طلبات الاعتماد (الصفحة).
   Server Component: يقرأ listVerifications() ويمرّر الطلبات المعلّقة
   فقط إلى كونسول الماستر-ديتيل التفاعلي. عربي فقط، RTL.
   ============================================================ */
import { listVerifications } from '@/lib/data/verification';
import VerificationConsole from '@/components/admin/verification/VerificationConsole';

export default async function VerificationPage() {
  const all = await listVerifications();
  // قائمة الانتظار = المعلّقة فقط
  const pending = all.filter((v) => v.status === 'pending');
  return <VerificationConsole initial={pending} />;
}
