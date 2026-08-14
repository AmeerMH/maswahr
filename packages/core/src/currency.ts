/* ============================================================
   Currency helpers. Jordan prices in dinar (د.أ / JOD), Palestine in
   shekel (₪). The label follows the agency's currency and the UI language.
   ============================================================ */

import type { Currency, Lang } from './types';

/** Short currency label, matching the design (₪ for ILS, د.أ / JOD for JOD). */
export function currencyLabel(cur: Currency, lang: Lang): string {
  if (cur === 'ILS') return '₪';
  return lang === 'en' ? 'JOD' : 'د.أ';
}

/** Format an amount with its label, e.g. "88 د.أ" or "₪ 120". */
export function formatPrice(amount: number, cur: Currency, lang: Lang): string {
  const label = currencyLabel(cur, lang);
  const n = Math.round(amount).toLocaleString('en-US');
  // Dinar reads "<n> د.أ"; shekel commonly reads "₪ <n>".
  return cur === 'ILS' ? `${label} ${n}` : `${n} ${label}`;
}
