'use client';
/* ============================================================
   مشوار · كونسول الإدارة — إعدادات العمولة (نموذج تفاعلي).
   منقول من admin/pages2.jsx. تُهيَّأ النسب من ثوابت @maswahr/core
   (SERVICE_FEE_RATE / DEPOSIT_RATE) بدل تثبيتها. الحفظ يومض تأكيدًا فقط
   إذ لا يوجد جدول إعدادات منصّة في المخطّط الحالي (انظر RETURN).
   ============================================================ */
import { useState } from 'react';
import { SERVICE_FEE_RATE, DEPOSIT_RATE } from '@maswahr/core';
import { useToast } from '@/components/ui';
import Card from '../Card';
import AdminButton from '../AdminButton';
import AdminIcon from '../AdminIcon';
import { adminInputStyle } from '../SearchInput';

export default function CommissionSettings() {
  // قيم ابتدائية من نواة التسعير (٪)
  const [commission, setCommission] = useState(String(Math.round(SERVICE_FEE_RATE * 100)));
  const [deposit, setDeposit] = useState(String(Math.round(DEPOSIT_RATE * 100)));
  const [schedule, setSchedule] = useState('biweekly');
  const { show } = useToast();

  // غلاف حقل النسبة مع علامة % لاصقة
  const pct = (value: string, onChange: (v: string) => void) => (
    <div style={{ position: 'relative' }}>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="inp" style={{ ...adminInputStyle, paddingInlineEnd: 36 }} />
      <span style={{ position: 'absolute', insetInlineEnd: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 14, fontWeight: 700, color: 'var(--text-3)' }}>%</span>
    </div>
  );

  return (
    <Card title="إعدادات العمولة" desc="تُطبّق على كل المعارض الجديدة">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>نسبة عمولة المنصّة</label>
          {pct(commission, setCommission)}
        </div>
        <div>
          <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>نسبة عربون التأكيد</label>
          {pct(deposit, setDeposit)}
        </div>
        <div>
          <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>جدول التحويل للمعارض</label>
          <div style={{ position: 'relative' }}>
            <select value={schedule} onChange={(e) => setSchedule(e.target.value)} className="inp" style={{ ...adminInputStyle, appearance: 'none', cursor: 'pointer' }}>
              <option value="biweekly">كل أسبوعين</option>
              <option value="weekly">أسبوعيًا</option>
              <option value="monthly">شهريًا</option>
            </select>
            <AdminIcon name="chevron-down" size={16} color="var(--text-3)" style={{ position: 'absolute', insetInlineStart: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          </div>
        </div>
        <AdminButton icon="check" full onClick={() => show('تم حفظ إعدادات العمولة')}>حفظ الإعدادات</AdminButton>
      </div>
    </Card>
  );
}
