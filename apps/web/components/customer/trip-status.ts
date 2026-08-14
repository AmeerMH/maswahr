/* ============================================================
   مشوار · Customer — booking status -> color/label/icon map.
   Keyed by the app-level BookingStatus (pending/confirmed/active/
   completed/cancelled). Shared by Trips and Booking detail.
   ============================================================ */
import type { BookingStatus } from '@/lib/types';
import type { StrKey } from '@maswahr/core';

export const TSTAT: Record<BookingStatus, { k: StrKey; c: string; bg: string; icon: string }> = {
  pending: { k: 'st_pending', c: '#B45309', bg: 'var(--amber-tint)', icon: 'calendar-check' },
  confirmed: { k: 'st_confirmed', c: 'var(--primary)', bg: 'var(--primary-tint)', icon: 'calendar-check' },
  active: { k: 'st_active', c: 'var(--green)', bg: 'var(--green-tint)', icon: 'key' },
  completed: { k: 'st_done', c: 'var(--text-3)', bg: 'var(--bg)', icon: 'check-circle' },
  cancelled: { k: 'st_cancelled', c: 'var(--red)', bg: 'var(--red-tint)', icon: 'x-circle' },
};

/** Which Trips tab a status belongs to. */
export function tripBucket(status: BookingStatus): 'upcoming' | 'active' | 'past' {
  if (status === 'active') return 'active';
  if (status === 'pending' || status === 'confirmed') return 'upcoming';
  return 'past'; // completed + cancelled
}
