'use client';
/* ============================================================
   مشوار · Customer — saved cars (favorites).
   Client-side only, persisted to localStorage so the Saved tab and the
   hearts on cards stay in sync across route changes. Seeded with a couple
   of demo favorites on first run, matching the prototype.
   ============================================================ */
import { useCallback, useEffect, useState } from 'react';

const KEY = 'mishwar.favs';

export function useFavorites() {
  const [favs, setFavs] = useState<string[]>([]);

  // load once on mount (seed demo favorites the first time)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      setFavs(raw ? (JSON.parse(raw) as string[]) : ['c4', 'c6']);
    } catch {
      setFavs(['c4', 'c6']);
    }
  }, []);

  const persist = useCallback((next: string[]) => {
    setFavs(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore quota */ }
  }, []);

  const toggle = useCallback((id: string) => {
    setFavs((cur) => {
      const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const has = useCallback((id: string) => favs.includes(id), [favs]);

  return { favs, has, toggle, setFavs: persist };
}
