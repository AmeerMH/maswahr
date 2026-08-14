'use client';
/* ============================================================
   Button — the shared action button.
   variants: primary | secondary | ghost | danger | whatsapp | dark
   sizes:    sm | md | lg
   className 'btn btn-<variant>' so the hover rules in globals.css apply.
   ============================================================ */
import type { CSSProperties, ReactNode } from 'react';
import Icon from './Icon';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'whatsapp' | 'dark';
type Size = 'sm' | 'md' | 'lg';

export type ButtonProps = {
  variant?: Variant;
  size?: Size;
  icon?: string;        // leading icon name
  iconRight?: string;   // trailing icon name
  full?: boolean;       // stretch to 100% width
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  children?: ReactNode;
  style?: CSSProperties;
};

// padding / font-size / icon-size per size
const SIZES: Record<Size, { p: string; f: number; i: number }> = {
  sm: { p: '8px 13px', f: 13, i: 16 },
  md: { p: '11px 16px', f: 14.5, i: 18 },
  lg: { p: '14px 18px', f: 15.5, i: 19 },
};

// color / background / border per variant (all from theme tokens where one exists)
const VARIANTS: Record<Variant, CSSProperties> = {
  primary: { background: 'var(--primary)', color: '#fff', border: '1px solid var(--primary)' },
  secondary: { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border-strong)' },
  ghost: { background: 'transparent', color: 'var(--text-2)', border: '1px solid transparent' },
  danger: { background: 'var(--surface)', color: 'var(--red)', border: '1px solid var(--red-border)' },
  // WhatsApp keeps its brand green (no token for it by design).
  whatsapp: { background: '#25D366', color: '#06351A', border: '1px solid #25D366' },
  dark: { background: 'var(--text)', color: '#fff', border: '1px solid var(--text)' },
};

export default function Button({
  variant = 'primary', size = 'md', icon, iconRight, full, disabled, onClick, type = 'button', children, style,
}: ButtonProps) {
  const s = SIZES[size];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={'btn btn-' + variant}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        cursor: disabled ? 'default' : 'pointer', padding: s.p, fontSize: s.f, fontWeight: 600,
        borderRadius: 11, fontFamily: 'inherit', width: full ? '100%' : undefined,
        opacity: disabled ? 0.5 : 1, whiteSpace: 'nowrap', transition: 'all .14s ease',
        ...VARIANTS[variant], ...style,
      }}
    >
      {/* the WhatsApp glyph reads better filled */}
      {icon && <Icon name={icon} size={s.i} fill={icon === 'whatsapp'} />}
      {children}
      {iconRight && <Icon name={iconRight} size={s.i} />}
    </button>
  );
}
