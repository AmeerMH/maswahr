'use client';
/* ============================================================
   Reviews — آراء العملاء.
   Left: an aggregate rating card (big number, stars, "verified" badge).
   Right: a stack of individual review cards (avatar, name + verified tick,
   car + relative time, stars, body). Reviews are real DB rows; the car name
   resolves to the page language, the "when" label is computed from createdAt.
   ============================================================ */
import type { Agency, Car, Lang } from '@maswahr/core';
import { L } from '@maswahr/core';
import { Icon, CoAvatar } from '@/components/ui';
import StarRow from './StarRow';
import { as } from './strings';
import type { ReviewRow } from '@/lib/types';

type Props = { agency: Agency; reviews: ReviewRow[]; cars: Car[]; lang: Lang };

// stable palette for reviewer avatars (cycled by index)
const TINTS = ['#2457D6', '#7C3AED', '#0E9F9F', '#15803D', '#D97706', '#DB2777'];

/** "قبل يومين" / "2 days ago" from an ISO date. */
function relWhen(iso: string, lang: Lang): string {
  const days = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 86_400_000));
  if (lang === 'en') {
    if (days <= 0) return 'today';
    if (days === 1) return '1 day ago';
    if (days < 7) return `${days} days ago`;
    const w = Math.round(days / 7);
    if (w === 1) return '1 week ago';
    if (days < 30) return `${w} weeks ago`;
    const m = Math.round(days / 30);
    return m === 1 ? '1 month ago' : `${m} months ago`;
  }
  if (days <= 0) return 'اليوم';
  if (days === 1) return 'قبل يوم';
  if (days === 2) return 'قبل يومين';
  if (days < 7) return `قبل ${days} أيام`;
  const w = Math.round(days / 7);
  if (w === 1) return 'قبل أسبوع';
  if (days < 30) return `قبل ${w} أسابيع`;
  const m = Math.round(days / 30);
  return m === 1 ? 'قبل شهر' : `قبل ${m} أشهر`;
}

export default function Reviews({ agency, reviews, cars, lang }: Props) {
  if (reviews.length === 0) return null;
  const carName = (id: string) => {
    const c = cars.find((x) => x.id === id);
    return c ? L(c.name, lang) : '';
  };

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '48px 20px 0' }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>{as('customerReviews', lang)}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(220px,300px) 1fr', gap: 22, marginTop: 20, alignItems: 'start' }}>
        {/* aggregate card */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 18, padding: 24, textAlign: 'center' }}>
          <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.02em' }}>{agency.rating.toFixed(1)}</div>
          <div style={{ marginTop: 12 }}><StarRow value={agency.rating} size={20} /></div>
          <div style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 10 }}>{as('basedOn', lang)} {agency.reviews} {as('verifiedReview', lang)}</div>
          {agency.verified && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 16, padding: '7px 14px', borderRadius: 999, background: 'var(--green-tint)', color: 'var(--green)', fontSize: 12.5, fontWeight: 700 }}>
              <Icon name="shield-check" size={15} color="var(--green)" />{as('verifiedAgency', lang)}
            </div>
          )}
        </div>

        {/* individual reviews */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {reviews.map((r, i) => (
            <div key={r.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                <CoAvatar name={r.customerName} tint={TINTS[i % TINTS.length]} size={40} radius={999} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 14.5, fontWeight: 700 }}>{r.customerName}</span>
                    <Icon name="check-circle" size={13} color="var(--green)" />
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{carName(r.carId)} · {relWhen(r.createdAt, lang)}</div>
                </div>
                <StarRow value={r.rating} size={14} />
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.65, margin: '12px 0 0' }}>{r.text}</p>
              {r.reply && (
                <div style={{ marginTop: 12, padding: '10px 14px', background: 'var(--bg)', borderRadius: 12, borderInlineStart: '3px solid var(--primary)' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>{L(agency.name, lang)}</div>
                  <p style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.6, margin: '4px 0 0' }}>{r.reply}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
