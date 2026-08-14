/* ============================================================
   Database seed — runs via `pnpm db:seed`.
   Sources of truth:
     • @maswahr/core  → AGENCIES, CARS, REVIEWS, bookingCosts (canonical
       agencies/cars/reviews + the money engine).
     • docs/design-reference/project/admin/data.jsx → the platform demo data
       (TXNS, DISPUTES, VERIF_QUEUE, CUSTOMERS) ported into the arrays below.
   JSON-ish columns (rates / mileage / features / extras / docs) are encoded
   on write; the data layer parses them back. Demo logins: one owner per
   agency (owner@<handle> / "mishwar") and one admin (admin@mishwar.app).
   ============================================================ */

import { PrismaClient } from '@prisma/client';
import { AGENCIES, CARS, REVIEWS, bookingCosts, AGENCY_BY_ID } from '@maswahr/core';
import { hashPassword } from '../lib/password';

const db = new PrismaClient();

// Shared demo password for every owner/admin login.
const DEMO_PASSWORD = 'mishwar';

// ----- Ported from admin/data.jsx (kept verbatim where it matters) -----

/** Map an admin Arabic agency name -> core agency id (admin uses short names). */
const AGENCY_NAME_TO_ID: Record<string, string> = {
  'معرض النخبة': 'elite',
  'رويال كار': 'royal',
  'سيارات المدينة': 'medina',
  'درايف لاين': 'driveline',
  'الوسام رينت كار': 'wisam',
  'سبيد كار': 'speed',
};

// أحدث الحجوزات على المنصّة (TXNS): id, customer, agency, car name, total, fee, status.
const TXNS = [
  { id: 'B-1184', cust: 'وسيم خوري', custPhone: '079 111 0184', agency: 'معرض النخبة', car: 'هيونداي توسان', amount: 144, fee: 9, status: 'confirmed' },
  { id: 'B-1183', cust: 'سلمى حدّاد', custPhone: '079 884 2210', agency: 'معرض النخبة', car: 'هيونداي أكسنت', amount: 66, fee: 4, status: 'active' },
  { id: 'B-1182', cust: 'أحمد الزعبي', custPhone: '077 612 9043', agency: 'رويال كار', car: 'تسلا موديل 3', amount: 330, fee: 20, status: 'active' },
  { id: 'B-1181', cust: 'نور القاسم', custPhone: '079 145 8890', agency: 'سيارات المدينة', car: 'تويوتا راف4', amount: 780, fee: 46, status: 'confirmed' },
  { id: 'B-1180', cust: 'رامي درويش', custPhone: '077 902 1145', agency: 'درايف لاين', car: 'MG ZS كهربائية', amount: 240, fee: 14, status: 'completed' },
  { id: 'B-1179', cust: 'هبة الشمري', custPhone: '078 330 5567', agency: 'سبيد كار', car: 'كيا سيراتو', amount: 78, fee: 5, status: 'cancelled' },
  // Fresh incoming requests so the owner inbox has a "pending" to accept,
  // covering all five statuses the SPEC asks for. One for the demo `elite`
  // owner (so /owner/requests lands populated) and one for `medina`.
  { id: 'B-1185', cust: 'نور القاسم', custPhone: '079 145 8890', agency: 'سيارات المدينة', car: 'تويوتا راف4', amount: 540, fee: 32, status: 'pending' },
  { id: 'B-1186', cust: 'ليث ناصر', custPhone: '078 220 7781', agency: 'معرض النخبة', car: 'تويوتا كورولا', amount: 96, fee: 6, status: 'pending' },
] as const;

