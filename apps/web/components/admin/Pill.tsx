/* ============================================================
   مشوار · كونسول الإدارة — Pill (شارة حالة صغيرة).
   منقولة من admin/ui.jsx. نغمات: neutral · blue · green · amber · red ·
   violet · cyan. تستخدم tokens الأساسية، وللبنفسجي/السماوي قيم التصميم.
   ============================================================ */
import type { ReactNode } from 'react';
import AdminIcon from './AdminIcon';
import { VIOLET, CYAN } from './theme';

export type PillTone = 'neutral' | 'blue' | 'green' | 'amber' | 'red' | 'violet' | 'cyan';

const TONES: Record<PillTone, { c: string; bg: string }> = {
  neutral: { c: 'var(--text-2)', bg: 'var(--bg)' },
  blue: { c: 'var(--primary)', bg: 'var(--primary-tint)' },
  green: { c: 'var(--green)', bg: 'var(--green-tint)' },
  amber: { c: 'var(--amber)', bg: 'var(--amber-tint)' },
  red: { c: 'var(--red)', bg: 'var(--red-tint)' },
  violet: { c: VIOLET, bg: '#F1ECFD' },
  cyan: { c: CYAN, bg: '#E2F5F9' },
};

export type PillProps = {
  tone?: PillTone;
  children: ReactNode;
  dot?: boolean;
  icon?: string;
};

export default function Pill({ tone = 'neutral', children, dot, icon }: PillProps) {
  const t = TONES[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px',
      borderRadius: 999, fontSize: 12, fontWeight: 600, color: t.c, background: t.bg, whiteSpace: 'nowrap',
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 99, background: t.c }} />}
      {icon && <AdminIcon name={icon} size={12} color={t.c} />}
      {children}
    </span>
  );
}
