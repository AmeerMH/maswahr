/* ============================================================
   Row -> domain mappers (server-only).
   Prisma stores localized text as nameAr/nameEn and JSON-ish data as
   strings (rates / mileage / features / extras / docs). These helpers
   parse those back into clean @maswahr/core shapes so every caller in the
   data layer gets typed objects, never raw strings.
   ============================================================ */
import 'server-only';

import type {
  Agency, Car, Country, Currency, Gear, Fuel, CategoryId, Rates, Mileage, AgencyStatus,
} from '@maswahr/core';
import type { Booking, BookingStatus, Dispute, ReviewRow, VerificationRequest, ChatMessage } from '../types';
import type {
  Agency as PAgency, Car as PCar, Booking as PBooking, Review as PReview,
  Dispute as PDispute, VerificationRequest as PVerification, Message as PMessage,
} from '@prisma/client';

/** Safe JSON.parse with a fallback — DB strings should always be valid, but
 *  we never want a single bad row to crash a list query. */
function parseJson<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** Agency row -> core Agency. `carsCount` comes from a Prisma _count include
 *  when present (falls back to 0 for plain rows). */
export function mapAgency(a: PAgency & { _count?: { cars: number } }): Agency {
  return {
    id: a.id,
    name: { ar: a.nameAr, en: a.nameEn },
    handle: a.handle,
    city: a.city,
    country: a.country as Country,
    currency: a.currency as Currency,
    rating: a.rating,
    reviews: a.reviews,
    years: a.years,
    verified: a.verified,
    tint: a.tint,
    response: a.response,
    about: { ar: a.aboutAr, en: a.aboutEn },
    status: a.status as AgencyStatus,
    owner: a.owner,
    phone: a.phone,
    since: a.since,
    carsCount: a._count?.cars ?? 0,
    trips: a.trips,
    gmv: a.gmv,
  };
}

/** Car row -> core Car (parses features CSV + rates/mileage JSON). */
export function mapCar(c: PCar): Car {
  return {
    id: c.id,
    agencyId: c.agencyId,
    name: { ar: c.nameAr, en: c.nameEn },
    year: c.year,
    category: c.category as CategoryId,
    seats: c.seats,
    gear: c.gear as Gear,
    fuel: c.fuel as Fuel,
    available: c.available,
    rating: c.rating,
    trips: c.trips,
    features: c.features ? c.features.split(',').map((s) => s.trim()).filter(Boolean) : [],
    rates: parseJson<Rates>(c.rates, {
      hour: { enabled: false, price: 0 }, packages: [],
      day: { enabled: false, price: 0 }, week: { enabled: false, price: 0 }, month: { enabled: false, price: 0 },
    }),
    deposit: c.deposit,
    mileage: parseJson<Mileage>(c.mileage, { unlimited: true }),
  };
}

/** Booking row (with car + agency joined) -> domain Booking. */
export function mapBooking(b: PBooking & { car: PCar & { _count?: never }; agency: PAgency }): Booking {
  return {
    id: b.id,
    car: mapCar(b.car),
    agency: mapAgency(b.agency),
    customerName: b.customerName,
    customerPhone: b.customerPhone,
    status: b.status as BookingStatus,
    pickupAt: b.pickupAt.toISOString(),
    returnAt: b.returnAt.toISOString(),
    pickupMode: b.pickupMode as 'branch' | 'delivery',
    extras: parseJson<{ id: string; qty: number }[]>(b.extras, []),
    rental: b.rental,
    extrasTotal: b.extrasTotal,
    deliveryFee: b.deliveryFee,
    serviceFee: b.serviceFee,
    total: b.total,
    deposit: b.deposit,
    currency: b.currency as Currency,
    note: b.note ?? undefined,
    createdAt: b.createdAt.toISOString(),
  };
}

/** Review row -> ReviewRow domain type. */
export function mapReview(r: PReview): ReviewRow {
  return {
    id: r.id,
    carId: r.carId,
    agencyId: r.agencyId,
    customerName: r.customerName,
    rating: r.rating,
    text: r.text,
    reply: r.reply ?? undefined,
    createdAt: r.createdAt.toISOString(),
  };
}

/** Dispute row -> Dispute domain type. */
export function mapDispute(d: PDispute): Dispute {
  return {
    id: d.id,
    bookingId: d.bookingId ?? undefined,
    agencyId: d.agencyId,
    customerName: d.customerName,
    reason: d.reason,
    status: d.status as Dispute['status'],
    priority: d.priority as Dispute['priority'],
    amount: d.amount,
    summary: d.summary,
    resolution: d.resolution ?? undefined,
    createdAt: d.createdAt.toISOString(),
  };
}

/** VerificationRequest row -> domain type (parses docs JSON). */
export function mapVerification(v: PVerification): VerificationRequest {
  return {
    id: v.id,
    agencyName: v.agencyName,
    city: v.city,
    owner: v.owner,
    phone: v.phone,
    cars: v.cars,
    note: v.note ?? undefined,
    docs: parseJson<{ k: string; ok: boolean }[]>(v.docs, []),
    status: v.status as VerificationRequest['status'],
    createdAt: v.createdAt.toISOString(),
  };
}

/** Message row -> ChatMessage. */
export function mapMessage(m: PMessage): ChatMessage {
  return {
    id: m.id,
    bookingId: m.bookingId,
    sender: m.sender as 'customer' | 'agency',
    text: m.text,
    createdAt: m.createdAt.toISOString(),
  };
}