// النزاعات (DISPUTES): keyed to a booking, with a short message thread.
const DISPUTES = [
  { id: 'D-3042', status: 'open', priority: 'high', reason: 'خلاف على رسوم تأمين', cust: 'سلمى حدّاد', agency: 'معرض النخبة', booking: 'B-1183', amount: 75,
    summary: 'العميلة تطالب باسترداد عربون التأمين (75 د.أ) بحجة أن السيارة سُلّمت بحالة جيدة، بينما يدّعي المعرض وجود خدش جديد.',
    msgs: [
      { who: 'customer', t: 'السيارة رجعت نظيفة وما في أي ضرر، بدي العربون كامل.' },
      { who: 'agency', t: 'في خدش على الباب الخلفي الأيسر، عندنا صور قبل وبعد.' },
    ] },
  { id: 'D-3041', status: 'open', priority: 'medium', reason: 'تأخّر في التسليم', cust: 'أحمد الزعبي', agency: 'رويال كار', booking: 'B-1182', amount: 110,
    summary: 'العميل يطلب تعويضًا عن تأخّر تسليم السيارة 3 ساعات عن الموعد المتفق عليه.',
    msgs: [
      { who: 'customer', t: 'انتظرت 3 ساعات بالمطار، ضيّعت موعد مهم.' },
      { who: 'agency', t: 'كان في زحمة، اعتذرنا وقتها.' },
    ] },
  { id: 'D-3038', status: 'review', priority: 'low', reason: 'جودة السيارة', cust: 'ليث ناصر', agency: 'الوسام رينت كار', booking: undefined, amount: 40,
    summary: 'العميل يشكو من عدم نظافة السيارة عند الاستلام ويطلب خصمًا جزئيًا.',
    msgs: [{ who: 'customer', t: 'السيارة كانت بحاجة تنظيف داخلي.' }] },
  { id: 'D-3030', status: 'resolved', priority: 'medium', reason: 'إلغاء حجز', cust: 'نور القاسم', agency: 'سيارات المدينة', booking: undefined, amount: 124,
    summary: 'نزاع على استرداد عربون بعد إلغاء الحجز. تمّت التسوية باسترداد 50%.',
    resolution: 'تمّت التسوية وديًا: استرداد 62 د.أ للعميلة وخصم 62 د.أ رسوم إلغاء للمعرض.',
    msgs: [] },
] as const;

// طلبات الاعتماد المعلّقة (VERIF_QUEUE).
const VERIF_QUEUE = [
  { id: 'V-118', name: 'كابيتال موتورز', city: 'عمّان', owner: 'وسيم القاضي', phone: '079 220 7781', cars: 14,
    docs: [{ k: 'السجل التجاري', ok: true }, { k: 'رخصة تأجير المركبات', ok: true }, { k: 'هوية المالك', ok: true }, { k: 'إثبات ملكية الأسطول', ok: false }],
    note: 'معرض قائم منذ 2018، أسطول حديث في الدوار السابع.' },
  { id: 'V-117', name: 'النور لتأجير السيارات', city: 'العقبة', owner: 'خالد النور', phone: '077 901 2233', cars: 6,
    docs: [{ k: 'السجل التجاري', ok: true }, { k: 'رخصة تأجير المركبات', ok: true }, { k: 'هوية المالك', ok: true }, { k: 'إثبات ملكية الأسطول', ok: true }],
    note: '' },
  { id: 'V-116', name: 'أوتو هب', city: 'بيت لحم', owner: 'جورج صباغ', phone: '059 330 1199', cars: 9,
    docs: [{ k: 'السجل التجاري', ok: true }, { k: 'رخصة تأجير المركبات', ok: false }, { k: 'هوية المالك', ok: true }, { k: 'إثبات ملكية الأسطول', ok: true }],
    note: 'بانتظار تجديد رخصة التأجير من الجهات المختصة.' },
  { id: 'V-115', name: 'جولدن درايف', city: 'إربد', owner: 'تيسير منصور', phone: '077 554 8821', cars: 4,
    docs: [{ k: 'السجل التجاري', ok: true }, { k: 'رخصة تأجير المركبات', ok: true }, { k: 'هوية المالك', ok: true }, { k: 'إثبات ملكية الأسطول', ok: true }],
    note: '' },
] as const;

