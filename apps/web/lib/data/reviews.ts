/* ============================================================
   Reviews data access (server-only).
   listReviews(agencyId?) for the owner "Reviews" page and car detail;
   createReview for the customer "Write review"; replyReview for the owner.
   ============================================================ */
import 'server-only';

import { db } from '../db';
import { mapReview } from './_map';
import type { ReviewRow } from '../types';

/** Reviews, optionally scoped to one agency (newest first). */
export async function listReviews(agencyId?: string): Promise<ReviewRow[]> {
  const rows = await db.review.findMany({
    where: agencyId ? { agencyId } : undefined,
    orderBy: { createdAt: 'desc' },
  });
  return rows.map(mapReview);
}

/** A customer leaves a review on a car (agencyId derived from the car). */
export async function createReview(input: {
  carId: string;
  customerName: string;
  rating: number;
  text: string;
}): Promise<ReviewRow> {
  const car = await db.car.findUnique({ where: { id: input.carId }, select: { agencyId: true } });
  if (!car) throw new Error('Car not found');
  const row = await db.review.create({
    data: {
      carId: input.carId,
      agencyId: car.agencyId,
      customerName: input.customerName,
      rating: Math.max(1, Math.min(5, Math.round(input.rating))),
      text: input.text,
    },
  });
  return mapReview(row);
}

/** The agency replies to a review. */
export async function replyReview(id: string, text: string): Promise<ReviewRow> {
  const row = await db.review.update({ where: { id }, data: { reply: text } });
  return mapReview(row);
}
