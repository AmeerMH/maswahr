/* ============================================================
   مشوار · كونسول الإدارة — الحجوزات.
   Server Component: يقرأ listBookings() (كل المنصّة) ويحسب مؤشّرات من
   الأعداد الحقيقية، ثم يمرّرها لمتصفّح تفاعلي (فلترة + تصدير CSV).
   العمولة لكل حجز تظهر داخل الجدول (serviceFee). عربي فقط، RTL.
   ============================================================ */
import { listBookings } from '@/lib/data/bookings';
import Kpi from '@/components/admin/Kpi';
import BookingsBrowser from '@/components/admin/bookings/BookingsBrowser';

export default async function BookingsPage() {
  const bookings = await listBookings();

  const active = bookings.filter((b) => b.status === 'active').length;
  const completed = bookings.filter((b) => b.status === 'completed').length;
  const cancelled = bookings.filter((b) => b.status === 'cancelled').length;
  // نسبة الإلغاء من إجمالي الحجوزات
  const cancelRate = bookings.length ? ((cancelled / bookings.length) * 100).toFixed(1) + '%' : '0%';

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <Kpi icon="receipt" tint="#2457D6" label="إجمالي الحجوزات" value={bookings.length} sub="عبر المنصّة" />
        <Kpi icon="gauge" tint="#7C3AED" label="نشطة الآن" value={active} sub="سيارات بحوزة العملاء" />
        <Kpi icon="check-circle" tint="#16A34A" label="مكتملة" value={completed} sub="رحلة منتهية" />
        <Kpi icon="x-circle" tint="#DC2626" label="نسبة الإلغاء" value={cancelRate} sub="من الإجمالي" />
      </div>
      <BookingsBrowser bookings={bookings} />
    </div>
  );
}
