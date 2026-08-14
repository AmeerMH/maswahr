'use client';
/* ============================================================
   Fleet — قسم الأسطول: فلتر الفئات + شبكة السيارات.
   A horizontal category filter ("All" + the categories present in this
   agency's fleet) and a responsive grid of CarCards. Filtering is local
   client state; opening a card bubbles up to the page shell (modal).
   ============================================================ */
import { useMemo, useState } from 'react';
import type { Agency, Car, CategoryId, Lang } from '@maswahr/core';
import { L, CATEGORIES } from '@maswahr/core';
import { as } from './strings';
import CarCard from './CarCard';

type Props = { agency: Agency; cars: Car[]; lang: Lang; onOpen: (car: Car) => void };
type Filter = 'all' | CategoryId;

export default function Fleet({ agency, cars, lang, onOpen }: Props) {
  const [cat, setCat] = useState<Filter>('all');

  // only offer category chips that actually exist in this fleet
  const chips = useMemo(() => {
    const present = new Set(cars.map((c) => c.category));
    return [
      { id: 'all' as Filter, label: as('all', lang) },
      ...CATEGORIES.filter((c) => present.has(c.id)).map((c) => ({ id: c.id as Filter, label: L(c, lang) })),
    ];
  }, [cars, lang]);

  const shown = cat === 'all' ? cars : cars.filter((c) => c.category === cat);

  return (
    <div id="fleet" style={{ maxWidth: 1080, margin: '0 auto', padding: '44px 20px 0', scrollMarginTop: 60 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>{as('fleet', lang)}</h2>
        <span style={{ fontSize: 13.5, color: 'var(--text-3)' }}>{shown.length} {as('carsAvailable', lang)}</span>
      </div>

      {/* category filter */}
      <div style={{ display: 'flex', gap: 9, marginTop: 18, overflowX: 'auto', paddingBottom: 4 }}>
        {chips.map((c) => {
          const active = cat === c.id;
          return (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className="chip"
              style={{
                whiteSpace: 'nowrap', padding: '9px 16px', borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit',
                fontSize: 13.5, fontWeight: 600,
                border: active ? '1px solid var(--primary)' : '1px solid var(--border-strong)',
                background: active ? 'var(--primary)' : 'var(--surface)',
                color: active ? '#fff' : 'var(--text-2)', transition: 'all .14s ease',
              }}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {/* grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 18, marginTop: 22 }}>
        {shown.map((c) => <CarCard key={c.id} car={c} agency={agency} lang={lang} onOpen={onOpen} />)}
      </div>
    </div>
  );
}
