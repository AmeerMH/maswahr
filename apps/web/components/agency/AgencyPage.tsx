'use client';
/* ============================================================
   AgencyPage — الغلاف التفاعلي لصفحة المعرض العامة.
   Holds the page language (default AR) + RTL/LTR direction, the
   scroll-driven sticky header, and the selected-car modal. Composes all
   the sections. Data (agency, cars, reviews) is fetched in the server
   page and passed down as props.
   The root sets its own dir/lang so the English toggle renders LTR even
   though the document <html> stays RTL.
   ============================================================ */
import { useEffect, useState } from 'react';
import type { Agency, Car, Lang } from '@maswahr/core';
import { dir } from '@maswahr/core';
import type { ReviewRow } from '@/lib/types';
import StickyHeader from './StickyHeader';
import Hero from './Hero';
import Fleet from './Fleet';
import CarModal from './CarModal';
import Reviews from './Reviews';
import Location from './Location';
import Footer from './Footer';

type Props = { agency: Agency; cars: Car[]; reviews: ReviewRow[] };

export default function AgencyPage({ agency, cars, reviews }: Props) {
  const [lang, setLang] = useState<Lang>('ar'); // default Arabic
  const [car, setCar] = useState<Car | null>(null);
  const [showHeader, setShowHeader] = useState(false);

  // sticky header appears once the hero scrolls away
  useEffect(() => {
    const onScroll = () => setShowHeader(window.scrollY > 320);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div dir={dir(lang)} lang={lang} style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* page-scoped hover polish — these class hooks aren't in foundation globals.css */}
      <style>{`
        .car-card{transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}
        .car-card:hover{transform:translateY(-3px);box-shadow:var(--shadow-card);border-color:var(--border-strong)}
        .cta:hover{filter:brightness(1.05)}
        .chip:hover{border-color:var(--primary)!important}
      `}</style>
      <StickyHeader agency={agency} lang={lang} show={showHeader} />
      <Hero agency={agency} lang={lang} onLang={setLang} />
      <Fleet agency={agency} cars={cars} lang={lang} onOpen={setCar} />
      <Reviews agency={agency} reviews={reviews} cars={cars} lang={lang} />
      <Location agency={agency} lang={lang} />
      <Footer agency={agency} lang={lang} />
      {car && <CarModal car={car} agency={agency} lang={lang} onClose={() => setCar(null)} />}
    </div>
  );
}
