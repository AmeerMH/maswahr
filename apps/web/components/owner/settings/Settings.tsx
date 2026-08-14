'use client';
/* ============================================================
   الإعدادات — المعرض · الفروع والدوام · التوصيل · المدفوعات · الفريق · الإشعارات
   تبويب جانبيّ + لوحات. هويّة المعرض مملوءة من بيانات المعرض الحقيقيّة.
   ملاحظة: لا يوجد بعدُ مسار حفظ للإعدادات في طبقة البيانات، فالحفظ يُظهر
   تأكيدًا فقط (TODO: ربطه بإجراء تحديث للمعرض لاحقًا).
   ============================================================ */
import { useState } from 'react';
import { CITY_BY_ID, type Agency } from '@maswahr/core';
import { Button, Field, Input, Select, Icon, inputBase, useToast } from '@/components/ui';
import { Toggle } from '../atoms';

const CUR = 'د.أ';

// ---------- لبنات مشتركة ----------
function STCard({ title, desc, action, children }: { title: string; desc?: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
        <div>
          <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>{title}</h3>
          {desc && <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 3 }}>{desc}</div>}
        </div>
        {action}
      </div>
      <div style={{ padding: 20 }}>{children}</div>
    </div>
  );
}
function STRow({ icon, title, sub, children, last }: { icon?: string; title: string; sub?: string; children?: React.ReactNode; last?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '14px 0', borderBottom: last ? 'none' : '1px solid var(--border)' }}>
      {icon && <div style={{ width: 36, height: 36, borderRadius: 9, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={icon} size={18} color="var(--text-2)" /></div>}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>{title}</div>
        {sub && <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{sub}</div>}
      </div>
      {children}
    </div>
  );
}

// ============================================================
// لوحة: هوية المعرض
// ============================================================
function PanelAgency({ agency }: { agency: Agency }) {
  const city = CITY_BY_ID[agency.city]?.ar ?? agency.city;
  const [f, setF] = useState({ name: agency.name.ar, handle: agency.handle, phone: agency.phone, city, bio: agency.about.ar });
  const set = (k: keyof typeof f, v: string) => setF((p) => ({ ...p, [k]: v }));
  const initial = agency.name.ar.replace(/^(ال|شركة)\s*/, '').trim()[0] || 'م';
  const { show } = useToast();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <STCard title="هوية المعرض" desc="هذه البيانات تظهر للعملاء على صفحتك العامة">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 16, background: `linear-gradient(135deg, ${agency.tint}, ${agency.tint}cc)`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 30, flexShrink: 0 }}>{initial}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontSize: 15, fontWeight: 700 }}>{f.name}</span>
              {agency.verified && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, fontWeight: 700, color: 'var(--primary)', background: 'var(--primary-tint)', padding: '2px 8px', borderRadius: 999 }}><Icon name="badge-check" size={13} />موثّق</span>}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 4 }}>PNG أو SVG · مربّع · 512×512 بحد أدنى</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <Button variant="secondary" size="sm" icon="image">تغيير الشعار</Button>
              <Button variant="ghost" size="sm">حذف</Button>
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Field label="اسم المعرض" required><Input value={f.name} onChange={(e) => set('name', e.target.value)} /></Field>
          <Field label="المعرّف العام (الرابط)" hint={`mishwar.app/${f.handle}`}><Input value={f.handle} onChange={(e) => set('handle', e.target.value)} dir="ltr" /></Field>
          <Field label="رقم التواصل / واتساب" required><Input value={f.phone} onChange={(e) => set('phone', e.target.value)} dir="ltr" /></Field>
          <Field label="المدينة"><Select value={f.city} onChange={(e) => set('city', e.target.value)} options={[{ v: 'عمّان', l: 'عمّان' }, { v: 'إربد', l: 'إربد' }, { v: 'الزرقاء', l: 'الزرقاء' }, { v: 'العقبة', l: 'العقبة' }]} /></Field>
          <Field label="نبذة عن المعرض" full hint={`${f.bio.length}/160 حرف`}>
            <textarea value={f.bio} onChange={(e) => set('bio', e.target.value)} maxLength={160} rows={3} className="inp" style={{ ...inputBase, resize: 'vertical', lineHeight: 1.6 }} />
          </Field>
        </div>
      </STCard>
      <div style={{ display: 'flex', justifyContent: 'flex-start', gap: 10 }}>
        <Button icon="check" onClick={() => show('تم حفظ بيانات المعرض')}>حفظ التغييرات</Button>
        <Button variant="ghost">إلغاء</Button>
      </div>
    </div>
  );
}

