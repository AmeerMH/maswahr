'use client';
/* ============================================================
   مشوار · Customer — the phone-frame shell.
   On desktop: a centered ~430px "phone" floating on a soft radial
   background. On mobile/webview: it fills the screen edge-to-edge.
   The bottom nav shows on the four main tabs only (detail/flow screens
   are full-bleed with their own back header).
   ============================================================ */
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { BottomNav } from './BottomNav';

// the four tab roots that keep the bottom nav
const TAB_PATHS = new Set(['/app', '/app/trips', '/app/saved', '/app/account']);

export function CustomerShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const showNav = TAB_PATHS.has(pathname);

  return (
    // outer: soft radial backdrop, centers the phone on large screens
    <div style={{
      minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(130% 100% at 50% 0%, #E9ECF2 0%, #DFE3EA 60%)',
      padding: 'var(--frame-pad, 0)',
    }}>
      {/* the phone frame itself */}
      <div className="phone-frame" style={{
        width: '100%', maxWidth: 430, height: '100dvh', maxHeight: 'var(--frame-h, 100dvh)',
        display: 'flex', flexDirection: 'column', background: 'var(--bg)', color: 'var(--text)',
        overflow: 'hidden', position: 'relative',
      }}>
        {/* the scrolling app body */}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
          {children}
        </div>
        {showNav && <BottomNav />}
      </div>
    </div>
  );
}
