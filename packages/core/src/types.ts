/* ============================================================
   Domain types — shared by web, mobile and the database seed.
   Framework-free on purpose: no React, no Next, no Prisma here.
   ============================================================ */

/** A string that exists in both Arabic and English. */
export type Localized = { ar: string; en: string };

export type Lang = 'ar' | 'en';
export type Country = 'jordan' | 'palestine';
export type Currency = 'JOD' | 'ILS';
export type CategoryId = 'economy' | 'family' | 'suv' | 'luxury' | 'van' | 'ev';
export type Gear = 'auto' | 'manual';
export type Fuel = 'petrol' | 'diesel' | 'hybrid' | 'electric';
export type AgencyStatus = 'active' | 'suspended';

/** One optional hours-bundle, e.g. a discounted "8 hours" package. */
export type RatePackage = { hours: number; price: number };

/**
 * A car's full price list. Any unit can be turned off; the pricing engine only
 * uses the units that are enabled, then finds the cheapest combination.
 */
export type Rates = {
  hour: { enabled: boolean; price: number };
  packages: RatePackage[];
  day: { enabled: boolean; price: number };
  week: { enabled: boolean; price: number };
  month: { enabled: boolean; price: number };
};

/** Mileage policy: either unlimited, or a daily cap with a per-extra-km fee. */
export type Mileage =
  | { unlimited: true }
  | { unlimited: false; day: number; extra: number };

/** A car-rental company. The public fields drive the customer app & agency page;
 *  the operational fields drive the owner dashboard & admin console. */
export type Agency = {
  id: string;
  name: Localized;
  handle: string;        // public URL slug, e.g. "elite.rentals"
  city: string;          // city id (see CITIES in constants)
  country: Country;
  currency: Currency;
  rating: number;
  reviews: number;
  years: number;         // years in business
  verified: boolean;
  tint: string;          // brand accent (hex) for the avatar gradient
  response: number;      // typical response time, minutes
  about: Localized;
  // --- operational ---
  status: AgencyStatus;
  owner: string;
  phone: string;
  since: string;         // join date, human label
  carsCount: number;
  trips: number;
  gmv: number;           // gross merchandise value to date, agency currency
};

export type Car = {
  id: string;
  agencyId: string;      // -> Agency.id
  name: Localized;
  year: number;
  category: CategoryId;
  seats: number;
  gear: Gear;
  fuel: Fuel;
  available: boolean;
  rating: number;
  trips: number;
  features: string[];    // feature ids (see FEATURES in constants)
  rates: Rates;
  deposit: number;       // refundable security hold
  mileage: Mileage;
};

export type Review = {
  carId: string;
  name: Localized;
  rating: number;
  when: Localized;
  text: Localized;
};

export type Extra = {
  id: string;
  label: Localized;
  icon: string;          // icon name from the UI kit
  price: number;
  per: 'day' | 'trip';
};

export type Category = { id: CategoryId } & Localized;
export type City = { id: string } & Localized;
