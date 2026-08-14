/* ============================================================
   Seed data — the canonical agencies, cars and reviews.
   This is the single source of truth the database seeds from, and the
   demo data the UI falls back to. Reconciled from the approved design
   prototype (customer dataset + admin dataset merged into one shape).
   ============================================================ */

import type { Agency, Car, RatePackage, Rates, Review } from './types';

/** Compact rate builder — mirrors the design's `R()` so the car list stays readable. */
function rate(o: { hour?: number; packages?: RatePackage[]; day?: number; week?: number; month?: number }): Rates {
  return {
    hour: { enabled: o.hour != null, price: o.hour ?? 0 },
    packages: o.packages ?? [],
    day: { enabled: o.day != null, price: o.day ?? 0 },
    week: { enabled: o.week != null, price: o.week ?? 0 },
    month: { enabled: o.month != null, price: o.month ?? 0 },
  };
}

export const AGENCIES: Agency[] = [
  {
    id: 'elite', name: { ar: 'النخبة لتأجير السيارات', en: 'Elite Car Rental' }, handle: 'elite.rentals',
    city: 'amman', country: 'jordan', currency: 'JOD', rating: 4.9, reviews: 212, years: 8, verified: true,
    tint: '#2457D6', response: 8,
    about: { ar: 'أسطول حديث من السيارات الاقتصادية والفاخرة مع تسليم داخل عمّان والمطار.', en: 'A modern fleet of economy and luxury cars with delivery across Amman and the airport.' },
    status: 'active', owner: 'نادر الحاج', phone: '079 555 1200', since: 'مارس 2024', carsCount: 16, trips: 312, gmv: 18400,
  },
  {
    id: 'royal', name: { ar: 'رويال كار', en: 'Royal Car' }, handle: 'royal.car',
    city: 'amman', country: 'jordan', currency: 'JOD', rating: 5.0, reviews: 76, years: 10, verified: true,
    tint: '#7C3AED', response: 5,
    about: { ar: 'سيارات فاخرة وكهربائية مع سائق أو بدون. خدمة كبار الشخصيات.', en: 'Luxury and electric cars with or without a driver. VIP service.' },
    status: 'active', owner: 'ريما العبادي', phone: '079 770 4521', since: 'يناير 2024', carsCount: 9, trips: 142, gmv: 24200,
  },
  {
    id: 'wisam', name: { ar: 'الوسام رينت كار', en: 'Al-Wisam Rent a Car' }, handle: 'wisam.rent',
    city: 'irbid', country: 'jordan', currency: 'JOD', rating: 4.7, reviews: 98, years: 5, verified: false,
    tint: '#0E9F9F', response: 15,
    about: { ar: 'أسعار يومية وأسبوعية مناسبة مع استلام من إربد وعمّان.', en: 'Affordable daily and weekly rates, pickup from Irbid and Amman.' },
    status: 'suspended', owner: 'سامي الوسام', phone: '077 612 9043', since: 'مايو 2024', carsCount: 7, trips: 96, gmv: 8200,
  },
  {
    id: 'medina', name: { ar: 'سيارات المدينة', en: 'Medina Cars' }, handle: 'medina.cars',
    city: 'ramallah', country: 'palestine', currency: 'ILS', rating: 4.8, reviews: 156, years: 6, verified: true,
    tint: '#15803D', response: 10,
    about: { ar: 'تأجير يومي وشهري في رام الله والبيرة مع تأمين شامل على كل السيارات.', en: 'Daily and monthly rentals in Ramallah & Al-Bireh, full insurance on every car.' },
    status: 'active', owner: 'باسل خوري', phone: '059 882 1340', since: 'فبراير 2024', carsCount: 12, trips: 198, gmv: 15600,
  },
  {
    id: 'driveline', name: { ar: 'درايف لاين', en: 'Driveline' }, handle: 'driveline.ps',
    city: 'nablus', country: 'palestine', currency: 'ILS', rating: 4.9, reviews: 134, years: 4, verified: true,
    tint: '#D97706', response: 12,
    about: { ar: 'سيارات حديثة وكهربائية مع توصيل المركبة لباب بيتك في نابلس.', en: 'Modern and electric cars with door-to-door delivery in Nablus.' },
    status: 'active', owner: 'لؤي دعيبس', phone: '059 441 7788', since: 'أبريل 2024', carsCount: 8, trips: 121, gmv: 13100,
  },
  {
    id: 'speed', name: { ar: 'سبيد كار', en: 'Speed Car' }, handle: 'speed.jo',
    city: 'zarqa', country: 'jordan', currency: 'JOD', rating: 4.5, reviews: 38, years: 2, verified: true,
    tint: '#DB2777', response: 20,
    about: { ar: 'أسعار يومية مناسبة وخدمة سريعة في الزرقاء وعمّان.', en: 'Affordable daily rates and quick service in Zarqa and Amman.' },
    status: 'active', owner: 'مهند زعبي', phone: '078 330 5567', since: 'مايو 2024', carsCount: 5, trips: 44, gmv: 4100,
  },
];