// ============================================================
// لوحة: الفروع + الدوام
// ============================================================
const DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
function PanelBranches() {
  const [hours, setHours] = useState(DAYS.map((d, i) => ({ d, open: i !== 5, from: '8:00 ص', to: '9:00 م' })));
  const toggleDay = (i: number) => setHours((h) => h.map((x, j) => (j === i ? { ...x, open: !x.open } : x)));
  const branches = [
    { name: 'الفرع الرئيسي · الشميساني', addr: 'شارع الشريف عبدالحميد شرف، عمّان', main: true },
    { name: 'فرع المطار', addr: 'مطار الملكة علياء الدولي · صالة القدوم', main: false },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <STCard title="الفروع" desc="نقاط الاستلام والتسليم المتاحة للعملاء" action={<Button size="sm" icon="plus">إضافة فرع</Button>}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {branches.map((b, i) => (
            <STRow key={i} icon={b.main ? 'store' : 'map-pin'} title={b.name} sub={b.addr} last={i === branches.length - 1}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {b.main && <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--primary)', background: 'var(--primary-tint)', padding: '3px 9px', borderRadius: 999 }}>رئيسي</span>}
                <button className="ic-btn"><Icon name="pencil" size={15} color="var(--text-2)" /></button>
              </div>
            </STRow>
          ))}
        </div>
      </STCard>

      <STCard title="أوقات الدوام" desc="مواعيد استقبال الحجوزات في الفرع">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {hours.map((h, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '11px 0', borderBottom: i < hours.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <span style={{ width: 64, fontSize: 13.5, fontWeight: 600 }}>{h.d}</span>
              <Toggle on={h.open} onChange={() => toggleDay(i)} />
              {h.open ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 13, color: 'var(--text-2)', background: 'var(--bg)', border: '1px solid var(--border)', padding: '6px 12px', borderRadius: 8, minWidth: 78, textAlign: 'center' }}>{h.from}</span>
                  <span style={{ color: 'var(--text-3)' }}>—</span>
                  <span style={{ fontSize: 13, color: 'var(--text-2)', background: 'var(--bg)', border: '1px solid var(--border)', padding: '6px 12px', borderRadius: 8, minWidth: 78, textAlign: 'center' }}>{h.to}</span>
                </div>
              ) : <span style={{ fontSize: 13, color: 'var(--text-3)' }}>مغلق</span>}
            </div>
          ))}
        </div>
      </STCard>
    </div>
  );
}

// ============================================================
// لوحة: التوصيل
// ============================================================
function PanelDelivery() {
  const [on, setOn] = useState(true);
  const zones = [
    { name: 'داخل عمّان', fee: 5, free: true },
    { name: 'المطار', fee: 12, free: false },
    { name: 'إربد / الزرقاء', fee: 20, free: false },
  ];
  return (
    <STCard title="توصيل السيارة" desc="إيصال السيارة لموقع العميل مقابل رسوم" action={<Toggle on={on} onChange={setOn} />}>
      {on ? (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {zones.map((z, i) => (
            <STRow key={i} icon="navigation" title={z.name} sub={z.free ? `مجاني للحجوزات فوق 100 ${CUR}` : 'رسوم ثابتة لكل اتجاه'} last={i === zones.length - 1}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 700 }}>{z.fee}</span>
                <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{CUR}</span>
                <button className="ic-btn" style={{ marginInlineStart: 6 }}><Icon name="pencil" size={15} color="var(--text-2)" /></button>
              </div>
            </STRow>
          ))}
          <button style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 14, background: 'none', border: '1px dashed var(--border-strong)', borderRadius: 10, padding: '10px', cursor: 'pointer', color: 'var(--primary)', fontWeight: 600, fontSize: 13, fontFamily: 'inherit', justifyContent: 'center' }}><Icon name="plus" size={16} color="var(--primary)" />إضافة منطقة توصيل</button>
        </div>
      ) : (
        <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--text-3)', fontSize: 13.5 }}>التوصيل معطّل — العملاء يستلمون من الفرع فقط</div>
      )}
    </STCard>
  );
}

