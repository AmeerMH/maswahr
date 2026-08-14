/* ============================================================
   مساعدات صفحة المعرض — pure helpers shared by the page sections.
   - waLink: build a wa.me deep-link with a prefilled message.
   - phoneDigits: strip a display phone ("079 555 1200") to digits.
   - responseLabel / yearsLabel: bilingual stat strings from core fields.
   - workingHours / addressOf: the Agency type has no hours/address, so we
     derive a sensible bilingual default keyed by the agency's city.
   ============================================================ */
import type { Agency, Lang } from '@maswahr/core';
import { CITY_BY_ID, L } from '@maswahr/core';

/** wa.me deep-link. `phone` should already be international digits only. */
export function waLink(phone: string, text: string): string {
  return `https://wa.me/${phoneDigits(phone)}?text=${encodeURIComponent(text)}`;
}

/** Keep only digits from a human-formatted phone (for tel: / wa.me). */
export function phoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

/** International dialling form: a leading "0" (local) becomes the Jordan/PS code. */
export function intlPhone(agency: Agency): string {
  const d = phoneDigits(agency.phone);
  const cc = agency.country === 'palestine' ? '970' : '962';
  return d.startsWith('0') ? cc + d.slice(1) : d;
}

/** "8 دقائق" / "in 8 min" — typical response time from Agency.response (minutes). */
export function responseLabel(agency: Agency, lang: Lang): string {
  return lang === 'ar' ? `${agency.response} دقائق` : `${agency.response} min`;
}

/** Years-in-business stat label. */
export function yearsLabel(agency: Agency, lang: Lang): string {
  return lang === 'ar' ? 'سنوات خبرة' : 'years';
}

/** City + country line, e.g. "عمّان · الأردن" / "Amman · Jordan". */
export function cityLine(agency: Agency, lang: Lang): string {
  const city = L(CITY_BY_ID[agency.city], lang) || agency.city;
  const country = agency.country === 'palestine'
    ? (lang === 'ar' ? 'فلسطين' : 'Palestine')
    : (lang === 'ar' ? 'الأردن' : 'Jordan');
  return `${city} · ${country}`;
}

/** A friendly street address derived from the agency city (no field for it). */
export function addressOf(agency: Agency, lang: Lang): string {
  const city = L(CITY_BY_ID[agency.city], lang) || agency.city;
  return lang === 'ar'
    ? `${L(agency.name, 'ar')}، ${city}`
    : `${L(agency.name, 'en')}, ${city}`;
}

/** Default bilingual working hours — same schedule the design shows. */
export function workingHours(lang: Lang): { day: string; hours: string; closed?: boolean }[] {
  if (lang === 'en') {
    return [
      { day: 'Sun – Thu', hours: '8:00 AM – 9:00 PM' },
      { day: 'Friday', hours: 'Closed', closed: true },
      { day: 'Saturday', hours: '10:00 AM – 8:00 PM' },
    ];
  }
  return [
    { day: 'الأحد - الخميس', hours: '8:00 ص - 9:00 م' },
    { day: 'الجمعة', hours: 'مغلق', closed: true },
    { day: 'السبت', hours: '10:00 ص - 8:00 م' },
  ];
}

/** Prefilled WhatsApp message for a general enquiry. */
export function enquiryMsg(agency: Agency, lang: Lang): string {
  const n = L(agency.name, lang);
  return lang === 'ar'
    ? `مرحبًا، أرغب بالاستفسار عن سيارة من ${n}`
    : `Hello, I'd like to ask about a car from ${n}`;
}

/** Prefilled WhatsApp message to book a specific car. */
export function bookCarMsg(agency: Agency, carName: string, year: number, lang: Lang): string {
  const n = L(agency.name, lang);
  return lang === 'ar'
    ? `مرحبًا، أرغب بحجز ${carName} ${year} من ${n}.`
    : `Hello, I'd like to book the ${carName} ${year} from ${n}.`;
}
