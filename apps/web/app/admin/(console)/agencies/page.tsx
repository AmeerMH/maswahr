/* ============================================================
   مشوار · كونسول الإدارة — المعارض.
   Server Component: يقرأ getAgencies() ويحسب مؤشّرات عامّة، ثم يمرّر
   القائمة لجدول تفاعلي (بحث/فلترة/تعليق/تفعيل). عربي فقط، RTL.
   ============================================================ */
import { getAgencies } from '@/lib/data/agencies';
import { currencyLabel } from '@maswahr/core';
import Kpi from '@/components/admin/Kpi';
import AgenciesTable from '@/components/admin/agencies/AgenciesTable';

export default async function AgenciesPage() {
  const agencies = await getAgencies();
  const cur = currencyLabel('JOD', 'ar');

  const totalCars = agencies.reduce((s, a) => s + a.carsCount, 0);
  const totalGmv = agencies.reduce((s, a) => s + a.gmv, 0);
  const avgRating = agencies.length ? agencies.reduce((s, a) => s + a.rating, 0) / agencies.length : 0;

  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 22 }}>
        <Kpi icon="store" tint="#2457D6" label="إجمالي المعارض" value={agencies.length} sub="على المنصّة" />
        <Kpi icon="car" tint="#7C3AED" label="سيارات مُدرجة" value={totalCars} sub="عبر كل المعارض" />
        <Kpi icon="wallet" tint="#16A34A" label="GMV تراكمي" value={(totalGmv / 1000).toFixed(1) + 'k'} cur={cur} sub="منذ الإطلاق" />
        <Kpi icon="star" tint="#D97706" label="متوسط التقييم" value={avgRating.toFixed(2)} sub="رضا العملاء" />
      </div>
      <AgenciesTable agencies={agencies} />
    </div>
  );
}
