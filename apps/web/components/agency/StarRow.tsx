'use client';
/* ============================================================
   StarRow — صف من 5 نجوم تُملأ حسب التقييم المقرّب.
   The UI kit's <Stars> shows one star + a number; the agency page
   design wants the classic 5-star row, so this is a small local bit.
   ============================================================ */
import { Icon } from '@/components/ui';

export default function StarRow({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span style={{ display: 'inline-flex', gap: 1.5 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon
          key={i}
          name="star"
          size={size}
          fill
          color={i <= Math.round(value) ? '#F59E0B' : '#DDE1E8'}
        />
      ))}
    </span>
  );
}
