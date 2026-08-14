'use client';
/* ============================================================
   مشوار · كونسول الإدارة — متصفّح الحجوزات (فلترة + تصدير CSV).
   منقول من admin/pages2.jsx (BookingsPage). فلاتر تبويب بالحالة،
   وتصدير CSV من جانب العميل (دون تبعيات). يعيد استخدام BookingsTable.
   ============================================================ */
import { useMemo, useState } from 'react';
import { L, currencyLabel } from '@maswahr/core';
import type { Booking, BookingStatus } from '@/lib/types';
import Card from '../Card';
import Tabs from '../Tabs';
import AdminButton from '../AdminButton';
import BookingsTable from '../BookingsTable';

const TABS = [
  { id: 'all', l: 'الكل' }, { id: 'active', l: 'نشطة' }, { id: 'confirmed', l: 'مؤكّدة' },
  { id: 'completed', l: 'مكتملة' }, { id: 'cancelled', l: 'ملغاة' },
];

// تهريب حقل CSV (يلفّه باقتباس مزدوج عند الحاجة)
function csvCell(s: string | number): string {
  const v = String(s);
  return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}

export default function BookingsBrowser({ bookings }: { bookings: Booking[] }) {
  const [filter, setFilter] = useState<'all' | BookingStatus>('all');

  const counts = useMemo(
    () => ({
      all: bookings.length,
      active: bookings.filter((b) => b.status === 'active').length,
      confirmed: bookings.filter((b) => b.status === 'confirmed').length,
      completed: bookings.filter((b) => b.status === 'completed').length,
      cancelled: bookings.filter((b) => b.status === 'cancelled').length,
    }),
    [bookings],
  );

  const shown = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  // تصدير الحجوزات المعروضة كملف CSV عبر Blob (BOM لدعم العربية في Excel)
  function exportCsv() {
    const head = ['رقم الحجز', 'العميل', 'الهاتف', 'المعرض', 'السيارة', 'القيمة', 'العمولة', 'العربون', 'العملة', 'الحالة', 'تاريخ الإنشاء'];
    const lines = shown.map((b) =>
      [
        b.id, b.customerName, b.customerPhone, L(b.agency.name, 'ar'), L(b.car.name, 'ar'),
        Math.round(b.total), Math.round(b.serviceFee), Math.round(b.deposit),
        currencyLabel(b.currency, 'ar'), b.status, new Date(b.createdAt).toISOString().slice(0, 10),
      ].map(csvCell).join(','),
    );
    const csv = '﻿' + [head.join(','), ...lines].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `mishwar-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Card pad={0}>
      <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <Tabs tabs={TABS} value={filter} onChange={(id) => setFilter(id as 'all' | BookingStatus)} counts={counts} />
        <AdminButton variant="secondary" size="sm" icon="download" onClick={exportCsv}>تصدير CSV</AdminButton>
      </div>
      <BookingsTable rows={shown} />
    </Card>
  );
}
