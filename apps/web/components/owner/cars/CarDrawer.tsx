'use client';
/* ============================================================
   السيارات — درج الإضافة/التعديل
   نموذج بيانات السيارة + محرّر التسعير المرن + معاينة الحساب الحيّة.
   يحفظ عبر saveCar (Server Action) بشكل السيارة في @maswahr/core.
   ============================================================ */
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  rateUnits, CATEGORIES, type Car, type CategoryId, type Gear, type Fuel, type Rates, type Mileage,
} from '@maswahr/core';
import { Drawer, Button, Field, Input, Select, Icon, useToast } from '@/components/ui';
import { Toggle } from '../atoms';
import { RatesEditor, PricePreview } from './pricing';
import { saveCar } from '@/app/owner/actions';

const CUR = 'د.أ';
const CAT_OPTS = CATEGORIES.map((c) => ({ v: c.id, l: c.ar }));
const GEAR_OPTS = [{ v: 'auto', l: 'أوتوماتيك' }, { v: 'manual', l: 'يدوي' }];
const FUEL_OPTS = [{ v: 'petrol', l: 'بنزين' }, { v: 'diesel', l: 'ديزل' }, { v: 'hybrid', l: 'هايبرد' }, { v: 'electric', l: 'كهرباء' }];
const STATUS_OPTS = [{ v: 'available', l: 'متاحة' }, { v: 'maintenance', l: 'تحت الصيانة' }];

const BLANK_RATES = (): Rates => ({
  hour: { enabled: false, price: 0 }, packages: [],
  day: { enabled: true, price: 0 }, week: { enabled: false, price: 0 }, month: { enabled: false, price: 0 },
});

// نموذج التحرير: أرقام نصيّة أثناء الكتابة + حالة مبسّطة (متاحة/صيانة).
type Form = {
  nameAr: string; nameEn: string; year: string; plate: string;
  category: CategoryId; gear: Gear; fuel: Fuel; seats: string;
  status: 'available' | 'maintenance';
  rates: Rates; deposit: string;
  unlimited: boolean; dayLimit: string; extraKm: string;
};

function toForm(car: Car | null): Form {
  if (!car) {
    return {
      nameAr: '', nameEn: '', year: '2024', plate: '', category: 'economy', gear: 'auto', fuel: 'petrol', seats: '5',
      status: 'available', rates: BLANK_RATES(), deposit: '', unlimited: false, dayLimit: '300', extraKm: '',
    };
  }
  const m = car.mileage;
  return {
    nameAr: car.name.ar, nameEn: car.name.en, year: String(car.year), plate: '',
    category: car.category, gear: car.gear, fuel: car.fuel, seats: String(car.seats),
    status: car.available ? 'available' : 'maintenance',
    rates: car.rates, deposit: String(car.deposit),
    unlimited: m.unlimited, dayLimit: m.unlimited ? '300' : String(m.day), extraKm: m.unlimited ? '' : String(m.extra),
  };
}