export const CARS: Car[] = [
  { id: 'c1', agencyId: 'elite', name: { ar: 'هيونداي أكسنت', en: 'Hyundai Accent' }, year: 2023, category: 'economy', seats: 5, gear: 'auto', fuel: 'petrol', available: true, rating: 4.8, trips: 64, features: ['ac', 'bluetooth', 'usb', 'camera'], rates: rate({ hour: 4, packages: [{ hours: 4, price: 12 }, { hours: 8, price: 18 }, { hours: 12, price: 22 }], day: 22, week: 130, month: 480 }), deposit: 50, mileage: { unlimited: false, day: 250, extra: 0.1 } },
  { id: 'c2', agencyId: 'elite', name: { ar: 'كيا بيكانتو', en: 'Kia Picanto' }, year: 2022, category: 'economy', seats: 4, gear: 'auto', fuel: 'petrol', available: true, rating: 4.6, trips: 51, features: ['ac', 'bluetooth', 'usb'], rates: rate({ hour: 3, day: 18, week: 105, month: 400 }), deposit: 40, mileage: { unlimited: true } },
  { id: 'c3', agencyId: 'elite', name: { ar: 'تويوتا كورولا', en: 'Toyota Corolla' }, year: 2024, category: 'family', seats: 5, gear: 'auto', fuel: 'hybrid', available: true, rating: 4.9, trips: 88, features: ['ac', 'bluetooth', 'camera', 'cruise', 'applecarplay'], rates: rate({ day: 30, week: 180, month: 650 }), deposit: 75, mileage: { unlimited: false, day: 300, extra: 0.12 } },
  { id: 'c4', agencyId: 'elite', name: { ar: 'مرسيدس E200', en: 'Mercedes E200' }, year: 2023, category: 'luxury', seats: 5, gear: 'auto', fuel: 'petrol', available: true, rating: 5.0, trips: 32, features: ['ac', 'bluetooth', 'camera', 'cruise', 'sunroof', 'keyless', 'applecarplay'], rates: rate({ day: 95, week: 580, month: 2100 }), deposit: 300, mileage: { unlimited: false, day: 250, extra: 0.3 } },
  { id: 'c5', agencyId: 'elite', name: { ar: 'هيونداي ستاريا', en: 'Hyundai Staria' }, year: 2023, category: 'van', seats: 8, gear: 'auto', fuel: 'diesel', available: true, rating: 4.7, trips: 40, features: ['ac', 'bluetooth', 'camera', 'usb'], rates: rate({ day: 60, week: 360, month: 1300 }), deposit: 150, mileage: { unlimited: false, day: 300, extra: 0.15 } },
  { id: 'c6', agencyId: 'royal', name: { ar: 'تسلا موديل 3', en: 'Tesla Model 3' }, year: 2024, category: 'ev', seats: 5, gear: 'auto', fuel: 'electric', available: true, rating: 5.0, trips: 29, features: ['ac', 'bluetooth', 'camera', 'cruise', 'keyless', 'applecarplay'], rates: rate({ hour: 8, packages: [{ hours: 4, price: 30 }, { hours: 8, price: 55 }], day: 110, week: 660, month: 2400 }), deposit: 300, mileage: { unlimited: true } },
  { id: 'c7', agencyId: 'royal', name: { ar: 'رينج روفر سبورت', en: 'Range Rover Sport' }, year: 2023, category: 'suv', seats: 5, gear: 'auto', fuel: 'petrol', available: true, rating: 4.9, trips: 22, features: ['ac', 'bluetooth', 'camera', 'cruise', 'sunroof', 'keyless'], rates: rate({ day: 150, week: 900, month: 3200 }), deposit: 500, mileage: { unlimited: false, day: 250, extra: 0.4 } },
  { id: 'c8', agencyId: 'royal', name: { ar: 'مرسيدس S500', en: 'Mercedes S500' }, year: 2024, category: 'luxury', seats: 5, gear: 'auto', fuel: 'petrol', available: false, rating: 5.0, trips: 14, features: ['ac', 'bluetooth', 'camera', 'cruise', 'sunroof', 'keyless', 'applecarplay'], rates: rate({ day: 180, week: 1080, month: 3900 }), deposit: 600, mileage: { unlimited: false, day: 250, extra: 0.5 } },
  { id: 'c9', agencyId: 'wisam', name: { ar: 'كيا سيراتو', en: 'Kia Cerato' }, year: 2023, category: 'family', seats: 5, gear: 'auto', fuel: 'petrol', available: true, rating: 4.6, trips: 47, features: ['ac', 'bluetooth', 'usb', 'camera'], rates: rate({ day: 26, week: 156, month: 560 }), deposit: 60, mileage: { unlimited: false, day: 300, extra: 0.1 } },
  { id: 'c10', agencyId: 'wisam', name: { ar: 'هيونداي توسان', en: 'Hyundai Tucson' }, year: 2023, category: 'suv', seats: 5, gear: 'auto', fuel: 'petrol', available: true, rating: 4.7, trips: 38, features: ['ac', 'bluetooth', 'camera', 'cruise'], rates: rate({ day: 42, week: 252, month: 920 }), deposit: 150, mileage: { unlimited: false, day: 300, extra: 0.15 } },
  { id: 'c11', agencyId: 'wisam', name: { ar: 'نيسان صني', en: 'Nissan Sunny' }, year: 2022, category: 'economy', seats: 5, gear: 'auto', fuel: 'petrol', available: true, rating: 4.4, trips: 55, features: ['ac', 'bluetooth', 'usb'], rates: rate({ hour: 3, day: 20, week: 120, month: 440 }), deposit: 40, mileage: { unlimited: true } },
  { id: 'c12', agencyId: 'medina', name: { ar: 'هيونداي أكسنت', en: 'Hyundai Accent' }, year: 2023, category: 'economy', seats: 5, gear: 'auto', fuel: 'petrol', available: true, rating: 4.7, trips: 72, features: ['ac', 'bluetooth', 'usb', 'camera'], rates: rate({ hour: 20, day: 110, week: 650, month: 2300 }), deposit: 300, mileage: { unlimited: false, day: 250, extra: 0.5 } },
  { id: 'c13', agencyId: 'medina', name: { ar: 'تويوتا راف4', en: 'Toyota RAV4' }, year: 2024, category: 'suv', seats: 5, gear: 'auto', fuel: 'hybrid', available: true, rating: 4.9, trips: 41, features: ['ac', 'bluetooth', 'camera', 'cruise', 'applecarplay', 'keyless'], rates: rate({ day: 260, week: 1560, month: 5600 }), deposit: 800, mileage: { unlimited: false, day: 300, extra: 0.6 } },
  { id: 'c14', agencyId: 'medina', name: { ar: 'هيونداي H1', en: 'Hyundai H1' }, year: 2023, category: 'van', seats: 9, gear: 'auto', fuel: 'diesel', available: true, rating: 4.6, trips: 33, features: ['ac', 'bluetooth', 'usb'], rates: rate({ day: 350, week: 2100, month: 7500 }), deposit: 900, mileage: { unlimited: false, day: 300, extra: 0.7 } },
  { id: 'c15', agencyId: 'driveline', name: { ar: 'MG ZS كهربائية', en: 'MG ZS EV' }, year: 2024, category: 'ev', seats: 5, gear: 'auto', fuel: 'electric', available: true, rating: 4.8, trips: 36, features: ['ac', 'bluetooth', 'camera', 'cruise', 'applecarplay'], rates: rate({ day: 240, week: 1440, month: 5200 }), deposit: 700, mileage: { unlimited: true } },
  { id: 'c16', agencyId: 'driveline', name: { ar: 'سكودا أوكتافيا', en: 'Skoda Octavia' }, year: 2023, category: 'family', seats: 5, gear: 'auto', fuel: 'petrol', available: true, rating: 4.7, trips: 44, features: ['ac', 'bluetooth', 'camera', 'cruise', 'sunroof'], rates: rate({ day: 170, week: 1020, month: 3700 }), deposit: 500, mileage: { unlimited: false, day: 300, extra: 0.4 } },
];