// ============================================================
// لوحة: المدفوعات والتحويلات
// ============================================================
function PanelPayouts({ agency }: { agency: Agency }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ background: 'linear-gradient(135deg,#2457D6,#1C49B8)', color: '#fff', borderRadius: 14, padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: 0.9 }}><Icon name="wallet" size={17} color="#fff" /><span style={{ fontSize: 13, fontWeight: 600 }}>الرصيد القابل للتحويل</span></div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 12 }}><span style={{ fontSize: 30, fontWeight: 800 }}>1,840</span><span style={{ fontSize: 14, opacity: 0.85 }}>{CUR}</span></div>
          <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>التحويل القادم: 15 يونيو 2026</div>
          <Button variant="secondary" size="sm" icon="banknote" style={{ marginTop: 14, background: '#fff', color: 'var(--primary)', border: 'none' }}>تحويل الآن</Button>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><span style={{ fontSize: 13, color: 'var(--text-2)' }}>قيد التحصيل</span><span style={{ fontSize: 15, fontWeight: 700 }}>620 <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{CUR}</span></span></div>
          <div style={{ height: 1, background: 'var(--border)' }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><span style={{ fontSize: 13, color: 'var(--text-2)' }}>عمولة المنصّة (6%)</span><span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-2)' }}>−112 <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{CUR}</span></span></div>
          <div style={{ height: 1, background: 'var(--border)' }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><span style={{ fontSize: 13, color: 'var(--text-2)' }}>إجمالي الفترة</span><span style={{ fontSize: 15, fontWeight: 700, color: 'var(--green)' }}>{agency.gmv.toLocaleString('en-US')} <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{CUR}</span></span></div>
        </div>
      </div>

      <STCard title="حساب التحويل" desc="يُحوَّل رصيدك تلقائيًا كل أسبوعين" action={<Button variant="secondary" size="sm" icon="pencil">تعديل</Button>}>
        <STRow icon="banknote" title="البنك العربي" sub="حساب بنكي · ****4471" last>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, color: 'var(--green)', background: 'var(--green-tint)', padding: '4px 10px', borderRadius: 999 }}><Icon name="check-circle" size={13} />مُفعّل</span>
        </STRow>
      </STCard>

      <STCard title="آخر التحويلات">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {[{ d: '1 يونيو 2026', a: 2240 }, { d: '15 مايو 2026', a: 1980 }, { d: '1 مايو 2026', a: 2110 }].map((p, i, arr) => (
            <STRow key={i} icon="download" title={p.d} sub="تحويل إلى ****4471" last={i === arr.length - 1}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 14, fontWeight: 700 }}>{p.a} <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{CUR}</span></span>
                <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--green)', background: 'var(--green-tint)', padding: '3px 9px', borderRadius: 999 }}>مكتمل</span>
              </div>
            </STRow>
          ))}
        </div>
      </STCard>
    </div>
  );
}

// ============================================================
// لوحة: الفريق
// ============================================================
function PanelTeam({ ownerName }: { ownerName: string }) {
  const team = [
    { name: ownerName, role: 'المالك', email: 'owner@elite.jo', tint: '#2457D6', owner: true },
    { name: 'رهف سمارة', role: 'مدير حجوزات', email: 'rahaf@elite.jo', tint: '#7C3AED', owner: false },
    { name: 'سامر يوسف', role: 'استلام وتسليم', email: 'samer@elite.jo', tint: '#0E9F9F', owner: false },
  ];
  return (
    <STCard title="فريق العمل" desc="ادعُ موظفيك لإدارة المعرض بصلاحيات محددة" action={<Button size="sm" icon="plus">دعوة عضو</Button>}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {team.map((m, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '14px 0', borderBottom: i < team.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <div style={{ width: 40, height: 40, borderRadius: 999, background: m.tint, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16, flexShrink: 0 }}>{m.name.trim()[0]}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>{m.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-3)', direction: 'ltr', textAlign: 'start' }}>{m.email}</div>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: m.owner ? 'var(--primary)' : 'var(--text-2)', background: m.owner ? 'var(--primary-tint)' : 'var(--bg)', padding: '5px 12px', borderRadius: 999 }}>{m.role}</span>
            {!m.owner && <button className="ic-btn"><Icon name="dots" size={16} color="var(--text-2)" /></button>}
          </div>
        ))}
      </div>
    </STCard>
  );
}

