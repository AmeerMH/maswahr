/* ============================================================
   Dashboard metrics (server-only) — KPI numbers for the owner dashboard
   and the admin overview. Computed from live DB aggregates (bookings,
   cars, reviews) plus the stored agency gmv/trips. The charts in the UI
   are hand-rolled SVG; this just feeds them numbers.
   ============================================================ */
import 'server-only';

import { db } from '../db';
import { getAgencyById } from './agencies';
import type { BookingStatus } from '../types';
import type { Currency } from '@maswahr/core';
import { CITY_BY_ID } from '@maswahr/core';

/** KPI bundle for ONE agency's dashboard. */
export type AgencyDashboard = {
  agencyId: string;
  currency: Currency;
  revenue: number;            // sum of completed/active/confirmed booking totals
  serviceFees: number;        // platform commission we charged this agency
  bookings: number;           // total bookings on record
  active: number;             // currently active trips
  pending: number;            // requests awaiting the owner
  rating: number;             // agency rating
  reviews: number;            // review count
  fleet: { total: number; available: number; rented: number };
  byStatus: Record<BookingStatus, number>;
  revenueByMonth: { m: string; v: number }[];   // last months, agency currency (k-less, raw)
  topCars: { id: string; name: string; trips: number; revenue: number }[];
};

const STATUSES: BookingStatus[] = ['pending', 'confirmed', 'active', 'completed', 'cancelled'];

export async function agencyDashboard(agencyId: string): Promise<AgencyDashboard> {
  const agency = await getAgencyById(agencyId);
  if (!agency) throw new Error('Agency not found');

  const [bookings, cars] = await Promise.all([
    db.booking.findMany({ where: { agencyId }, include: { car: true } }),
    db.car.findMany({ where: { agencyId } }),
  ]);

  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0])) as Record<BookingStatus, number>;
  let revenue = 0;
  let serviceFees = 0;
  const earning: BookingStatus[] = ['confirmed', 'active', 'completed'];
  for (const b of bookings) {
    byStatus[b.status as BookingStatus] = (byStatus[b.status as BookingStatus] ?? 0) + 1;
    if (earning.includes(b.status as BookingStatus)) {
      revenue += b.total;
      serviceFees += b.serviceFee;
    }
  }

  // Revenue grouped by calendar month label (last 6 distinct months present).
  const monthFmt = new Intl.DateTimeFormat('ar', { month: 'short' });
  const monthMap = new Map<string, number>();
  for (const b of bookings) {
    if (!earning.includes(b.status as BookingStatus)) continue;
    const key = monthFmt.format(b.pickupAt);
    monthMap.set(key, (monthMap.get(key) ?? 0) + b.total);
  }
  const revenueByMonth = [...monthMap.entries()].map(([m, v]) => ({ m, v }));

  // Top cars by trips (then revenue) — small leaderboard for the dashboard.
  const carAgg = new Map<string, { name: string; trips: number; revenue: number }>();
  for (const c of cars) carAgg.set(c.id, { name: c.nameAr, trips: c.trips, revenue: 0 });
  for (const b of bookings) {
    if (!earning.includes(b.status as BookingStatus)) continue;
    const row = carAgg.get(b.carId);
    if (row) row.revenue += b.total;
  }
  const topCars = [...carAgg.entries()]
    .map(([id, v]) => ({ id, ...v }))
    .sort((a, b) => b.trips - a.trips || b.revenue - a.revenue)
    .slice(0, 5);

  const available = cars.filter((c) => c.available).length;
  return {
    agencyId,
    currency: agency.currency,
    revenue,
    serviceFees,
    bookings: bookings.length,
    active: byStatus.active,
    pending: byStatus.pending,
    rating: agency.rating,
    reviews: agency.reviews,
    fleet: { total: cars.length, available, rented: cars.length - available },
    byStatus,
    revenueByMonth,
    topCars,
  };
}

/** Platform-wide KPIs for the admin overview. */
export type PlatformOverview = {
  gmv: number;                 // gross merchandise value (sum of agency gmv)
  serviceFees: number;         // total platform commission earned
  agencies: { total: number; active: number; suspended: number };
  cars: number;
  bookings: { total: number } & Record<BookingStatus, number>;
  customers: number;
  disputes: { open: number; total: number };
  verifications: { pending: number };
  citySplit: { city: string; count: number }[];   // bookings per agency city
};

export async function platformOverview(): Promise<PlatformOverview> {
  const [agencies, carCount, bookings, customers, disputes, verifPending] = await Promise.all([
    db.agency.findMany(),
    db.car.count(),
    db.booking.findMany({ include: { agency: { select: { city: true } } } }),
    db.user.count({ where: { role: 'customer' } }),
    db.dispute.findMany({ select: { status: true } }),
    db.verificationRequest.count({ where: { status: 'pending' } }),
  ]);

  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0])) as Record<BookingStatus, number>;
  let serviceFees = 0;
  const cityMap = new Map<string, number>();
  const earning: BookingStatus[] = ['confirmed', 'active', 'completed'];
  for (const b of bookings) {
    byStatus[b.status as BookingStatus] = (byStatus[b.status as BookingStatus] ?? 0) + 1;
    if (earning.includes(b.status as BookingStatus)) serviceFees += b.serviceFee;
    // Agencies store the city id ('amman'); the admin chart wants the Arabic
    // label ('عمّان') so its color map + legend match the design.
    const city = CITY_BY_ID[b.agency.city]?.ar ?? b.agency.city;
    cityMap.set(city, (cityMap.get(city) ?? 0) + 1);
  }

  return {
    gmv: agencies.reduce((s, a) => s + a.gmv, 0),
    serviceFees,
    agencies: {
      total: agencies.length,
      active: agencies.filter((a) => a.status === 'active').length,
      suspended: agencies.filter((a) => a.status === 'suspended').length,
    },
    cars: carCount,
    bookings: { total: bookings.length, ...byStatus },
    customers,
    disputes: {
      open: disputes.filter((d) => d.status !== 'resolved').length,
      total: disputes.length,
    },
    verifications: { pending: verifPending },
    citySplit: [...cityMap.entries()].map(([city, count]) => ({ city, count })).sort((a, b) => b.count - a.count),
  };
}