export const REVIEWS: Review[] = [
  { carId: 'c1', name: { ar: 'محمد ع.', en: 'Mohammad A.' }, rating: 5, when: { ar: 'قبل أسبوع', en: '1 week ago' }, text: { ar: 'سيارة نظيفة والتسليم كان سريع. تجربة ممتازة.', en: 'Clean car and fast handover. Great experience.' } },
  { carId: 'c1', name: { ar: 'سارة م.', en: 'Sara M.' }, rating: 4, when: { ar: 'قبل أسبوعين', en: '2 weeks ago' }, text: { ar: 'سعر مناسب جدًا، بس تأخّر شوي بالرد.', en: 'Very good price, replies were a bit slow.' } },
  { carId: 'c3', name: { ar: 'أحمد خ.', en: 'Ahmad K.' }, rating: 5, when: { ar: 'قبل 3 أيام', en: '3 days ago' }, text: { ar: 'كورولا هايبرد وفّرت كثير بنزين. أنصح فيها.', en: 'The hybrid Corolla saved a lot on fuel. Recommended.' } },
  { carId: 'c6', name: { ar: 'ليلى ت.', en: 'Layla T.' }, rating: 5, when: { ar: 'قبل شهر', en: '1 month ago' }, text: { ar: 'التسلا خيالية والمعرض محترف.', en: 'The Tesla was amazing and the agency is professional.' } },
];

// ---------- convenient lookups ----------
export const AGENCY_BY_ID: Record<string, Agency> = Object.fromEntries(AGENCIES.map((a) => [a.id, a]));
export const CAR_BY_ID: Record<string, Car> = Object.fromEntries(CARS.map((c) => [c.id, c]));
export const AGENCY_BY_HANDLE: Record<string, Agency> = Object.fromEntries(AGENCIES.map((a) => [a.handle, a]));

/** All cars belonging to one agency. */
export function carsByAgency(agencyId: string): Car[] {
  return CARS.filter((c) => c.agencyId === agencyId);
}

/** All reviews for one car. */
export function reviewsByCar(carId: string): Review[] {
  return REVIEWS.filter((r) => r.carId === carId);
}
