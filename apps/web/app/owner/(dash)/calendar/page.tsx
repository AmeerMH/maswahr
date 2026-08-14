/* ============================================================
   التقويم — جدول الإشغال (خادم)
   يحوّل حجوزات المعرض إلى صفوف-لكل-سيارة + أشرطة-لكل-فترة، مع تعيين الحالة:
   confirmed→قادم · active→نشط (أو متأخر إن فات موعد التسليم) · completed→مُكتمل.
   ويضيف شريط صيانة مُهشّر للسيارات غير المتاحة بلا حجز جارٍ.
   ============================================================ */
import { ownerContext } from '../owner';
import { listCars } from '@/lib/data/cars';
import { listBookings } from '@/lib/data/bookings';
import { Calendar, type CalCar, type CalEntry } from '@/components/owner/calendar/Calendar';

const DAY = 86400000;

export default async function CalendarPage() {
  const { agency } = await ownerContext();
  const [cars, bookings] = await Promise.all([
    listCars({ agencyId: agency.id }),
    listBookings({ agencyId: agency.id }),
  ]);
  const now = Date.now();

  const calCars: CalCar[] = cars.map((c) => ({ id: c.id, name: c.name.ar, category: c.category }));

  // وقت عربي مختصر من ISO.
  const tFmt = new Intl.DateTimeFormat('ar-JO', { hour: 'numeric', minute: '2-digit' });
  const timeOf = (iso: string) => tFmt.format(new Date(iso));

  // حجوزات نشطة/قادمة/مكتملة فقط (لا نُظهر pending أو cancelled كأشرطة).
  const entries: CalEntry[] = [];
  for (const b of bookings) {
    if (b.status === 'pending' || b.status === 'cancelled') continue;
    const start = new Date(b.pickupAt).getTime();
    const end = new Date(b.returnAt).getTime();
    let status: CalEntry['status'];
    if (b.status === 'completed') status = 'done';
    else if (b.status === 'active') status = end < now ? 'late' : 'active';
    else status = 'upcoming'; // confirmed
    entries.push({
      id: b.id, carId: b.car.id, name: b.customerName, phone: b.customerPhone,
      start, end, status, pickT: timeOf(b.pickupAt), retT: timeOf(b.returnAt),
      receive: b.pickupMode, bookingStatus: b.status === 'active' ? 'active' : 'confirmed',
    });
  }

  // شريط صيانة للسيارات غير المتاحة بلا حجز جارٍ (يبدأ اليوم لأسبوع — تمثيلي).
  const busy = new Set(entries.filter((e) => e.status === 'active' || e.status === 'upcoming').map((e) => e.carId));
  for (const c of cars) {
    if (!c.available && !busy.has(c.id)) {
      entries.push({ id: `M-${c.id}`, carId: c.id, name: 'صيانة دورية', start: now - DAY, end: now + 6 * DAY, status: 'maint', maint: true });
    }
  }

  return <Calendar cars={calCars} entries={entries} todayMs={now} />;
}
