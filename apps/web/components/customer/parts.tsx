'use client';
/* ============================================================
   مشوار · Customer — small shared presentational parts.
   Price tag, section label, favorite heart, spec tile, review item,
   back header, stepper, empty state, mini-stat. One per concern, all
   driven by theme tokens + the bilingual i18n context.
   ============================================================ */
import type { ReactNode } from 'react';
import { Icon, Button } from '@/components/ui';
import { currencyLabel } from '@maswahr/core';
import type { Currency, Lang, Review } from '@maswahr/core';
import { useI18n } from './LangProvider';

// ---------- Price tag (number + currency + optional /unit) ----------
export function PriceTag({ price, cur, unit, size = 20, strong = true }: {
  price: number; cur: Currency; unit?: string | null; size?: number; strong?: boolean;
}) {
  const { t, lang } = useI18n();
  return (
    <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 4 }}>
      <b style={{ fontWeight: 700, fontSize: size, color: strong ? 'var(--text)' : 'var(--text-2)', letterSpacing: '-0.01em' }}>{price}</b>
      <span style={{ fontSize: size * 0.62, color: 'var(--text-3)', fontWeight: 600 }}>{currencyLabel(cur, lang)}</span>
      {unit && <span style={{ fontSize: size * 0.6, color: 'var(--text-3)' }}>/ {t(unit as never)}</span>}
    </span>
  );
}

// ---------- Section label with optional action link ----------
export function SectionLabel({ children, action, onAction }: { children: ReactNode; action?: string; onAction?: () => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '2px 0 12px' }}>
      <h3 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{children}</h3>
      {action && <button onClick={onAction} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>{action}</button>}
    </div>
  );
}

// ---------- Favorite heart (stops propagation so it works on cards) ----------
export function Fav({ on, onClick, size = 18 }: { on: boolean; onClick: () => void; size?: number }) {
  return (
    <button onClick={(e) => { e.stopPropagation(); onClick(); }} style={{ width: size + 16, height: size + 16, borderRadius: 999, border: 'none', background: 'rgba(255,255,255,0.92)', boxShadow: '0 1px 4px rgba(16,24,40,.12)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon name="heart" size={size} color={on ? '#E5484D' : 'var(--text-3)'} fill={on} />
    </button>
  );
}

// ---------- Spec tile (icon + label + value) ----------
export function SpecTile({ icon, label, value }: { icon: string; label: string; value: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5, padding: 12, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }}>
      <Icon name={icon} size={18} color="var(--text-3)" />
      <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{label}</div>
      <div style={{ fontSize: 13.5, fontWeight: 700 }}>{value}</div>
    </div>
  );
}

// ---------- A single review (avatar initial + stars + text) ----------
export function ReviewItem({ r }: { r: Review }) {
  const { L } = useI18n();
  return (
    <div style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 32, height: 32, borderRadius: 999, background: 'var(--primary-tint)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>{L(r.name).charAt(0)}</div>
          <div><div style={{ fontSize: 13.5, fontWeight: 600 }}>{L(r.name)}</div><div style={{ fontSize: 11, color: 'var(--text-3)' }}>{L(r.when)}</div></div>
        </div>
        <div style={{ display: 'flex', gap: 1 }}>{Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" size={12} color={i < r.rating ? '#F59E0B' : 'var(--border-strong)'} fill />)}</div>
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, margin: '8px 0 0' }}>{L(r.text)}</p>
    </div>
  );
}

// ---------- Back header (sticky top bar with a back arrow) ----------
export function BackHeader({ title, onBack, right }: { title: ReactNode; onBack: () => void; right?: ReactNode }) {
  const { dir } = useI18n();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', borderBottom: '1px solid var(--border)', background: 'var(--surface)', position: 'sticky', top: 0, zIndex: 5, flexShrink: 0 }}>
      <button onClick={onBack} style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
        <Icon name="arrow-right" size={19} color="var(--text)" style={{ transform: dir === 'ltr' ? 'rotate(180deg)' : 'none' }} />
      </button>
      <div style={{ flex: 1, fontSize: 16, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>
      {right}
    </div>
  );
}

// ---------- Quantity stepper (used by extras) ----------
export function Stepper({ value, onChange, min = 0, max = 9 }: { value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  const b = { width: 30, height: 30, borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' } as const;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <button onClick={() => onChange(Math.max(min, value - 1))} style={{ ...b, opacity: value <= min ? 0.4 : 1 }}><Icon name="minus" size={15} color="var(--text)" /></button>
      <span style={{ minWidth: 18, textAlign: 'center', fontWeight: 700, fontSize: 14 }}>{value}</span>
      <button onClick={() => onChange(Math.min(max, value + 1))} style={{ ...b, opacity: value >= max ? 0.4 : 1 }}><Icon name="plus" size={15} color="var(--text)" /></button>
    </div>
  );
}

// ---------- Empty state (tabs with no content) ----------
export function EmptyState({ icon, text, action, onAction }: { icon: string; text: string; action: string; onAction: () => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: '70px 20px', textAlign: 'center' }}>
      <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={26} color="var(--text-3)" /></div>
      <div style={{ fontSize: 14, color: 'var(--text-3)' }}>{text}</div>
      <Button variant="secondary" onClick={onAction}>{action}</Button>
    </div>
  );
}

// ---------- Mini stat tile (agency header rating / cars / response) ----------
export function MiniStat({ icon, v, l }: { icon: string; v: ReactNode; l: string }) {
  return (
    <div style={{ padding: '11px 8px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, textAlign: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontWeight: 800, fontSize: 18 }}>{icon === 'star' && <Icon name="star" size={15} color="#F59E0B" fill />}{v}</div>
      <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginTop: 3 }}>{l}</div>
    </div>
  );
}

/** Small re-export so screens can size currency labels without re-importing core. */
export function curLabel(cur: Currency, lang: Lang): string {
  return currencyLabel(cur, lang);
}