// العملاء (CUSTOMERS) — seeded as customer Users (phone is synthesized).
const CUSTOMERS = [
  { name: 'سلمى حدّاد', phone: '079 884 2210', verified: true },
  { name: 'أحمد الزعبي', phone: '077 612 9043', verified: true },
  { name: 'نور القاسم', phone: '079 145 8890', verified: true },
  { name: 'رامي درويش', phone: '077 902 1145', verified: true },
  { name: 'ليث ناصر', phone: '078 220 7781', verified: false },
  { name: 'هبة الشمري', phone: '078 330 5567', verified: true },
] as const;

// ----- helpers -----

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const now = Date.now();

/** Pick a car owned by `agencyId` whose Arabic name contains `carName`;
 *  fall back to that agency's first car, then to any car at all. Returns the
 *  resolved car (so a booking's car always belongs to a real agency). */
function resolveCar(agencyId: string, carName: string) {
  const owned = CARS.filter((c) => c.agencyId === agencyId);
  const byName = owned.find((c) => c.name.ar.includes(carName) || carName.includes(c.name.ar));
  return byName ?? owned[0] ?? CARS[0];
}

/** Plausible pickup/return window per status (past, current or upcoming). */
function windowFor(status: string): { pickupAt: Date; returnAt: Date } {
  switch (status) {
    case 'completed':
    case 'cancelled':
      return { pickupAt: new Date(now - 6 * DAY), returnAt: new Date(now - 3 * DAY) };
    case 'active':
      return { pickupAt: new Date(now - 1 * DAY), returnAt: new Date(now + 2 * DAY) };
    default: // pending / confirmed → upcoming
      return { pickupAt: new Date(now + 2 * DAY), returnAt: new Date(now + 5 * DAY) };
  }
}

