/* ============================================================
   نصوص صفحة المعرض العامة (AR/EN) — copy specific to /a/[handle]
   that isn't in the core STR table. Resolved with the page language.
   ============================================================ */
import type { Lang, Localized } from '@maswahr/core';

/** Page-only bilingual strings, keyed by a short slug. */
export const AS = {
  contact: { ar: 'تواصل', en: 'Contact' },
  browseCars: { ar: 'تصفّح السيارات', en: 'Browse cars' },
  whatsapp: { ar: 'واتساب', en: 'WhatsApp' },
  call: { ar: 'اتصال', en: 'Call' },
  share: { ar: 'مشاركة', en: 'Share' },
  copied: { ar: 'تم النسخ', en: 'Copied' },
  ratingsLabel: { ar: 'تقييم', en: 'ratings' },
  carsLabel: { ar: 'سيارة', en: 'cars' },
  yearsLabel: { ar: 'سنوات خبرة', en: 'years' },
  responseSpeed: { ar: 'سرعة الرد', en: 'Response time' },
  fleet: { ar: 'الأسطول', en: 'Fleet' },
  carsAvailable: { ar: 'سيارة متاحة للإيجار', en: 'cars available to rent' },
  all: { ar: 'الكل', en: 'All' },
  bookedNow: { ar: 'محجوزة حاليًا', en: 'Booked' },
  details: { ar: 'التفاصيل', en: 'Details' },
  auto: { ar: 'أوتو', en: 'Auto' },
  perDay: { ar: 'يوم', en: 'day' },
  perWeek: { ar: 'أسبوع', en: 'week' },
  perHour: { ar: 'ساعة', en: 'hr' },
  from: { ar: 'من', en: 'from' },
  startsFrom: { ar: 'يبدأ من', en: 'Starts from' },
  // car modal
  transmission: { ar: 'ناقل الحركة', en: 'Transmission' },
  seatsSpec: { ar: 'المقاعد', en: 'Seats' },
  fuelSpec: { ar: 'الوقود', en: 'Fuel' },
  madeYear: { ar: 'سنة الصنع', en: 'Year' },
  mileageSpec: { ar: 'المسافة', en: 'Mileage' },
  insuranceSpec: { ar: 'التأمين', en: 'Insurance' },
  insuranceIncluded: { ar: 'مشمول', en: 'Included' },
  unlimited: { ar: 'غير محدودة', en: 'Unlimited' },
  kmDay: { ar: 'كم/يوم', en: 'km/day' },
  specs: { ar: 'المواصفات', en: 'Specs' },
  featuresTitle: { ar: 'المميّزات', en: 'Features' },
  rentalReqs: { ar: 'متطلبات الإيجار', en: 'Rental requirements' },
  availableNow: { ar: 'متاحة الآن', en: 'Available now' },
  booked: { ar: 'محجوزة', en: 'Booked' },
  trip: { ar: 'رحلة', en: 'trips' },
  bookViaWa: { ar: 'احجز عبر واتساب', en: 'Book via WhatsApp' },
  notAvailable: { ar: 'غير متاحة حاليًا', en: 'Not available' },
  // requirements lines
  req21: { ar: 'العمر 21 سنة فأكثر', en: 'Age 21 or older' },
  reqLicense: { ar: 'رخصة قيادة سارية', en: 'Valid driving license' },
  reqId: { ar: 'إثبات هوية', en: 'Proof of identity' },
  // reviews
  customerReviews: { ar: 'آراء العملاء', en: 'Customer reviews' },
  basedOn: { ar: 'بناءً على', en: 'Based on' },
  verifiedReview: { ar: 'تقييم موثّق', en: 'verified ratings' },
  verifiedAgency: { ar: 'معرض موثّق على مشوار', en: 'Verified agency on Mishwar' },
  // location
  locationHours: { ar: 'الموقع وأوقات الدوام', en: 'Location & working hours' },
  address: { ar: 'العنوان', en: 'Address' },
  workingHours: { ar: 'أوقات الدوام', en: 'Working hours' },
  directions: { ar: 'الاتجاهات على الخريطة', en: 'Directions on map' },
  closed: { ar: 'مغلق', en: 'Closed' },
  // footer
  readyTrip: { ar: 'جاهز لرحلتك القادمة؟', en: 'Ready for your next trip?' },
  contactViaWa: { ar: 'تواصل عبر واتساب', en: 'Contact via WhatsApp' },
  poweredBy: { ar: 'مدعوم من', en: 'Powered by' },
  verifiedPage: { ar: 'صفحة معرض موثّقة', en: 'Verified agency page' },
} satisfies Record<string, Localized>;

export type ASKey = keyof typeof AS;

/** Resolve a page string for the given language. */
export function as(key: ASKey, lang: Lang): string {
  return AS[key]?.[lang] ?? String(key);
}
