/* ============================================================
   Bookings data access (server-only) — the customer request flow and the
   owner inbox. createBooking computes ALL money via @maswahr/core
   (computePrice for the rental over the chosen duration, EXTRAS for the
   add-ons, then bookingCosts for fee/total/deposit). Never hand-roll fees.
   ============================================================ */
import 'server-only';

import { db } from '../db';
import { mapBooking } from './_map';
import { computePrice, bookingCosts, EXTRAS } from '@maswahr/core';
import type { Booking, BookingStatus } from '../types';

const join = { car: true, agency: true } as const;

/** Inbox/list filters: by agency (owner), by customer (trips), by status. */
export type ListBookingsOpts = {
  agencyId?: string;
  customerId?: string;
  status?: BookingStatus;
};

export async function listBookings(opts: ListBookingsOpts = {}): Promise<Booking[]> {
  const rows = await db.booking.findMany({
    where: {
      agencyId: opts.agencyId,
      customerId: opts.customerId,
      status: opts.status,
    },
    include: join,
    orderBy: { createdAt: 'desc' },
  });
  return rows.map(mapBooking);
}

export async function getBooking(id: string): Promise<Booking | null> {
  const row = await db.booking.findUnique({ where: { id }, include: join });
  return row ? mapBooking(row) : null;
}

/** Whole-hours between two ISO datetimes (rounded up; minimum 1). */
function hoursBetween(fromIso: string, toIso: string): number {
  const ms = new Date(toIso).getTime() - new Date(fromIso).getTime();
  return Math.max(1, Math.ceil(ms / 3_600_000));
}

/** Duration in days (rounded up) — extras priced "per day" use this. */
function daysBetween(fromIso: string, toIso: string): number {
  const ms = new Date(toIso).getTime() - new Date(fromIso).getTime();
  return Math.max(1, Math.ceil(ms / 86_400_000));
}

/** Sum the chosen extras for the trip (per-day extras x days, per-trip once). */
function extrasTotalFor(extras: { id: string; qty: number }[], days: number): number {
  let total = 0;
  for (const e of extras) {
    const def = EXTRAS.find((x) => x.id === e.id);
    if (!def) continue;
    const qty = Math.max(1, e.qty || 1);
    total += def.per === 'day' ? def.price * qty * days : def.price * qty;
  }
  return total;
}

/** What the customer's booking form sends. Money is computed here, not trusted. */
export type CreateBookingInput = {
  carId: string;
  customerId?: string;
  customerName: string;
  customerPhone: string;
  pickupAt: string;            // ISO
  returnAt: string;            // ISO
  pickupMode?: 'branch' | 'delivery';
  extras?: { id: string; qty: number }[];
  deliveryFee?: number;        // agency-set door delivery fee
  note?: string;
};

/** Create a booking request (status: pending). Computes rental via the
 *  cheapest-combo pricing engine, then the fee/total/deposit split. */
export async function createBooking(input: CreateBookingInput): Promise<Booking> {
  const car = await db.car.findUnique({ where: { id: input.carId }, include: { agency: true } });
  if (!car) throw new Error('Car not found');

  const rates = JSON.parse(car.rates);
  const hours = hoursBetween(input.pickupAt, input.returnAt);
  const days = daysBetween(input.pickupAt, input.returnAt);

  const priced = computePrice(rates, hours);
  if (!priced) throw new Error('Car has no usable pricing for this duration');

  const extras = input.extras ?? [];
  const extrasTotal = extrasTotalFor(extras, days);
  const delivery = input.pickupMode === 'delivery' ? Math.max(0, input.deliveryFee ?? 0) : 0;

  const costs = bookingCosts({ rental: priced.total, extras: extrasTotal, delivery });

  const row = await db.booking.create({
    data: {
      id: `B-${Date.now().toString().slice(-7)}`,
      carId: car.id,
      agencyId: car.agencyId,
      customerId: input.customerId,
      customerName: input.customerName,
      customerPhone: input.customerPhone,
      status: 'pending',
      pickupAt: new Date(input.pickupAt),
      returnAt: new Date(input.returnAt),
      pickupMode: input.pickupMode ?? 'branch',
      extras: JSON.stringify(extras),
      rental: costs.rental,
      extrasTotal: costs.extras,
      deliveryFee: costs.delivery,
      serviceFee: costs.serviceFee,
      total: costs.total,
      deposit: costs.deposit,
      currency: car.agency.currency,
      note: input.note,
    },
    include: join,
  });
  return mapBooking(row);
}

/** Owner/admin transition: accept (confirmed), start (active), close
 *  (completed) or reject/cancel (cancelled, optional reason kept in note). */
export async function setBookingStatus(
  id: string,
  status: BookingStatus,
  reason?: string,
): Promise<Booking> {
  const row = await db.booking.update({
    where: { id },
    data: { status, ...(reason ? { note: reason } : {}) },
    include: join,
  });
  return mapBooking(row);
}
