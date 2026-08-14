'use client';
/* ============================================================
   CarImage — Unsplash photo for a car, chosen by its category.
   - Photo pools are kept from the customer prototype (per category).
   - The English model label sits in a corner chip.
   - On image load error we fall back to a tinted dotted placeholder
     using CATEGORY_TINT from @maswahr/core.
   ============================================================ */
import { useState } from 'react';
import type { Car } from '@maswahr/core';
import { CATEGORY_TINT } from '@maswahr/core';
import Icon from './Icon';

// Unsplash photo ids per category (kept from customer/ui.jsx).
const POOL: Record<string, string[]> = {
  economy: ['1494976388531-d1058494cdd8', '1560958089-b8a1929cea89'],
  family: ['1570125909232-eb263c188f7e', '1494976388531-d1058494cdd8'],
  suv: ['1519641471654-76ce0107ad1b', '1606664515524-ed2f786a0bd6'],
  luxury: ['1503376780353-7e6692767b70', '1605559424843-9e4c228bf1c2', '1552519507-da3b142c6e3d'],
  van: ['1519641471654-76ce0107ad1b', '1570125909232-eb263c188f7e'],
  ev: ['1617704548623-340376564e68', '1560958089-b8a1929cea89'],
};

export type CarImageProps = {
  car: Car;
  height?: number;
  big?: boolean;          // larger fallback glyph
  radius?: number;
  interactive?: boolean;  // show the model-label chip over the photo
};

export default function CarImage({ car, height = 130, big, radius = 14, interactive }: CarImageProps) {
  const [failed, setFailed] = useState(false);
  const tint = CATEGORY_TINT[car.category] || 'var(--primary)';
  const label = car.name.en;

  // pick a stable photo from the category pool using the car id digits
  const pool = POOL[car.category] || POOL.family;
  const seedN = parseInt(String(car.id).replace(/\D/g, '') || '1', 10);
  const src = `https://images.unsplash.com/photo-${pool[seedN % pool.length]}?w=640&q=60&auto=format&fit=crop`;

  // --- graceful fallback: tinted dotted placeholder with the model label ---
  if (failed) {
    return (
      <div style={{
        position: 'relative', height, borderRadius: radius, overflow: 'hidden',
        background: `linear-gradient(160deg, ${tint}14, ${tint}06)`, border: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.5,
          backgroundImage: `radial-gradient(${tint}22 1px, transparent 1px)`, backgroundSize: '14px 14px',
          maskImage: 'radial-gradient(circle at 50% 50%, #000, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, #000, transparent 78%)',
        }} />
        <Icon name="car-front" size={big ? 92 : 50} color={tint} sw={1.3} style={{ opacity: 0.85, position: 'relative' }} />
        <span style={{ position: 'absolute', bottom: 8, insetInlineEnd: 10, fontSize: 9.5, fontWeight: 600, color: tint, opacity: 0.7, letterSpacing: '0.02em' }}>{label}</span>
      </div>
    );
  }

  // --- the photo ---
  return (
    <div style={{ position: 'relative', height, borderRadius: radius, overflow: 'hidden', border: '1px solid var(--border)', background: `linear-gradient(160deg, ${tint}12, ${tint}06)` }}>
      <img
        src={src}
        alt={label}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
      {interactive && (
        <span style={{ position: 'absolute', bottom: 8, insetInlineEnd: 10, padding: '3px 8px', borderRadius: 999, background: 'rgba(255,255,255,0.9)', fontSize: 10, fontWeight: 600, color: 'var(--text-2)' }}>{label}</span>
      )}
    </div>
  );
}