// ============================================================
// لوحة: الإشعارات
// ============================================================
function PanelNotifs() {
  const [n, setN] = useState<Record<string, boolean>>({ newReq: true, reqWa: true, pickup: true, ret: true, review: true, payout: true, marketing: false });
  const set = (k: string) => setN((p) => ({ ...p, [k]: !p[k] }));
  const groups = [
    { t: 'الحجوزات', rows: [['newReq', 'طلب تأجير جديد', 'إشعار فوري عند وصول طلب', 'inbox'], ['reqWa', 'تنبيه واتساب', 'أرسل نسخة من الطلب على الواتساب', 'whatsapp']] },
    { t: 'التشغيل', rows: [['pickup', 'تذكير بالتسليم', 'قبل موعد تسليم السيارة بساعة', 'corner-down'], ['ret', 'تذكير بالاستلام', 'عند حلول موعد إرجاع السيارة', 'key']] },
    { t: 'أخرى', rows: [['review', 'تقييم جديد', 'عندما يقيّم عميل سيارة أو الخدمة', 'star'], ['payout', 'تأكيد التحويل', 'عند تحويل رصيدك للبنك', 'banknote'], ['marketing', 'نصائح وعروض مشوار', 'رسائل تسويقية من المنصّة', 'sparkles']] },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {groups.map((g) => (
        <STCard key={g.t} title={g.t}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {g.rows.map(([k, title, sub, icon], i) => (
              <STRow key={k} icon={icon} title={title} sub={sub} last={i === g.rows.length - 1}>
                <Toggle on={n[k]} onChange={() => set(k)} />
              </STRow>
            ))}
          </div>
        </STCard>
      ))}
    </div>
  );
}

// ============================================================
// الهيكل
// ============================================================
const TABS = [
  { id: 'agency', l: 'المعرض', icon: 'store' },
  { id: 'branches', l: 'الفروع والدوام', icon: 'map-pin' },
  { id: 'delivery', l: 'التوصيل', icon: 'navigation' },
  { id: 'payouts', l: 'المدفوعات والتحويلات', icon: 'wallet' },
  { id: 'team', l: 'الفريق', icon: 'users' },
  { id: 'notifs', l: 'الإشعارات', icon: 'bell' },
];

export function Settings({ agency, ownerName }: { agency: Agency; ownerName: string }) {
  const [tab, setTab] = useState('agency');
  return (
    <div style={{ padding: 28, display: 'flex', gap: 24, alignItems: 'flex-start' }}>
      {/* التبويب الجانبي */}
      <div style={{ width: 232, flexShrink: 0, position: 'sticky', top: 92 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {TABS.map((t) => {
            const on = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                display: 'flex', alignItems: 'center', gap: 11, padding: '10px 13px', borderRadius: 9, cursor: 'pointer', fontFamily: 'inherit',
                background: on ? 'var(--surface)' : 'transparent', color: on ? 'var(--primary)' : 'var(--text-2)', fontSize: 13.5, fontWeight: on ? 600 : 500,
                boxShadow: on ? 'var(--shadow-sm)' : 'none', border: on ? '1px solid var(--border)' : '1px solid transparent', textAlign: 'start', width: '100%',
              }}>
                <Icon name={t.icon} size={18} sw={on ? 2 : 1.7} /><span>{t.l}</span>
              </button>
            );
          })}
        </div>
      </div>
      {/* اللوحة */}
      <div style={{ flex: 1, minWidth: 0, maxWidth: 760 }}>
        {tab === 'agency' && <PanelAgency agency={agency} />}
        {tab === 'branches' && <PanelBranches />}
        {tab === 'delivery' && <PanelDelivery />}
        {tab === 'payouts' && <PanelPayouts agency={agency} />}
        {tab === 'team' && <PanelTeam ownerName={ownerName} />}
        {tab === 'notifs' && <PanelNotifs />}
      </div>
    </div>
  );
}
