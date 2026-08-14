/* ============================================================
   App-level domain types for the web app.
   These are the CLEAN objects the data layer returns: Prisma rows are
   mapped to these (JSON string columns already parsed into @maswahr/core
   shapes). Keep these in sync with prisma/schema.prisma and docs/SPEC.md.
   ============================================================ */

import type { Agency, Car, Currency } from '@maswahr/core';

/** The lifecycle of a booking, from request to closed trip. */
export type BookingStatus = 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';

/** A rental request / confirmed booking, with the car & agency resolved and
 *  the money fields computed by @maswahr/core (bookingCosts). */
export type Booking = {
  id: string;
  car: Car;
  agency: Agency;
  customerName: string;
  customerPhone: string;
  status: BookingStatus;
  pickupAt: string;            // ISO datetime
  returnAt: string;            // ISO datetime
  pickupMode: 'branch' | 'delivery';
  extras: { id: string; qty: number }[];
  rental: number;
  extrasTotal: number;
  deliveryFee: number;
  serviceFee: number;          // platform commission
  total: number;
  deposit: number;             // paid online now
  currency: Currency;
  note?: string;
  createdAt: string;           // ISO datetime
};

/** A customer review row (flat — the carId/agencyId stay as ids here). */
export type ReviewRow = {
  id: string;
  carId: string;
  agencyId: string;
  customerName: string;
  rating: number;
  text: string;
  reply?: string;
  createdAt: string;
};

/** A dispute escalated to the platform admin to resolve. */
export type Dispute = {
  id: string;
  bookingId?: string;
  agencyId: string;
  customerName: string;
  reason: string;
  status: 'open' | 'review' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  amount: number;
  summary: string;
  resolution?: string;
  createdAt: string;
};

/** A new agency awaiting admin approval (the verification queue). */
export type VerificationRequest = {
  id: string;
  agencyName: string;
  city: string;
  owner: string;
  phone: string;
  cars: number;
  note?: string;
  docs: { k: string; ok: boolean }[];
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
};

/** One chat message on a booking, between the customer and the agency. */
export type ChatMessage = {
  id: string;
  bookingId: string;
  sender: 'customer' | 'agency';
  text: string;
  createdAt: string;
};
