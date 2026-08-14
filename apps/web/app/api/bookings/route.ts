/* ============================================================
   REST: bookings.
     POST  /api/bookings        → create a booking request (customer)
     PATCH /api/bookings        → change a booking's status (owner/admin)
   Money is computed server-side in the data layer; the client cannot set it.
   Light hand-written validation; always returns JSON.
   ============================================================ */

import { NextResponse } from 'next/server';
import { createBooking, setBookingStatus } from '@/lib/data/bookings';
import type { BookingStatus } from '@/lib/types';

const STATUSES: BookingStatus[] = ['pending', 'confirmed', 'active', 'completed', 'cancelled'];

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });

  // Required fields for a booking request.
  const missing = ['carId', 'customerName', 'customerPhone', 'pickupAt', 'returnAt'].filter((k) => !body[k]);
  if (missing.length) {
    return NextResponse.json({ error: `Missing fields: ${missing.join(', ')}` }, { status: 400 });
  }
  if (new Date(body.returnAt).getTime() <= new Date(body.pickupAt).getTime()) {
    return NextResponse.json({ error: 'returnAt must be after pickupAt' }, { status: 400 });
  }

  try {
    const booking = await createBooking({
      carId: body.carId,
      customerId: body.customerId,
      customerName: body.customerName,
      customerPhone: body.customerPhone,
      pickupAt: body.pickupAt,
      returnAt: body.returnAt,
      pickupMode: body.pickupMode === 'delivery' ? 'delivery' : 'branch',
      extras: Array.isArray(body.extras) ? body.extras : [],
      deliveryFee: typeof body.deliveryFee === 'number' ? body.deliveryFee : undefined,
      note: body.note,
    });
    return NextResponse.json(booking, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body?.id || !body?.status) {
    return NextResponse.json({ error: 'id and status are required' }, { status: 400 });
  }
  if (!STATUSES.includes(body.status)) {
    return NextResponse.json({ error: `status must be one of ${STATUSES.join(', ')}` }, { status: 400 });
  }
  try {
    const booking = await setBookingStatus(body.id, body.status, body.reason);
    return NextResponse.json(booking);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
