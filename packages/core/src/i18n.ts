/* ============================================================
   i18n — the bilingual (Arabic / English) string table for the
   customer-facing surfaces, plus tiny pure helpers. The owner dashboard
   and admin console are Arabic-only and keep their copy inline.
   ============================================================ */

import type { Lang, Localized } from './types';

/** Every UI string the customer app needs, in both languages. */
export const STR = {
  appName: { ar: 'مشوار', en: 'Mishwar' },
  explore: { ar: 'استكشف', en: 'Explore' },
  trips: { ar: 'حجوزاتي', en: 'Trips' },
  saved: { ar: 'المفضلة', en: 'Saved' },
  account: { ar: 'حسابي', en: 'Account' },
  search_ph: { ar: 'ابحث عن سيارة، معرض أو مدينة', en: 'Search a car, agency or city' },
  cars: { ar: 'السيارات', en: 'Cars' },
  agencies: { ar: 'المعارض', en: 'Agencies' },
  allCars: { ar: 'كل السيارات', en: 'All cars' },
  nearYou: { ar: 'بالقرب منك', en: 'Near you' },
  topRated: { ar: 'الأعلى تقييمًا', en: 'Top rated' },
  popular: { ar: 'الأكثر طلبًا', en: 'Most booked' },
  filters: { ar: 'الفلاتر', en: 'Filters' },
  sort: { ar: 'ترتيب', en: 'Sort' },
  apply: { ar: 'تطبيق', en: 'Apply' },
  reset: { ar: 'مسح', en: 'Reset' },
  results: { ar: 'نتيجة', en: 'results' },
  category: { ar: 'الفئة', en: 'Category' },
  priceRange: { ar: 'السعر / اليوم', en: 'Price / day' },
  transmission: { ar: 'ناقل الحركة', en: 'Transmission' },
  fuel: { ar: 'الوقود', en: 'Fuel' },
  seats: { ar: 'المقاعد', en: 'Seats' },
  year: { ar: 'سنة الصنع', en: 'Year' },
  any: { ar: 'الكل', en: 'Any' },
  auto: { ar: 'أوتوماتيك', en: 'Automatic' },
  manual: { ar: 'يدوي', en: 'Manual' },
  petrol: { ar: 'بنزين', en: 'Petrol' },
  diesel: { ar: 'ديزل', en: 'Diesel' },
  hybrid: { ar: 'هايبرد', en: 'Hybrid' },
  electric: { ar: 'كهرباء', en: 'Electric' },
  perHour: { ar: 'ساعة', en: 'hr' },
  perDay: { ar: 'يوم', en: 'day' },
  perWeek: { ar: 'أسبوع', en: 'week' },
  perMonth: { ar: 'شهر', en: 'month' },
  from: { ar: 'من', en: 'from' },
  availableNow: { ar: 'متاحة الآن', en: 'Available now' },
  booked: { ar: 'محجوزة', en: 'Booked' },
  verified: { ar: 'موثّق', en: 'Verified' },
  specs: { ar: 'المواصفات', en: 'Specs' },
  features: { ar: 'المميّزات', en: 'Features' },
  reviews: { ar: 'التقييمات', en: 'Reviews' },
  about: { ar: 'نبذة', en: 'About' },
  pickReturn: { ar: 'الاستلام والتسليم', en: 'Pickup & return' },
  pickup: { ar: 'الاستلام', en: 'Pickup' },
  ret: { ar: 'التسليم', en: 'Return' },
  selectDates: { ar: 'اختر التواريخ', en: 'Select dates' },
  extras: { ar: 'إضافات وخدمات', en: 'Extras' },
  requirements: { ar: 'متطلبات الإيجار', en: 'Requirements' },
  book: { ar: 'احجز الآن', en: 'Book now' },
  total: { ar: 'الإجمالي', en: 'Total' },
  continue: { ar: 'متابعة', en: 'Continue' },
  day: { ar: 'يوم', en: 'day' },
  days: { ar: 'أيام', en: 'days' },
  hour: { ar: 'ساعة', en: 'hr' },
  hours: { ar: 'ساعات', en: 'hrs' },
  viewAgency: { ar: 'عرض المعرض', en: 'View agency' },
  fleet: { ar: 'الأسطول', en: 'Fleet' },
  bookingSummary: { ar: 'ملخّص الحجز', en: 'Booking summary' },
  howReceive: { ar: 'طريقة الاستلام', en: 'How to receive' },
  fromBranch: { ar: 'من المعرض', en: 'At the agency' },
  delivery: { ar: 'توصيل للموقع', en: 'Delivery' },
  free: { ar: 'مجانًا', en: 'Free' },
  driverInfo: { ar: 'بيانات السائق', en: 'Driver details' },
  fullName: { ar: 'الاسم الكامل', en: 'Full name' },
  phone: { ar: 'رقم الجوال', en: 'Phone' },
  license: { ar: 'رخصة القيادة', en: "Driver's license" },
  idCard: { ar: 'الهوية / جواز السفر', en: 'ID / Passport' },
  uploadDoc: { ar: 'إرفاق صورة', en: 'Upload photo' },
  uploaded: { ar: 'تم الإرفاق', en: 'Uploaded' },
  payment: { ar: 'الدفع', en: 'Payment' },
  payMethod: { ar: 'طريقة الدفع', en: 'Payment method' },
  card: { ar: 'بطاقة بنكية', en: 'Card' },
  cash: { ar: 'نقدًا عند الاستلام', en: 'Cash on pickup' },
  priceDetails: { ar: 'تفاصيل السعر', en: 'Price details' },
  rental: { ar: 'الإيجار', en: 'Rental' },
  serviceFee: { ar: 'رسوم الخدمة', en: 'Service fee' },
  deliveryFee: { ar: 'رسوم التوصيل', en: 'Delivery fee' },
  insurance: { ar: 'تأمين شامل', en: 'Insurance' },
  included: { ar: 'مشمول', en: 'Included' },
  deposit: { ar: 'عربون التأكيد', en: 'Reservation deposit' },
  dueNow: { ar: 'يُدفع الآن', en: 'Due now' },
  restOnPickup: { ar: 'الباقي عند الاستلام', en: 'Rest on pickup' },
  refundable: { ar: 'تأمين مسترد', en: 'Refundable hold' },
  payDeposit: { ar: 'ادفع العربون وأكّد', en: 'Pay deposit & confirm' },
  freeCancel: { ar: 'إلغاء مجاني خلال 24 ساعة', en: 'Free cancellation within 24h' },
  done: { ar: 'تم تأكيد حجزك', en: 'Booking confirmed' },
  doneMsg: { ar: 'سيتواصل معك المعرض لتأكيد موعد الاستلام', en: 'The agency will contact you to arrange pickup' },
  bookingNo: { ar: 'رقم الحجز', en: 'Booking no.' },
  viewTrips: { ar: 'عرض حجوزاتي', en: 'View my trips' },
  backHome: { ar: 'الرئيسية', en: 'Home' },
  chat: { ar: 'محادثة المعرض', en: 'Message agency' },
  upcoming: { ar: 'القادمة', en: 'Upcoming' },
  active: { ar: 'نشطة', en: 'Active' },
  past: { ar: 'السابقة', en: 'Past' },
  st_pending: { ar: 'بانتظار التأكيد', en: 'Pending' },
  st_confirmed: { ar: 'مؤكّد', en: 'Confirmed' },
  st_active: { ar: 'جارية', en: 'Ongoing' },
  st_done: { ar: 'منتهية', en: 'Completed' },
  st_cancelled: { ar: 'ملغاة', en: 'Cancelled' },
  noTrips: { ar: 'لا حجوزات بعد', en: 'No trips yet' },
  noSaved: { ar: 'لا سيارات محفوظة', en: 'No saved cars' },
  startExplore: { ar: 'ابدأ الاستكشاف', en: 'Start exploring' },
  profile: { ar: 'الملف الشخصي', en: 'Profile' },
  documents: { ar: 'وثائقي', en: 'My documents' },
  paymentMethods: { ar: 'طرق الدفع', en: 'Payment methods' },
  rewards: { ar: 'نقاط المكافآت', en: 'Rewards' },
  language: { ar: 'اللغة', en: 'Language' },
  currency: { ar: 'العملة', en: 'Currency' },
  help: { ar: 'المساعدة والدعم', en: 'Help & support' },
  logout: { ar: 'تسجيل الخروج', en: 'Log out' },
  country: { ar: 'الدولة', en: 'Country' },
  city: { ar: 'المدينة', en: 'City' },
  jordan: { ar: 'الأردن', en: 'Jordan' },
  palestine: { ar: 'فلسطين', en: 'Palestine' },
  writeReview: { ar: 'أضف تقييمًا', en: 'Write a review' },
  basedOn: { ar: 'بناءً على', en: 'based on' },
  review: { ar: 'تقييم', en: 'reviews' },
  age21: { ar: 'العمر 21 سنة فأكثر', en: '21 years or older' },
  validLicense: { ar: 'رخصة قيادة سارية', en: 'Valid driving license' },
  idProof: { ar: 'إثبات هوية', en: 'Proof of identity' },
  depositReq: { ar: 'تأمين مسترد عند الاستلام', en: 'Refundable deposit at pickup' },
  kmLimit: { ar: 'حد المسافة', en: 'Mileage' },
  unlimited: { ar: 'غير محدودة', en: 'Unlimited' },
  kmDay: { ar: 'كم/يوم', en: 'km/day' },
  extraKm: { ar: 'الكم الزائد', en: 'Extra km' },
  sortRec: { ar: 'موصى به', en: 'Recommended' },
  sortPriceLow: { ar: 'الأرخص أولًا', en: 'Price: low to high' },
  sortPriceHigh: { ar: 'الأغلى أولًا', en: 'Price: high to low' },
  sortRating: { ar: 'الأعلى تقييمًا', en: 'Top rated' },
  selectLocation: { ar: 'حدّد موقعك', en: 'Set your location' },
  change: { ar: 'تغيير', en: 'Change' },
  confirm: { ar: 'تأكيد', en: 'Confirm' },
  addToTrip: { ar: 'أضف للرحلة', en: 'Add' },
  perTrip: { ar: 'للرحلة', en: 'per trip' },
  perDay2: { ar: 'لليوم', en: 'per day' },
  responseTime: { ar: 'يردّ خلال', en: 'Responds in' },
  min: { ar: 'دقيقة', en: 'min' },
  yearsExp: { ar: 'سنوات خبرة', en: 'yrs experience' },
  login: { ar: 'تسجيل الدخول', en: 'Log in' },
  signupCta: { ar: 'سجّل الدخول للمتابعة', en: 'Log in to continue' },
} satisfies Record<string, Localized>;

export type StrKey = keyof typeof STR;

/** Text direction for a language. */
export function dir(lang: Lang): 'rtl' | 'ltr' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

/** Look up a UI string by key in the given language. */
export function t(key: StrKey, lang: Lang): string {
  return STR[key]?.[lang] ?? String(key);
}

/** Resolve a Localized value (e.g. a car name) for the given language. */
export function L(obj: Localized | undefined, lang: Lang): string {
  if (!obj) return '';
  return obj[lang] ?? obj.ar ?? obj.en ?? '';
}

/** Bundle the helpers for a fixed language — handy inside React components. */
export function makeI18n(lang: Lang) {
  return {
    lang,
    dir: dir(lang),
    t: (key: StrKey) => t(key, lang),
    L: (obj: Localized | undefined) => L(obj, lang),
  };
}
