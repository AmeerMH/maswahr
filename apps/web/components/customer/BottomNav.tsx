'use client';
/* ============================================================
   مشوار · Customer — persistent bottom navigation.
   Explore / Trips / Saved / Account. The active tab is derived from
   the pathname; the Saved heart fills when active (matches the design).
   ============================================================ */
import { usePathname, useRouter } from 'next/navigation';
import { Icon } from '@/components/ui';
import { useI18n } from './LangProvider';
import type { StrKey } from '@maswahr/core';

const ITEMS: { id: StrKey; icon: string; href: string }[] = [
  { id: 'explore', icon: 'compass', href: '/app' },
  { id: 'trips', icon: 'calendar-check', href: '/app/trips' },
  { id: 'saved', icon: 'heart', href: '/app/saved' },
  { id: 'account', icon: 'user', href: '/app/account' },
];

export function BottomNav() {
  const { t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();

  // active when the path equals the tab href (explore is the /app root)
  const activeOf = (href: string) => (href === '/app' ? pathname === '/app' : pathname.startsWith(href));

  return (
    <div style={{ display: 'flex', borderTop: '1px solid var(--border)', background: 'var(--surface)', flexShrink: 0 }}>
      {ITEMS.map((it) => {
        const on = activeOf(it.href);
        return (
          <button key={it.id} onClick={() => router.push(it.href)} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '9px 0 11px', background: 'none', border: 'none', cursor: 'pointer', color: on ? 'var(--primary)' : 'var(--text-3)' }}>
            <Icon name={it.icon} size={22} sw={on ? 2.1 : 1.7} fill={on && it.id === 'saved'} />
            <span style={{ fontSize: 11, fontWeight: on ? 700 : 500 }}>{t(it.id)}</span>
          </button>
        );
      })}
    </div>
  );
}
