/* ============================================================
   السيارات — صفحة الأسطول (خادم)
   تقرأ سيارات المعرض وتشتقّ السيارات «المؤجّرة» حاليًا من الحجوزات النشطة،
   ثمّ تمرّرها لجدول العميل (فلترة/بحث/تعديل/تبديل حالة).
   ============================================================ */
import { ownerContext } from '../owner';
import { listCars } from '@/lib/data/cars';
import { listBookings } from '@/lib/data/bookings';
import { FleetTable } from '@/components/owner/cars/FleetTable';

export default async function CarsPage() {
  const { agency } = await ownerContext();
  const [cars, bookings] = await Promise.all([
    listCars({ agencyId: agency.id }),
    listBookings({ agencyId: agency.id }),
  ]);
  // سيارة «مؤجّرة» إن كان لها حجز نشط أو مؤكّد جارٍ.
  const rentedIds = [...new Set(bookings.filter((b) => b.status === 'active' || b.status === 'confirmed').map((b) => b.car.id))];

  return <FleetTable cars={cars} rentedIds={rentedIds} />;
}
