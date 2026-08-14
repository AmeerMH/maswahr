'use server';
/* ============================================================
   مشوار · Customer — server actions (mutations).
   Thin wrappers over the data layer so client screens can cancel a
   booking, send a chat message, or post a review without their own API
   calls. Each revalidates the affected route so the UI reflects reality.
   ============================================================ */
import { revalidatePath } from 'next/cache';
import { setBookingStatus } from '@/lib/data/bookings';
import { sendMessage } from '@/lib/data/messages';
import { createReview } from '@/lib/data/reviews';

/** Cancel a booking (customer-initiated). */
export async function cancelBookingAction(id: string): Promise<void> {
  await setBookingStatus(id, 'cancelled', 'تم الإلغاء من قبل العميل');
  revalidatePath(`/app/trips/${id}`);
  revalidatePath('/app/trips');
}

/** Append a customer message to a booking thread. Returns the saved row. */
export async function sendMessageAction(bookingId: string, text: string) {
  const msg = await sendMessage({ bookingId, sender: 'customer', text });
  revalidatePath(`/app/trips/${bookingId}/chat`);
  return msg;
}

/** Post a review for the trip's car, and mark the booking as reviewed. */
export async function submitReviewAction(input: {
  bookingId: string; carId: string; customerName: string; rating: number; text: string;
}): Promise<void> {
  await createReview({ carId: input.carId, customerName: input.customerName, rating: input.rating, text: input.text });
  revalidatePath(`/app/trips/${input.bookingId}`);
  revalidatePath('/app/trips');
}
