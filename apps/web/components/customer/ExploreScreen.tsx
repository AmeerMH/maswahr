'use client';
/* ============================================================
   مشوار · Customer — Explore (home).
   Location top bar + language switch, big headline, search, an
   Agencies/Cars segmented toggle, category quick-chips, a "top rated"
   rail and the full results grid. Filters & sort open in sheets.
   Data (cars + agencies) is loaded server-side and filtered here by the
   chosen country so switching location stays instant.
   ============================================================ */
import { useMemo, useState } from 'react';
import { Icon, Segmented, Chip } from '@/components/ui';
import { AGENCY_BY_ID, CATEGORIES, CITY_BY_ID } from '@maswahr/core';
import type { Agency, Car } from '@maswahr/core';
import { useI18n } from './LangProvider';
import { useLocation } from './useLocation';
import { useFavorites } from './useFavorites';
import { CarCard } from './CarCard';
import { AgencyCard } from './AgencyCard';
import { SectionLabel } from './parts';
import { LocationSheet } from './LocationSheet';
import { FiltersSheet, SortSheet } from './FiltersSheet';
import { DEFAULT_FILTERS, applyFilters, activeFilterCount, type Filters } from './filters';

export function ExploreScreen({ cars, agencies }: { cars: Car[]; agencies: Agency[] }) {
  const { t, L, lang, setLang } = useI18n();
  const { loc, pick, chosen, ready } = useLocation();
  const favs = useFavorites();

  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'cars' | 'agencies'>('cars');
  const [quickCat, setQuickCat] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [fOpen, setFOpen] = useState(false);
  const [sOpen, setSOpen] = useState(false);
  const [locOpen, setLocOpen] = useState(false);

  const cityObj = CITY_BY_ID[loc.city];

  // restrict to the chosen country, then apply filters + quick category + query
  const baseCars = useMemo(() => cars.filter((c) => AGENCY_BY_ID[c.agencyId]?.country === loc.country), [cars, loc.country]);
  const eff = useMemo<Filters>(() => ({ ...filters, cats: quickCat ? [quickCat as Filters['cats'][number]] : filters.cats }), [filters, quickCat]);
  const shownCars = applyFilters(baseCars, eff, query);
  const shownAgencies = agencies.filter((a) => a.country === loc.country && (!query || L(a.name).toLowerCase().includes(query.trim().toLowerCase())));
  const featured = useMemo(() => baseCars.filter((c) => c.available && c.rating >= 4.8).slice(0, 6), [baseCars]);
  const fCount = activeFilterCount(filters);

  return (
    <div style={{ paddingBottom: 18 }}>
      {/* top bar: location + language */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px 8px' }}>
        <button onClick={() => setLocOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: 7, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'start', padding: 0 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--primary-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="map-pin" size={18} color="var(--primary)" /></div>
          <div>
            <div style={{ fontSize: 10.5, color: 'var(--text-3)', fontWeight: 600 }}>{t('city')}</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 3 }}>{cityObj ? L(cityObj) : t(loc.country)} <Icon name="chevron-down" size={14} color="var(--text-2)" /></div>
          </div>
        </button>
        <button onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} style={{ height: 36, padding: '0 12px', borderRadius: 999, border: '1px solid var(--border-strong)', background: 'var(--surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13, fontFamily: 'inherit', color: 'var(--text)' }}>
          <Icon name="globe" size={16} color="var(--text-2)" />{lang === 'ar' ? 'EN' : 'عربي'}
        </button>
      </div>

      {/* headline */}
      <div style={{ padding: '4px 16px 12px' }}>
        <h2 style={{ fontSize: 23, fontWeight: 800, lineHeight: 1.25, letterSpacing: '-0.01em' }}>{lang === 'ar' ? 'استأجر سيارتك من أقرب معرض موثّق' : 'Rent from the nearest trusted agency'}</h2>
      </div>

      {/* search + filters */}
      <div style={{ padding: '0 16px 12px', display: 'flex', gap: 9 }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 9, padding: '11px 13px', background: 'var(--surface)', border: '1px solid var(--border-strong)', borderRadius: 12 }}>
          <Icon name="search" size={18} color="var(--text-3)" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('search_ph')} style={{ flex: 1, border: 'none', outline: 'none', background: 'none', fontFamily: 'inherit', fontSize: 14, color: 'var(--text)' }} />
        </div>
        <button onClick={() => setFOpen(true)} style={{ position: 'relative', width: 46, borderRadius: 12, border: '1px solid var(--border-strong)', background: 'var(--surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="sliders" size={19} color="var(--text)" />
          {fCount > 0 && <span style={{ position: 'absolute', top: -6, insetInlineEnd: -6, minWidth: 18, height: 18, borderRadius: 999, background: 'var(--primary)', color: '#fff', fontSize: 10.5, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--bg)' }}>{fCount}</span>}
        </button>
      </div>

      {/* cars / agencies toggle + sort */}
      <div style={{ padding: '0 16px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Segmented options={[{ v: 'cars', l: t('cars') }, { v: 'agencies', l: t('agencies') }]} value={mode} onChange={(v) => setMode(v as 'cars' | 'agencies')} />
        {mode === 'cars' && <button onClick={() => setSOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-2)', fontFamily: 'inherit', fontSize: 13, fontWeight: 600 }}><Icon name="sort" size={16} />{t('sort')}</button>}
      </div>

      {mode === 'cars' ? (
        <>
          {/* category quick chips */}
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '0 16px 4px', scrollbarWidth: 'none' }}>
            <Chip active={!quickCat} onClick={() => setQuickCat(null)}>{t('any')}</Chip>
            {CATEGORIES.map((c) => <Chip key={c.id} active={quickCat === c.id} onClick={() => setQuickCat(quickCat === c.id ? null : c.id)}>{lang === 'ar' ? c.ar : c.en}</Chip>)}
          </div>

          {/* top-rated rail (only on a clean view) */}
          {!query && !quickCat && fCount === 0 && (
            <>
              <div style={{ padding: '18px 16px 0' }}><SectionLabel>{t('topRated')}</SectionLabel></div>
              <div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 16px 4px', scrollbarWidth: 'none' }}>
                {featured.map((c) => <div key={c.id} style={{ width: 200, flexShrink: 0 }}><CarCard car={c} fav={favs.has(c.id)} onFav={() => favs.toggle(c.id)} /></div>)}
              </div>
            </>
          )}

          {/* all cars grid */}
          <div style={{ padding: '18px 16px 0' }}><SectionLabel>{t('allCars')} <span style={{ fontSize: 13, color: 'var(--text-3)', fontWeight: 500 }}>· {shownCars.length}</span></SectionLabel></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '0 16px' }}>
            {shownCars.map((c) => <CarCard key={c.id} car={c} fav={favs.has(c.id)} onFav={() => favs.toggle(c.id)} />)}
          </div>
          {shownCars.length === 0 && <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-3)', fontSize: 14 }}>{lang === 'ar' ? 'لا نتائج مطابقة' : 'No matching results'}</div>}
        </>
      ) : (
        <div style={{ padding: '8px 16px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {shownAgencies.map((a) => <AgencyCard key={a.id} agency={a} />)}
        </div>
      )}

      {/* sheets */}
      <LocationSheet open={locOpen} onClose={() => setLocOpen(false)} country={loc.country} city={loc.city} onPick={(c, ci) => { pick(c, ci); setLocOpen(false); }} />
      <FiltersSheet open={fOpen} onClose={() => setFOpen(false)} filters={filters} setFilters={setFilters} cur={loc.country === 'jordan' ? 'JOD' : 'ILS'} />
      <SortSheet open={sOpen} onClose={() => setSOpen(false)} sort={filters.sort} setSort={(s) => setFilters((p) => ({ ...p, sort: s }))} />

      {/* first-run onboarding: auto-open the location sheet */}
      {ready && !chosen && <LocationSheet open onClose={() => pick(loc.country, loc.city)} country={loc.country} city={loc.city} onPick={(c, ci) => pick(c, ci)} />}
    </div>
  );
}
