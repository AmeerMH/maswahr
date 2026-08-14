'use server';
/* ============================================================
   لوحة المعرض — Server Actions (الطفرات / mutations)
   كل تعديل يمرّ من هنا: قبول/رفض طلب، حفظ سيارة، تغيير حالة، الردّ على تقييم،
   نقل حالة الحجز في التقويم. كلها محميّة بـ requireRole('owner') ومقيّدة بمعرض
   المالك الموقّع. بعد كل تعديل نُحدّث مسار /owner ليُعاد قراءة البيانات.
   ============================================================ */
import { revalidatePath } from 'next/cache';
import { requireRole } from '@/lib/auth';
import { getAgencyById } from '@/lib/data/agencies';
import { getCar, upsertCar, setCarStatus, type CarInput } from '@/lib/data/cars';
import { getBooking, setBookingStatus } from '@/lib/data/bookings';
import { listReviews, replyReview } from '@/lib/data/reviews';
import type { BookingStatus } from '@/lib/types';

/** Resolve the owner's agencyId (dev falls back to the demo معرض). */
async function ownerAgencyId(): Promise<string> {
  const user = await requireRole('owner');
  return user.agencyId ?? 'elite';
}

/** Guard: a booking must belong to the signed-in owner's agency. */
async function assertOwnsBooking(id: string, agencyId: string) {
  const b = await getBooking(id);
  if (!b || b.agency.id !== agencyId) throw new Error('NOT_FOUND');
  return b;
}

// ---------- الطلبات: قبول / رفض ----------

/** Accept a request → confirmed booking. Returns the new booking number. */
export async function acceptRequest(id: string): Promise<{ ok: true; bookingNo: string }> {
  const agencyId = await ownerAgencyId();
  await assertOwnsBooking(id, agencyId);
  const updated = await setBookingStatus(id, 'confirmed');
  revalidatePath('/owner/requests');
  revalidatePath('/owner/calendar');
  return { ok: true, bookingNo: updated.id };
}

/** Reject a request with a reason (kept on the booking note). */
export async function rejectRequest(id: string, reason: string): Promise<{ ok: true }> {
  const agencyId = await ownerAgencyId();
  await assertOwnsBooking(id, agencyId);
  await setBookingStatus(id, 'cancelled', reason);
  revalidatePath('/owner/requests');
  return { ok: true };
}

// ---------- التقويم: نقل حالة الحجز ----------

/** Move a booking through its lifecycle (confirm handover, register return). */
export async function moveBooking(id: string, status: BookingStatus): Promise<{ ok: true }> {
  const agencyId = await ownerAgencyId();
  await assertOwnsBooking(id, agencyId);
  await setBookingStatus(id, status);
  revalidatePath('/owner/calendar');
  return { ok: true };
}

// ---------- السيارات: حفظ / حالة ----------

/** Add or edit a car. agencyId is forced to the owner's — never trusted from input. */
export async function saveCar(input: Omit<CarInput, 'agencyId'>): Promise<{ ok: true; id: string }> {
  const agencyId = await ownerAgencyId();
  // On edit, make sure the car really belongs to this agency.
  if (input.id) {
    const existing = await getCar(input.id);
    if (!existing || existing.agencyId !== agencyId) throw new Error('NOT_FOUND');
  }
  const car = await upsertCar({ ...input, agencyId });
  revalidatePath('/owner/cars');
  revalidatePath('/owner/calendar');
  return { ok: true, id: car.id };
}

/** Flip a car's availability (fleet toggle / maintenance). */
export async function setCarAvailability(id: string, available: boolean): Promise<{ ok: true }> {
  const agencyId = await ownerAgencyId();
  const existing = await getCar(id);
  if (!existing || existing.agencyId !== agencyId) throw new Error('NOT_FOUND');
  await setCarStatus(id, available);
  revalidatePath('/owner/cars');
  return { ok: true };
}

// ---------- التقييمات: الردّ ----------

/** Reply to one of the agency's reviews. Verifies ownership first. */
export async function postReviewReply(id: string, text: string): Promise<{ ok: true }> {
  const agencyId = await ownerAgencyId();
  const mine = await listReviews(agencyId);
  if (!mine.some((r) => r.id === id)) throw new Error('NOT_FOUND');
  await replyReview(id, text.trim());
  revalidatePath('/owner/reviews');
  return { ok: true };
}
