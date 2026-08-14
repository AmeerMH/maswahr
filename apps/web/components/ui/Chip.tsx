'use client';
/* ============================================================
   Chip — pill toggle for filters / category selectors.
   `active` paints it in the primary color.
   ============================================================ */
import type { ReactNode } from 'react';
import Icon from './Icon';

export type ChipProps = {
  active?: boolean;
  icon?: string;
  onClick?: () => void;
  children?: ReactNode;
};

export default function Chip({ active, icon, onClick, children }: ChipProps) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap',
        padding: '8px 14px', borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit',
        fontSize: 13, fontWeight: 600,
        border: active ? '1px solid var(--primary)' : '1px solid var(--border-strong)',
        background: active ? 'var(--primary)' : 'var(--surface)',
        color: active ? '#fff' : 'var(--text-2)',
        transition: 'all .14s ease',
      }}
    >
      {icon && <Icon name={icon} size={15} />}
      {children}
    </button>
  );
}
