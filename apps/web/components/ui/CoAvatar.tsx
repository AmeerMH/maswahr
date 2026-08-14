'use client';
/* ============================================================
   CoAvatar — gradient initial avatar for an agency/company.
   `name` may be a plain string or a Localized {ar,en}; we take
   the first meaningful letter (dropping a leading ال/Al-/شركة).
   `tint` is the brand accent hex (from Agency.tint).
   ============================================================ */
import type { Localized } from '@maswahr/core';

export type CoAvatarProps = {
  name: Localized | string;
  tint: string;
  size?: number;
  radius?: number;
};

export default function CoAvatar({ name, tint, size = 46, radius = 12 }: CoAvatarProps) {
  // prefer Arabic label when a Localized object is given
  const label = typeof name === 'string' ? name : (name?.ar || name?.en || '');
  const initial = (label || '?').replace(/^(ال|Al-?|شركة)\s*/i, '').charAt(0);
  return (
    <div style={{
      width: size, height: size, borderRadius: radius, flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 700, fontSize: size * 0.42, color: '#fff',
      background: `linear-gradient(140deg, ${tint}, ${tint}cc)`,
    }}>
      {initial}
    </div>
  );
}