async function main() {
  // Wipe in FK-safe order so re-seeding is idempotent.
  await db.message.deleteMany();
  await db.dispute.deleteMany();
  await db.booking.deleteMany();
  await db.review.deleteMany();
  await db.verificationRequest.deleteMany();
  await db.car.deleteMany();
  await db.user.deleteMany();
  await db.agency.deleteMany();

  // ---------- Agencies (from core) ----------
  for (const a of AGENCIES) {
    await db.agency.create({
      data: {
        id: a.id, handle: a.handle, nameAr: a.name.ar, nameEn: a.name.en,
        city: a.city, country: a.country, currency: a.currency,
        rating: a.rating, reviews: a.reviews, years: a.years, verified: a.verified,
        tint: a.tint, response: a.response, aboutAr: a.about.ar, aboutEn: a.about.en,
        status: a.status, owner: a.owner, phone: a.phone, since: a.since,
        gmv: a.gmv, trips: a.trips,
      },
    });
  }

  // ---------- Cars (from core; rates/mileage JSON, features CSV) ----------
  for (const c of CARS) {
    await db.car.create({
      data: {
        id: c.id, agencyId: c.agencyId, nameAr: c.name.ar, nameEn: c.name.en,
        year: c.year, category: c.category, seats: c.seats, gear: c.gear, fuel: c.fuel,
        available: c.available, rating: c.rating, trips: c.trips,
        features: c.features.join(','),
        rates: JSON.stringify(c.rates),
        deposit: c.deposit,
        mileage: JSON.stringify(c.mileage),
      },
    });
  }

  // ---------- Reviews (from core; map to car -> agency) ----------
  for (const r of REVIEWS) {
    const car = CARS.find((c) => c.id === r.carId);
    if (!car) continue;
    await db.review.create({
      data: {
        carId: r.carId, agencyId: car.agencyId, customerName: r.name.ar,
        rating: r.rating, text: r.text.ar,
      },
    });
  }

  // ---------- Customers (Users, role customer) ----------
  const customerByName = new Map<string, string>(); // name -> userId
  for (const cu of CUSTOMERS) {
    const u = await db.user.create({
      data: { name: cu.name, phone: cu.phone, role: 'customer', verified: cu.verified },
    });
    customerByName.set(cu.name, u.id);
  }

  // ---------- Demo logins: one owner per agency + one admin ----------
  for (const a of AGENCIES) {
    await db.user.create({
      data: {
        name: a.owner,
        email: `owner@${a.handle}`,
        passwordHash: hashPassword(DEMO_PASSWORD),
        role: 'owner',
        agencyId: a.id,
        verified: true,
      },
    });
  }
  await db.user.create({
    data: {
      name: 'مدير المنصّة',
      email: 'admin@mishwar.app',
      passwordHash: hashPassword(DEMO_PASSWORD),
      role: 'admin',
      verified: true,
    },
  });

  // ---------- Bookings (from TXNS; money via bookingCosts) ----------
  for (const tx of TXNS) {
    const agencyId = AGENCY_NAME_TO_ID[tx.agency] ?? 'elite';
    const car = resolveCar(agencyId, tx.car);
    const agency = AGENCY_BY_ID[car.agencyId]; // use the car's real agency for integrity
    // TXN.amount is the total (incl. fee); derive the rental and let core rebuild the split.
    const rental = Math.max(1, tx.amount - tx.fee);
    const costs = bookingCosts({ rental });
    const win = windowFor(tx.status);
    await db.booking.create({
      data: {
        id: tx.id,
        carId: car.id,
        agencyId: car.agencyId,
        customerId: customerByName.get(tx.cust),
        customerName: tx.cust,
        customerPhone: tx.custPhone,
        status: tx.status,
        pickupAt: win.pickupAt,
        returnAt: win.returnAt,
        pickupMode: 'branch',
        extras: '[]',
        rental: costs.rental,
        extrasTotal: costs.extras,
        deliveryFee: costs.delivery,
        serviceFee: costs.serviceFee,
        total: costs.total,
        deposit: costs.deposit,
        currency: agency?.currency ?? 'JOD',
      },
    });
  }

  // ---------- Disputes (+ their message threads) ----------
  for (const d of DISPUTES) {
    const agencyId = AGENCY_NAME_TO_ID[d.agency] ?? 'elite';
    // Only attach a bookingId if that booking was actually seeded above.
    const bookingExists = d.booking && TXNS.some((t) => t.id === d.booking);
    await db.dispute.create({
      data: {
        id: d.id,
        bookingId: bookingExists ? d.booking : undefined,
        agencyId,
        customerName: d.cust,
        reason: d.reason,
        status: d.status,
        priority: d.priority,
        amount: d.amount,
        summary: d.summary,
        resolution: 'resolution' in d ? d.resolution : undefined,
      },
    });
    // Seed the dispute's chat onto its booking thread (when linked).
    if (bookingExists) {
      for (const m of d.msgs) {
        await db.message.create({
          data: { bookingId: d.booking as string, sender: m.who, text: m.t },
        });
      }
    }
  }

  // ---------- Verification queue ----------
  for (const v of VERIF_QUEUE) {
    await db.verificationRequest.create({
      data: {
        id: v.id, agencyName: v.name, city: v.city, owner: v.owner, phone: v.phone,
        cars: v.cars, note: v.note || undefined, docs: JSON.stringify(v.docs), status: 'pending',
      },
    });
  }

  // ---------- Summary ----------
  const counts = {
    agencies: await db.agency.count(),
    cars: await db.car.count(),
    reviews: await db.review.count(),
    users: await db.user.count(),
    bookings: await db.booking.count(),
    messages: await db.message.count(),
    disputes: await db.dispute.count(),
    verifications: await db.verificationRequest.count(),
  };
  console.log('Seed complete:', counts);
  console.log('Demo logins: owner@<handle> / mishwar  ·  admin@mishwar.app / mishwar');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
