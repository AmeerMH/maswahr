'use client';
/* ============================================================
   Drawer — right-docked side panel for owner / admin.
   Docks to the inline-end (RTL-aware) and slides in via the
   `panelIn` keyframe; a dimmed backdrop fades in behind it.
   Used for add/edit forms, booking detail, verification, etc.
   Returns null when closed.
   ============================================================ */
import type { ReactNode } from 'react';
import Icon from './Icon';

export type DrawerProps = {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  width?: number;
  footer?: ReactNode;
  children?: ReactNode;
};

export default function Drawer({ open, onClose, title, width = 440, footer, children }: DrawerProps) {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 80, display: 'flex', justifyContent: 'flex-end' }}>
      {/* dim backdrop — tap to close */}
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(16,22,30,0.42)', animation: 'fadeIn .2s ease' }} />
      {/* the panel docks to the inline-end so it sits left in RTL, right in LTR */}
      <div style={{
        position: 'relative', insetInlineEnd: 0, width: '100%', maxWidth: width, height: '100%',
        background: 'var(--surface)', boxShadow: 'var(--shadow-lg)', display: 'flex', flexDirection: 'column',
        animation: 'panelIn .26s cubic-bezier(.2,.8,.2,1)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{title}</h3>
          <button className="ic-btn" onClick={onClose} aria-label="إغلاق">
            <Icon name="x" size={18} color="var(--text-2)" />
          </button>
        </div>
        <div style={{ overflow: 'auto', padding: 20, flex: 1 }}>{children}</div>
        {footer && <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border)' }}>{footer}</div>}
      </div>
    </div>
  );
}
