/* ============================================================
   Static catalogs — categories, cities, features and booking extras.
   These are reference data (not per-agency), so they live in the core.
   ============================================================ */

import type { Category, City, Country, Extra, Localized } from './types';

export const CATEGORIES: Category[] = [
  { id: 'economy', ar: 'اقتصادية', en: 'Economy' },
  { id: 'family', ar: 'عائلية', en: 'Family' },
  { id: 'suv', ar: 'دفع رباعي', en: 'SUV' },
  { id: 'luxury', ar: 'فاخرة', en: 'Luxury' },
  { id: 'van', ar: '7 ركاب', en: 'Van' },
  { id: 'ev', ar: 'كهربائية', en: 'Electric' },
];

/** Accent color per category — used for placeholder car art and chips. */
export const CATEGORY_TINT: Record<string, string> = {
  economy: '#0E9F9F',
  family: '#2457D6',
  suv: '#15803D',
  luxury: '#7C3AED',
  van: '#D97706',
  ev: '#0891B2',
};

export const CITIES: Record<Country, City[]> = {
  jordan: [
    { id: 'amman', ar: 'عمّان', en: 'Amman' },
    { id: 'irbid', ar: 'إربد', en: 'Irbid' },
    { id: 'zarqa', ar: 'الزرقاء', en: 'Zarqa' },
    { id: 'aqaba', ar: 'العقبة', en: 'Aqaba' },
  ],
  palestine: [
    { id: 'ramallah', ar: 'رام الله', en: 'Ramallah' },
    { id: 'nablus', ar: 'نابلس', en: 'Nablus' },
    { id: 'hebron', ar: 'الخليل', en: 'Hebron' },
    { id: 'bethlehem', ar: 'بيت لحم', en: 'Bethlehem' },
  ],
};

/** Flat lookup of every city id -> label, across both countries. */
export const CITY_BY_ID: Record<string, City> = Object.fromEntries(
  [...CITIES.jordan, ...CITIES.palestine].map((c) => [c.id, c]),
);

export const FEATURES = ['ac', 'bluetooth', 'camera', 'cruise', 'usb', 'sunroof', 'applecarplay', 'keyless'] as const;

export const FEATURE_LABEL: Record<string, Localized> = {
  ac: { ar: 'مكيّف', en: 'A/C' },
  bluetooth: { ar: 'بلوتوث', en: 'Bluetooth' },
  camera: { ar: 'كاميرا خلفية', en: 'Rear camera' },
  cruise: { ar: 'مثبّت سرعة', en: 'Cruise control' },
  usb: { ar: 'منافذ USB', en: 'USB ports' },
  sunroof: { ar: 'فتحة سقف', en: 'Sunroof' },
  applecarplay: { ar: 'Apple CarPlay', en: 'Apple CarPlay' },
  keyless: { ar: 'تشغيل ذكي', en: 'Keyless start' },
};

/** Optional add-ons offered at booking time. Priced per day or per trip. */
export const EXTRAS: Extra[] = [
  { id: 'driver', label: { ar: 'سائق خاص', en: 'Private driver' }, icon: 'user', price: 25, per: 'day' },
  { id: 'childseat', label: { ar: 'كرسي أطفال', en: 'Child seat' }, icon: 'baby', price: 3, per: 'day' },
  { id: 'gps', label: { ar: 'جهاز ملاحة GPS', en: 'GPS device' }, icon: 'navigation', price: 2, per: 'day' },
  { id: 'insurance', label: { ar: 'تأمين شامل إضافي', en: 'Full insurance+' }, icon: 'shield', price: 8, per: 'day' },
  { id: 'extradriver', label: { ar: 'سائق إضافي', en: 'Extra driver' }, icon: 'users', price: 10, per: 'trip' },
  { id: 'wifi', label: { ar: 'راوتر إنترنت', en: 'WiFi hotspot' }, icon: 'wifi', price: 4, per: 'day' },
];
