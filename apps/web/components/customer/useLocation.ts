'use client';
/* ============================================================
   مشوار · Customer — chosen country + city.
   Persisted to localStorage so Explore opens where the customer left off.
   Defaults to Amman / Jordan (matches the prototype). `ready` lets the
   onboarding sheet auto-open on a genuine first visit.
   ============================================================ */
import { useCallback, useEffect, useState } from 'react';
import type { Country } from '@maswahr/core';

const KEY = 'mishwar.loc';

export type Loc = { country: Country; city: string };
const DEFAULT: Loc = { country: 'jordan', city: 'amman' };

export function useLocation() {
  const [loc, setLoc] = useState<Loc>(DEFAULT);
  const [chosen, setChosen] = useState(true);   // has the user picked before?
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) { setLoc(JSON.parse(raw) as Loc); setChosen(true); }
      else setChosen(false);
    } catch { setChosen(false); }
    setReady(true);
  }, []);

  const pick = useCallback((country: Country, city: string) => {
    const next = { country, city };
    setLoc(next); setChosen(true);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
  }, []);

  return { loc, pick, chosen, ready };
}
