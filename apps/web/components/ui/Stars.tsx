'use client';
/* ============================================================
   Stars — a filled star + the numeric rating, optional (count).
   The amber star color is the rating accent (no semantic token
   maps to it exactly, so the design's #F59E0B is kept).
   ============================================================ */
import Icon from './Icon';

export type StarsProps = {
  value: number;
  size?: number;
  count?: number;
};

export default function Stars({ value, size = 13, count }: StarsProps) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      <Icon name="star" size={size} color="#F59E0B" fill />
      <b style={{ fontSize: size, fontWeight: 700, color: 'var(--text)' }}>{value.toFixed(1)}</b>
      {count != null && <span style={{ fontSize: size - 1, color: 'var(--text-3)' }}>({count})</span>}
    </span>
  );
}