export function CarDrawer({ open, car, onClose }: { open: boolean; car: Car | null; onClose: () => void }) {
  const [f, setF] = useState<Form>(() => toForm(car));
  const [saving, setSaving] = useState(false);
  const { show } = useToast();
  const router = useRouter();

  // أعد ضبط النموذج عند فتح الدرج أو تبديل السيارة.
  useEffect(() => { setF(toForm(car)); }, [car, open]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const valid = f.nameAr.trim() && f.nameEn.trim() && rateUnits(f.rates).length > 0;

  async function submit() {
    if (!valid || saving) return;
    setSaving(true);
    // ابنِ سياسة المسافة بشكل core (متّحد).
    const mileage: Mileage = f.unlimited
      ? { unlimited: true }
      : { unlimited: false, day: Number(f.dayLimit) || 0, extra: Number(f.extraKm) || 0 };
    try {
      await saveCar({
        id: car?.id,
        name: { ar: f.nameAr.trim(), en: f.nameEn.trim() },
        year: Number(f.year) || new Date().getFullYear(),
        category: f.category,
        seats: Number(f.seats) || 5,
        gear: f.gear,
        fuel: f.fuel,
        available: f.status === 'available',
        features: car?.features ?? [],
        rates: f.rates,
        deposit: Number(f.deposit) || 0,
        mileage,
      });
      show(car ? 'تم حفظ تعديلات السيارة' : 'تمت إضافة السيارة للأسطول');
      onClose();
      router.refresh();
    } catch {
      show('تعذّر الحفظ — حاول مجددًا');
    } finally {
      setSaving(false);
    }
  }

  const footer = (
    <div style={{ display: 'flex', gap: 10 }}>
      <Button variant="secondary" onClick={onClose} style={{ flex: 1 }}>إلغاء</Button>
      <Button disabled={!valid || saving} onClick={submit} style={{ flex: 2 }} icon={car ? 'check' : 'plus'}>
        {car ? 'حفظ التعديلات' : 'إضافة السيارة'}
      </Button>
    </div>
  );

  return (
    <Drawer open={open} onClose={onClose} width={460} footer={footer}
      title={<div>
        <div style={{ fontSize: 17, fontWeight: 700 }}>{car ? 'تعديل السيارة' : 'إضافة سيارة'}</div>
        <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 2, fontWeight: 400 }}>{car ? car.name.ar : 'أدخل بيانات السيارة لإضافتها للأسطول'}</div>
      </div>}>
      {/* رفع الصور (تمثيلي) */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>صور السيارة</div>
        <div style={{ border: '1.5px dashed var(--border-strong)', borderRadius: 12, padding: '24px', textAlign: 'center', background: 'var(--bg)', cursor: 'pointer' }}>
          <div style={{ width: 42, height: 42, borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}><Icon name="image" size={20} color="var(--text-3)" /></div>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>اسحب الصور هنا أو تصفّح</div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 3 }}>PNG أو JPG · حتى 5 صور</div>
        </div>
      </div>

      {/* الحقول الأساسيّة */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <Field label="الاسم بالعربية" required><Input value={f.nameAr} onChange={(e) => set('nameAr', e.target.value)} placeholder="هيونداي أكسنت" /></Field>
        <Field label="الاسم بالإنجليزية" required><Input value={f.nameEn} onChange={(e) => set('nameEn', e.target.value)} placeholder="Hyundai Accent" dir="ltr" /></Field>
        <Field label="سنة الصنع"><Input type="number" value={f.year} onChange={(e) => set('year', e.target.value)} /></Field>
        <Field label="رقم اللوحة"><Input value={f.plate} onChange={(e) => set('plate', e.target.value)} placeholder="42-31875" dir="ltr" /></Field>
        <Field label="الفئة"><Select value={f.category} onChange={(e) => set('category', e.target.value as CategoryId)} options={CAT_OPTS} /></Field>
        <Field label="عدد المقاعد"><Input type="number" value={f.seats} onChange={(e) => set('seats', e.target.value)} /></Field>
        <Field label="ناقل الحركة"><Select value={f.gear} onChange={(e) => set('gear', e.target.value as Gear)} options={GEAR_OPTS} /></Field>
        <Field label="نوع الوقود"><Select value={f.fuel} onChange={(e) => set('fuel', e.target.value as Fuel)} options={FUEL_OPTS} /></Field>
        <Field label="الحالة" full><Select value={f.status} onChange={(e) => set('status', e.target.value as Form['status'])} options={STATUS_OPTS} /></Field>
      </div>

      {/* التسعير */}
      <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Icon name="wallet" size={17} color="var(--primary)" />
          <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>التسعير</h3>
        </div>
        <p style={{ fontSize: 12.5, color: 'var(--text-3)', margin: '0 0 14px' }}>فعّل وحدات التأجير التي تناسب هذه السيارة — النظام يحسب أرخص تركيبة تلقائيًا.</p>
        <RatesEditor value={f.rates} onChange={(rates) => set('rates', rates)} />
      </div>

      {/* التأمين + المسافة */}
      <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <Field label={`مبلغ التأمين (${CUR})`} hint="يُسترد عند التسليم">
          <Input type="number" value={f.deposit} onChange={(e) => set('deposit', e.target.value)} placeholder="50" />
        </Field>
        <Field label="حد المسافة">
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, height: 45 }}>
            <Toggle on={f.unlimited} onChange={(v) => set('unlimited', v)} />
            <span style={{ fontSize: 13, color: 'var(--text-2)' }}>غير محدودة</span>
          </div>
        </Field>
        {!f.unlimited && (
          <>
            <Field label="الحد اليومي (كم)"><Input type="number" value={f.dayLimit} onChange={(e) => set('dayLimit', e.target.value)} placeholder="300" /></Field>
            <Field label={`رسوم الكيلومتر الزائد (${CUR})`}><Input type="number" step="0.01" value={f.extraKm} onChange={(e) => set('extraKm', e.target.value)} placeholder="0.15" /></Field>
          </>
        )}
      </div>

      {/* المعاينة */}
      <div style={{ marginTop: 20, padding: 16, background: 'var(--primary-tint)', borderRadius: 12, border: '1px solid #D5E1FB' }}>
        <PricePreview rates={f.rates} />
      </div>
    </Drawer>
  );
}
