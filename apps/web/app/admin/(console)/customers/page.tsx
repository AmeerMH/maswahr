/* ============================================================
   مشوار · كونسول الإدارة — العملاء.
   Server Component: يقرأ listCustomers() (إحصاءات مشتقّة لكل عميل) ويحسب
   مؤشّرات عامّة، ثم يمرّر القائمة لجدول تفاعلي (بحث/توثيق/إبلاغ).
   عربي فقط، RTL.
   ============================================================ */
import { listCustomers } from '@/lib/data/customers';
import Kpi from '@/components/admin/Kpi';
import CustomersTable from '@/components/admin/customers/CustomersTable';

export default async function CustomersPage() {
  const customers = await listCustomers();

  const verified = customers.filter((c) => c.verified).length;
  const verifiedPct = customers.length ? Math.round((verified / customers.length) * 100) : 0;
  const totalTrips = customers.reduce((s, c) => s + c.trips, 0);
  const avgTrips = customers.length ? (totalTrips / customers.length).toFixed(1) : '0';

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <Kpi icon="users" tint="#2457D6" label="إجمالي العملاء" value={customers.length} sub="على المنصّة" />
        <Kpi icon="badge-check" tint="#16A34A" label="موثّقون" value={verified} sub={`${verifiedPct}% من العملاء`} />
        <Kpi icon="receipt" tint="#7C3AED" label="متوسط الرحلات" value={avgTrips} sub="لكل عميل" />
        <Kpi icon="flag" tint="#DC2626" label="حسابات للمراجعة" value={0} sub="بحاجة مراجعة" />
      </div>
      <CustomersTable customers={customers} />
    </div>
  );
}
