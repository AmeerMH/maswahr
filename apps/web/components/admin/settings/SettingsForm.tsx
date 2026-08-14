'use client';
/* ============================================================
   مشوار · كونسول الإدارة — الإعدادات (نموذج تفاعلي).
   منقول من admin/pages2.jsx. هوية المنصّة + المدن المدعومة (من CITIES
   في النواة، لا قائمة مثبّتة) + مفاتيح خصائص المنصّة.
   ملاحظة: لا يوجد جدول إعدادات منصّة في المخطّط الحالي، فالحالة محليّة
   والحفظ يومض تأكيدًا فقط (TODO جدول إعدادات) — انظر RETURN.
   ============================================================ */
import { useState } from 'react';
import { CITIES, L } from '@maswahr/core';
import { useToast } from '@/components/ui';
import Card from '../Card';
import AdminButton from '../AdminButton';
import AdminIcon from '../AdminIcon';
import { adminInputStyle } from '../SearchInput';

// مفتاح تبديل دائري (منقول من التصميم)
function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      style={{ width: 42, height: 24, borderRadius: 999, border: 'none', cursor: 'pointer', padding: 2, background: on ? 'var(--primary)' : 'var(--border-strong)', flexShrink: 0 }}
    >
      {/* في RTL نُزيح المقبض لليسار عند التفعيل */}
      <span style={{ display: 'block', width: 20, height: 20, borderRadius: 999, background: '#fff', boxShadow: 'var(--shadow-sm)', transform: on ? 'translateX(-18px)' : 'translateX(0)', transition: 'transform .18s ease' }} />
    </button>
  );
}

const FLAGS: [string, string, string][] = [
  ['delivery', 'تفعيل خدمة التوصيل', 'السماح للمعارض بعرض توصيل السيارة'],
  ['cash', 'الدفع نقدًا عند الاستلام', 'إتاحة خيار الدفع النقدي للعملاء'],
  ['instant', 'التأكيد الفوري', 'تأكيد الحجوزات تلقائيًا دون موافقة المعرض'],
  ['reviews', 'التقييمات العامة', 'إظهار تقييمات العملاء على صفحات المعارض'],
  ['multi', 'تعدّد الفروع', 'السماح للمعرض بإضافة أكثر من فرع'],
];

export default function SettingsForm() {
  const { show } = useToast();
  const [feat, setFeat] = useState<Record<string, boolean>>({ delivery: true, cash: true, instant: false, reviews: true, multi: true });
  // المدن المدعومة مشتقّة من النواة (الأردن + فلسطين)
  const allCities = [...CITIES.jordan, ...CITIES.palestine].map((c) => L(c, 'ar'));
  const [cities, setCities] = useState<string[]>(allCities);
  const set = (k: string) => setFeat((p) => ({ ...p, [k]: !p[k] }));

  return (
    <div style={{ padding: 28, maxWidth: 760, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card title="هوية المنصّة">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>اسم المنصّة</label>
            <input defaultValue="مشوار" className="inp" style={adminInputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>بريد الدعم</label>
            <input defaultValue="support@mishwar.app" dir="ltr" className="inp" style={adminInputStyle} />
          </div>
        </div>
      </Card>

      <Card
        title="المدن المدعومة"
        desc="المدن التي تستقبل فيها المنصّة معارض وحجوزات"
        action={<AdminButton size="sm" icon="plus" onClick={() => show('أضف مدينة جديدة من الإعدادات المتقدّمة')}>إضافة مدينة</AdminButton>}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
          {cities.map((c) => (
            <span key={c} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '8px 13px', borderRadius: 999, background: 'var(--bg)', border: '1px solid var(--border)', fontSize: 13, fontWeight: 600 }}>
              <AdminIcon name="map-pin" size={14} color="var(--text-3)" />{c}
              {/* إزالة المدينة — نلفّ الأيقونة بزرّ يحمل onClick */}
              <button onClick={() => setCities((cs) => cs.filter((x) => x !== c))} style={{ display: 'inline-flex', border: 'none', background: 'transparent', padding: 0, cursor: 'pointer' }} aria-label={`إزالة ${c}`}>
                <AdminIcon name="x" size={13} color="var(--text-3)" />
              </button>
            </span>
          ))}
        </div>
      </Card>

      <Card title="خصائص المنصّة">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {FLAGS.map(([k, title, d], i) => (
            <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '14px 0', borderBottom: i < FLAGS.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{d}</div>
              </div>
              <Toggle on={feat[k]} onChange={() => set(k)} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
