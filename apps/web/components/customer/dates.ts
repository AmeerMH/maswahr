/* ============================================================
   مشوار · Customer — date/time helpers (pure, no React).
   Month/weekday names in both languages + duration math used by the
   pickup/return range picker and the live price calculation.
   ============================================================ */
import type { Lang } from '@maswahr/core';

export const MONTHS: Record<Lang, string[]> = {
  ar: ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
export const WD: Record<Lang, string[]> = {
  ar: ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'],
  en: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
};

/** "3 آذار" / "3 March" — a friendly day label. */
export function fmtDay(d: Date | null, lang: Lang): string {
  return d ? `${d.getDate()} ${MONTHS[lang][d.getMonth()]}` : '—';
}

/** Whole-hour clock, e.g. 9 -> "09:00". */
export function fmtTime(h: number): string {
  return `${String(h).padStart(2, '0')}:00`;
}

/** Total hours between a (start day + start hour) and (end day + end hour). */
export function durationHours(sd: Date | null, sh: number, ed: Date | null, eh: number): number {
  if (!sd || !ed) return 0;
  const s = new Date(sd); s.setHours(sh, 0, 0, 0);
  const e = new Date(ed); e.setHours(eh, 0, 0, 0);
  return Math.max(0, (e.getTime() - s.getTime()) / 3_600_000);
}

/** Human duration: "5 ساعات" under a day, otherwise "3 أيام". */
export function durLabel(hours: number, lang: Lang): string {
  if (hours <= 0) return '—';
  if (hours < 24) {
    const h = Math.round(hours);
    return lang === 'ar' ? `${h} ${h === 1 ? 'ساعة' : 'ساعات'}` : `${h} ${h === 1 ? 'hr' : 'hrs'}`;
  }
  const d = Math.round(hours / 24);
  return lang === 'ar' ? `${d} ${d === 1 ? 'يوم' : 'أيام'}` : `${d} ${d === 1 ? 'day' : 'days'}`;
}

/** The date-range value carried through car detail -> booking. */
export type DateRange = { start: string | null; end: string | null; startH: number; endH: number };

/** Hydrate the ISO strings we keep in URL/state back into Date objects. */
export function toDate(iso: string | null): Date | null {
  return iso ? new Date(iso) : null;
}
