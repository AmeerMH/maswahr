/* ============================================================
   مشوار · كونسول الإدارة — نشاط المنصّة (خطّ زمني).
   منقول من admin/pages1.jsx. عناصر النشاط أحداث تشغيلية معروضة (ليست
   جدولًا في قاعدة البيانات)، فتبقى ثابتة هنا كبيانات عرض. خطّ رابط بين
   النقاط يُرسم بـ div رفيع.
   ============================================================ */
import Card from '../Card';
import AdminIcon from '../AdminIcon';

const ACTIVITY = [
  { icon: 'badge-check', tint: '#16A34A', text: 'اعتماد معرض «جولدن درايف» في إربد', when: 'قبل 30 دقيقة' },
  { icon: 'scale', tint: '#DC2626', text: 'نزاع جديد D-3042 بين سلمى حدّاد ومعرض النخبة', when: 'قبل ساعة' },
  { icon: 'store', tint: '#D97706', text: 'تعليق حساب «الوسام رينت كار» مؤقتًا', when: 'قبل 3 ساعات' },
  { icon: 'banknote', tint: '#2457D6', text: 'تحويل عمولات أسبوعية بقيمة 1,240 د.أ', when: 'أمس' },
  { icon: 'flag', tint: '#B45309', text: 'الإبلاغ عن حساب عميل «ليث ناصر» للمراجعة', when: 'أمس' },
];

export default function ActivityFeed() {
  return (
    <Card title="نشاط المنصّة">
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {ACTIVITY.map((a, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, paddingBottom: i < ACTIVITY.length - 1 ? 15 : 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: a.tint + '14', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <AdminIcon name={a.icon} size={15} color={a.tint} />
              </div>
              {i < ACTIVITY.length - 1 && <div style={{ flex: 1, width: 1.5, background: 'var(--border)', marginTop: 4 }} />}
            </div>
            <div style={{ paddingTop: 2 }}>
              <div style={{ fontSize: 13, lineHeight: 1.5 }}>{a.text}</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{a.when}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
