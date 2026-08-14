'use client';
/* ============================================================
   StatusBadge — fleet state pill (Arabic labels).
   available -> متاحة (green) · rented -> مؤجّرة (primary) ·
   maintenance -> تحت الصيانة (amber).
   ============================================================ */

export type FleetStatus = 'available' | 'rented' | 'maintenance';

// label + token colors per state; dot uses the saturated swatch.
const STATUS: Record<FleetStatus, { ar: string; c: string; bg: string; dot: string }> = {
  available: { ar: 'متاحة', c: 'var(--green)', bg: 'var(--green-tint)', dot: '#16A34A' },
  rented: { ar: 'مؤجّرة', c: 'var(--primary)', bg: 'var(--primary-tint)', dot: '#2457D6' },
  maintenance: { ar: 'تحت الصيانة', c: 'var(--amber)', bg: 'var(--amber-tint)', dot: '#D97706' },
};

export type StatusBadgeProps = { status: FleetStatus };

export default function StatusBadge({ status }: StatusBadgeProps) {
  const s = STATUS[status] ?? STATUS.available;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px',
      borderRadius: 999, fontSize: 12.5, fontWeight: 600, color: s.c, background: s.bg,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 99, background: s.dot }} />
      {s.ar}
    </span>
  );
}
