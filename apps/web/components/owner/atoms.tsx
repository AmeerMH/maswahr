'use client';
/* ============================================================
   لوحة المعرض — ذرّات واجهة صغيرة مشتركة
   Toggle (مفتاح التسعير) · CarThumb (صورة سيارة بديلة حسب الفئة) ·
   CustAvatar (أفاتار العميل بالحرف الأول). الأيقونات من @/components/ui.
   ============================================================ */
import { CATEGORY_TINT, type CategoryId } from '@maswahr/core';
import { Icon } from '@/components/ui';
import { avatarTint } from './lib';

// ---------- مفتاح تشغيل/إيقاف ----------
export function Toggle({ on, onChange, size = 'md' }: { on: boolean; onChange: (v: boolean) => void; size?: 'sm' | 'md' }) {
  const W = size === 'sm' ? 38 : 42;
  const K = size === 'sm' ? 18 : 20;
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      style={{
        width: W, height: K + 4, borderRadius: 999, border: 'none', cursor: 'pointer', padding: 2, flexShrink: 0,
        background: on ? 'var(--primary)' : 'var(--border-strong)', transition: 'background .16s ease',
        display: 'flex', justifyContent: on ? 'flex-end' : 'flex-start',
      }}
      aria-pressed={on}
    >
      <span style={{ width: K, height: K, borderRadius: 999, background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,.2)' }} />
    </button>
  );
}

// ---------- صورة سيارة بديلة (Placeholder) حسب الفئة ----------
export function CarThumb({ category, size = 46, radius = 9 }: { category: CategoryId; size?: number; radius?: number }) {
  const t = CATEGORY_TINT[category] || 'var(--primary)';
  return (
    <div style={{
      width: size, height: size, borderRadius: radius, flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: t + '12', border: '1px solid ' + t + '22',
    }}>
      <Icon name="car-front" size={size * 0.5} color={t} sw={1.6} />
    </div>
  );
}

// ---------- أفاتار العميل (حرف أوّل + لون ثابت) ----------
export function CustomerAvatar({ name, size = 40, font }: { name: string; size?: number; font?: number }) {
  const tint = avatarTint(name);
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.28, flexShrink: 0,
      background: tint + '18', color: tint, display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 700, fontSize: font ?? size * 0.4,
    }}>
      {(name.trim()[0] || '?')}
    </div>
  );
}
