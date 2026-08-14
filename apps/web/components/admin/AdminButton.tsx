'use client';
/* ============================================================
   مشوار · كونسول الإدارة — Button.
   منقول من admin/ui.jsx. يضيف نغمة "green" (اعتماد) غير الموجودة في
   زر الـ UI kit المشترك، ويستخدم AdminIcon لمجموعة أيقونات الإدارة.
   variants: primary · secondary · ghost · danger · green
   ============================================================ */
import type { CSSProperties, ReactNode } from 'react';
import AdminIcon from './AdminIcon';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'green';
type Size = 'sm' | 'md' | 'lg';

export type AdminButtonProps = {
  variant?: Variant;
  size?: Size;
  icon?: string;
  iconRight?: string;
  full?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  children?: ReactNode;
  style?: CSSProperties;
};

const SIZES: Record<Size, { p: string; fs: number; ic: number }> = {
  sm: { p: '7px 12px', fs: 13, ic: 15 },
  md: { p: '9px 15px', fs: 14, ic: 17 },
  lg: { p: '12px 20px', fs: 15, ic: 18 },
};

const VARIANTS: Record<Variant, CSSProperties> = {
  primary: { background: 'var(--primary)', color: '#fff', border: '1px solid var(--primary)' },
  secondary: { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border-strong)' },
  ghost: { background: 'transparent', color: 'var(--text-2)', border: '1px solid transparent' },
  danger: { background: 'var(--surface)', color: 'var(--red)', border: '1px solid var(--red-border)' },
  green: { background: 'var(--green)', color: '#fff', border: '1px solid var(--green)' },
};

export default function AdminButton({
  variant = 'primary', size = 'md', icon, iconRight, full, disabled, onClick, type = 'button', children, style,
}: AdminButtonProps) {
  const s = SIZES[size];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={'btn btn-' + variant}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7,
        cursor: disabled ? 'default' : 'pointer', padding: s.p, fontSize: s.fs, fontWeight: 600,
        borderRadius: 9, fontFamily: 'inherit', width: full ? '100%' : undefined,
        opacity: disabled ? 0.5 : 1, whiteSpace: 'nowrap', transition: 'all .14s ease',
        ...VARIANTS[variant], ...style,
      }}
    >
      {icon && <AdminIcon name={icon} size={s.ic} />}
      {children}
      {iconRight && <AdminIcon name={iconRight} size={s.ic} />}
    </button>
  );
}
