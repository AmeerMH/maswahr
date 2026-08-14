/* ============================================================
   لوحة المعرض — مساعدات العرض (عميل/خادم آمنة)
   أدوات صغيرة فوق @maswahr/core: تسميات عربية لوحدات التسعير، مدد الإيجار،
   ألوان حالة الحجز في التقويم، وألوان الأفاتار. لا منطق تسعير هنا — كله من core.
   ============================================================ */
import { rateUnits, type Rates, type PriceResult } from '@maswahr/core';

// ---------- تسميات وحدات التسعير بالعربية ----------
// core's breakdown items are { key, hours, count } بلا تسمية — نوفّرها هنا.
export function unitLabelAr(key: string, hours: number): string {
  if (key === 'hour') return 'ساعة';
  if (key === 'day') return 'يوم';
  if (key === 'week') return 'أسبوع';
  if (key === 'month') return 'شهر';
  // packages: pkg0, pkg1 … → "باقة N ساعات"
  return `باقة ${hours} ساعات`;
}

/** "2×يوم + 1×ساعة" — وصف مختصر لتركيبة السعر التي اختارها المحرّك. */
export function breakdownText(r: PriceResult | null): string {
  if (!r) return '';
  return r.breakdown.map((b) => `${b.count}×${unitLabelAr(b.key, b.hours)}`).join(' + ');
}

/** الوحدات المفعّلة كوسوم قصيرة (للجدول): ساعة/باقات/يومي/أسبوعي/شهري. */
export function enabledTags(r: Rates): string[] {
  const tags: string[] = [];
  if (r.hour?.enabled) tags.push('ساعة');
  if ((r.packages || []).some((p) => +p.hours > 0 && +p.price > 0)) tags.push('باقات');
  if (r.day?.enabled) tags.push('يومي');
  if (r.week?.enabled) tags.push('أسبوعي');
  if (r.month?.enabled) tags.push('شهري');
  return tags;
}

/** "يبدأ من X / وحدة" — أقل سعر معروض، بصيغة عربية جاهزة للعرض. */
export function fromRate(r: Rates): { price: number; unit: string } | null {
  const u = rateUnits(r);
  if (!u.length) return null;
  const hour = u.find((x) => x.key === 'hour');
  if (hour) return { price: hour.price, unit: 'ساعة' };
  const day = u.find((x) => x.key === 'day');
  if (day) return { price: day.price, unit: 'يوم' };
  const min = u.reduce((a, b) => (b.price < a.price ? b : a));
  return { price: min.price, unit: unitLabelAr(min.key, min.hours) };
}

// ---------- مدد الإيجار بالعربية ----------
export function arDays(d: number): string {
  return d === 1 ? 'يوم واحد' : d === 2 ? 'يومان' : d <= 10 ? `${d} أيام` : `${d} يومًا`;
}
export function arHours(h: number): string {
  return h === 1 ? 'ساعة' : h === 2 ? 'ساعتان' : h <= 10 ? `${h} ساعات` : `${h} ساعة`;
}
/** مدّة بالساعات → نصّ بشري: ساعات أو أيام (+ساعات إن لزم). */
export function durationText(hours: number): string {
  if (hours < 24) return arHours(hours);
  if (hours % 24 === 0) return arDays(hours / 24);
  return `${arDays(Math.floor(hours / 24))} و${arHours(hours % 24)}`;
}
export function hoursToDays(hours: number): number {
  return Math.max(1, Math.ceil(hours / 24));
}

// ---------- أفاتار العميل: لون ثابت من الاسم ----------
const AV_TINTS = ['#2457D6', '#7C3AED', '#0E9F9F', '#15803D', '#D97706', '#DB2777'];
export function avatarTint(name: string): string {
  let s = 0;
  for (const ch of name) s += ch.charCodeAt(0);
  return AV_TINTS[s % AV_TINTS.length];
}

// ---------- ألوان حالة الحجز (التقويم) ----------
export type CalStatus = 'upcoming' | 'active' | 'late' | 'done' | 'maint';
export const CAL_ST: Record<CalStatus, { ar: string; c: string; bg: string; bar: string; barBg: string; barBd: string }> = {
  upcoming: { ar: 'قادم', c: 'var(--primary)', bg: 'var(--primary-tint)', bar: '#2457D6', barBg: '#E2EAFB', barBd: '#C9D8F7' },
  active: { ar: 'نشط', c: 'var(--green)', bg: 'var(--green-tint)', bar: '#15803D', barBg: '#DCF0E2', barBd: '#BFE6CC' },
  late: { ar: 'متأخر', c: 'var(--red)', bg: 'var(--red-tint)', bar: '#DC2626', barBg: '#FAE0E0', barBd: '#F3C7C7' },
  done: { ar: 'مُكتمل', c: 'var(--text-2)', bg: 'var(--bg)', bar: '#9098A6', barBg: '#EEF0F3', barBd: '#E2E5EA' },
  maint: { ar: 'صيانة', c: 'var(--amber)', bg: 'var(--amber-tint)', bar: '#D97706', barBg: '#F7E8CF', barBd: '#EFD9B0' },
};

// ---------- التقويم: تقويم عربي مبسّط ----------
export const CAL_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
export const CAL_WD = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
export const CAL_WDS = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
