'use client';
/* ============================================================
   مشوار · Customer — Filters & Sort bottom sheets.
   Filters: category chips, price/day slider, transmission, fuel, seats.
   Sort: recommended / price / rating. Both edit a draft then apply.
   ============================================================ */
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Sheet, Chip, Button, Icon } from '@/components/ui';
import { CATEGORIES, currencyLabel } from '@maswahr/core';
import type { Currency } from '@maswahr/core';
import { useI18n } from './LangProvider';
import { DEFAULT_FILTERS, type Filters, type SortKey } from './filters';

function Row({ label, children }: { label: ReactNode; children: ReactNode }) {
  return <div style={{ marginBottom: 18 }}><div style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 10 }}>{label}</div>{children}</div>;
}

export function FiltersSheet({ open, onClose, filters, setFilters, cur }: {
  open: boolean; onClose: () => void; filters: Filters; setFilters: (f: Filters) => void; cur: Currency;
}) {
  const { t, lang } = useI18n();
  const [f, setF] = useState<Filters>(filters);
  useEffect(() => { if (open) setF(filters); }, [open, filters]);

  const toggleCat = (id: Filters['cats'][number]) => setF((p) => ({ ...p, cats: p.cats.includes(id) ? p.cats.filter((x) => x !== id) : [...p.cats, id] }));
  const gears = [{ v: 'any', l: t('any') }, { v: 'auto', l: t('auto') }, { v: 'manual', l: t('manual') }];
  const fuels = [{ v: 'any', l: t('any') }, { v: 'petrol', l: t('petrol') }, { v: 'hybrid', l: t('hybrid') }, { v: 'electric', l: t('electric') }, { v: 'diesel', l: t('diesel') }];

  return (
    <Sheet open={open} onClose={onClose} title={t('filters')}
      footer={<div style={{ display: 'flex', gap: 10 }}>
        <Button variant="secondary" onClick={() => setF(DEFAULT_FILTERS)} style={{ flex: 1 }}>{t('reset')}</Button>
        <Button onClick={() => { setFilters(f); onClose(); }} style={{ flex: 2 }}>{t('apply')}</Button>
      </div>}>
      <Row label={t('category')}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{CATEGORIES.map((c) => <Chip key={c.id} active={f.cats.includes(c.id)} onClick={() => toggleCat(c.id)}>{lang === 'ar' ? c.ar : c.en}</Chip>)}</div>
      </Row>
      <Row label={`${t('priceRange')}${f.pmax ? ` · ${t('from')} ${currencyLabel(cur, lang)} 0 – ${f.pmax}` : ''}`}>
        <input type="range" min={0} max={400} step={10} value={f.pmax || 400} onChange={(e) => setF((p) => ({ ...p, pmax: +e.target.value === 400 ? 0 : +e.target.value }))} style={{ width: '100%', accentColor: 'var(--primary)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--text-3)' }}><span>0</span><span>{f.pmax ? f.pmax : '400+'}</span></div>
      </Row>
      <Row label={t('transmission')}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{gears.map((g) => <Chip key={g.v} active={f.gear === g.v} onClick={() => setF((p) => ({ ...p, gear: g.v as Filters['gear'] }))}>{g.l}</Chip>)}</div>
      </Row>
      <Row label={t('fuel')}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{fuels.map((g) => <Chip key={g.v} active={f.fuel === g.v} onClick={() => setF((p) => ({ ...p, fuel: g.v as Filters['fuel'] }))}>{g.l}</Chip>)}</div>
      </Row>
      <Row label={t('seats')}>
        <div style={{ display: 'flex', gap: 8 }}>{[0, 2, 4, 5, 7].map((s) => <Chip key={s} active={f.seats === s} onClick={() => setF((p) => ({ ...p, seats: s }))}>{s === 0 ? t('any') : `${s}+`}</Chip>)}</div>
      </Row>
    </Sheet>
  );
}

export function SortSheet({ open, onClose, sort, setSort }: {
  open: boolean; onClose: () => void; sort: SortKey; setSort: (s: SortKey) => void;
}) {
  const { t } = useI18n();
  const opts: [SortKey, string][] = [['rec', 'sortRec'], ['priceLow', 'sortPriceLow'], ['priceHigh', 'sortPriceHigh'], ['rating', 'sortRating']];
  return (
    <Sheet open={open} onClose={onClose} title={t('sort')}>
      {opts.map(([v, k]) => (
        <button key={v} onClick={() => { setSort(v); onClose(); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '14px 4px', background: 'none', border: 'none', borderBottom: '1px solid var(--border)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, color: 'var(--text)', fontWeight: sort === v ? 700 : 500 }}>
          {t(k as never)}{sort === v && <Icon name="check" size={18} color="var(--primary)" />}
        </button>
      ))}
    </Sheet>
  );
}
