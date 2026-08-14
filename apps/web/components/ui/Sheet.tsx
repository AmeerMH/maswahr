'use client';
/* ============================================================
   Sheet — mobile bottom sheet (customer app).
   Positioned absolute/inset-0 so it fills the centered phone
   frame; slides up via the `sheetUp` keyframe in globals.css.
   Returns null when closed.
   ============================================================ */
import type { ReactNode } from 'react';
import Icon from './Icon';

export type SheetProps = {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
};

export default function Sheet({ open, onClose, title, footer, children }: SheetProps) {
  if (!open) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 60, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      {/* dim backdrop — tap to close */}
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(16,22,30,0.42)' }} />
      <div style={{
        position: 'relative', background: 'var(--surface)', borderTopLeftRadius: 22, borderTopRightRadius: 22,
        maxHeight: '90%', display: 'flex', flexDirection: 'column',
        animation: 'sheetUp .26s cubic-bezier(.2,.8,.2,1)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px 12px', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 9, border: 'none', background: 'var(--bg)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="x" size={18} color="var(--text-2)" />
          </button>
        </div>
        <div style={{ overflow: 'auto', padding: 18, flex: 1 }}>{children}</div>
        {footer && <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)' }}>{footer}</div>}
      </div>
    </div>
  );
}
