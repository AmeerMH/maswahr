/* ============================================================
   مشوار · كونسول الإدارة — صفحات (2): النزاعات · المالية · العملاء · الحجوزات · الإعدادات
   ============================================================ */
const { useState: uS2, useMemo: uM2 } = React;

const DISP_ST = { open: { l: 'مفتوح', tone: 'red' }, review: { l: 'قيد المراجعة', tone: 'amber' }, resolved: { l: 'محلول', tone: 'green' } };
const PRIO = { high: { l: 'عالية', tone: 'red' }, medium: { l: 'متوسطة', tone: 'amber' }, low: { l: 'منخفضة', tone: 'neutral' } };

// ============================================================
// Disputes (master-detail)
// ============================================================
function DisputesPage({ flash }) {
  const [list, setList] = uS2(DISPUTES);
  const [filter, setFilter] = uS2('open');
  const [selId, setSelId] = uS2(DISPUTES[0].id);
  const counts = uM2(() => ({ all: list.length, open: list.filter(d => d.status === 'open').length, review: list.filter(d => d.status === 'review').length, resolved: list.filter(d => d.status === 'resolved').length }), [list]);
  const shown = list.filter(d => filter === 'all' ? true : d.status === filter);
  const sel = list.find(d => d.id === selId);
  function resolve(d, kind) {
    const txt = kind === 'cust' ? `لصالح العميل — استرداد ${d.amount} ${CUR}` : kind === 'agency' ? 'لصالح المعرض' : `تسوية بالتناصف — ${Math.round(d.amount / 2)} ${CUR} لكل طرف`;
    setList(l => l.map(x => x.id === d.id ? { ...x, status: 'resolved', resolution: 'تمّ حلّ النزاع ' + txt + '.' } : x));
    flash(`تم حلّ النزاع ${d.id} (${txt})`, 'scale');
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)' }}>
      <div style={{ width: 336, flexShrink: 0, borderInlineStart: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '13px 15px', borderBottom: '1px solid var(--border)' }}>
          <Tabs tabs={[{ id: 'open', l: 'مفتوحة' }, { id: 'review', l: 'مراجعة' }, { id: 'resolved', l: 'محلولة' }, { id: 'all', l: 'الكل' }]} value={filter} onChange={setFilter} counts={counts} />
        </div>
        <div style={{ flex: 1, overflow: 'auto' }}>
          {shown.length ? shown.map((d, i) => { const p = PRIO[d.priority]; return (
            <button key={d.id} onClick={() => setSelId(d.id)} style={{ display: 'block', width: '100%', textAlign: 'start', padding: '13px 16px', border: 'none', borderBottom: i < shown.length - 1 ? '1px solid var(--border)' : 'none', borderInlineEnd: d.id === selId ? '3px solid var(--primary)' : '3px solid transparent', background: d.id === selId ? 'var(--primary-tint)' : 'transparent', cursor: 'pointer', fontFamily: 'inherit' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontSize: 12.5, fontFamily: 'ui-monospace,monospace', color: 'var(--text-3)' }}>{d.id}</span>
                <Pill tone={p.tone}>{p.l}</Pill>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, margin: '7px 0 5px' }}>{d.reason}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--text-3)' }}><Avatar name={d.cust.name} tint={d.cust.tint} size={18} />{d.cust.name}<Icon name="x" size={10} color="var(--text-3)" /><CoMark name={d.agency.name} tint={d.agency.tint} size={18} radius={5} />{d.agency.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 7 }}><span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{d.when}</span>{d.status === 'resolved' && <Pill tone="green" icon="check">محلول</Pill>}</div>
            </button>
          ); }) : <div style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-3)' }}><Icon name="scale" size={28} color="var(--text-3)" style={{ marginBottom: 10 }} /><div style={{ fontSize: 13.5 }}>لا نزاعات هنا</div></div>}
        </div>
      </div>

      <div style={{ flex: 1, minWidth: 0, overflow: 'auto', background: 'var(--bg)' }}>
        {sel && <div style={{ padding: 28, maxWidth: 760 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><h2 style={{ fontSize: 20, fontWeight: 800, margin: 0 }}>{sel.reason}</h2><Pill tone={PRIO[sel.priority].tone}>{PRIO[sel.priority].l}</Pill></div>
            <Pill tone={DISP_ST[sel.status].tone} dot>{DISP_ST[sel.status].l}</Pill>
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginBottom: 20 }}>{sel.id} · حجز {sel.booking} · {sel.when}</div>

          {/* parties */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 18 }}>
            <Card pad={16}><div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 9 }}>العميل</div><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Avatar name={sel.cust.name} tint={sel.cust.tint} size={38} /><span style={{ fontSize: 14, fontWeight: 600 }}>{sel.cust.name}</span></div></Card>
            <Card pad={16}><div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 9 }}>المعرض</div><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><CoMark name={sel.agency.name} tint={sel.agency.tint} size={38} /><span style={{ fontSize: 14, fontWeight: 600 }}>{sel.agency.name}</span></div></Card>
          </div>

          {/* amount + summary */}
          <Card pad={18} style={{ marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 600 }}>المبلغ محل النزاع</span>
              <span style={{ fontSize: 20, fontWeight: 800 }}>{sel.amount} <span style={{ fontSize: 13, color: 'var(--text-3)' }}>{CUR}</span></span>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.7, margin: 0 }}>{sel.summary}</p>
          </Card>

          {/* messages */}
          {sel.msgs.length > 0 && <Card title="المراسلات" pad={16} style={{ marginBottom: 18 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {sel.msgs.map((m, i) => { const isCust = m.who === 'cust'; const who = isCust ? sel.cust : sel.agency; return (
                <div key={i} style={{ display: 'flex', gap: 10, flexDirection: isCust ? 'row' : 'row-reverse' }}>
                  {isCust ? <Avatar name={who.name} tint={who.tint} size={32} /> : <CoMark name={who.name} tint={who.tint} size={32} />}
                  <div style={{ maxWidth: '76%' }}><div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 3, textAlign: isCust ? 'start' : 'end' }}>{who.name}</div><div style={{ padding: '10px 13px', borderRadius: 12, background: isCust ? 'var(--bg)' : 'var(--primary-tint)', fontSize: 13.5, lineHeight: 1.55 }}>{m.t}</div></div>
                </div>
              ); })}
            </div>
          </Card>}

          {/* resolution */}
          {sel.status === 'resolved'
            ? <div style={{ display: 'flex', gap: 10, padding: 16, background: 'var(--green-tint)', borderRadius: 14, border: '1px solid #BFE6CC' }}><Icon name="check-circle" size={20} color="var(--green)" style={{ flexShrink: 0, marginTop: 1 }} /><div><div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--green)', marginBottom: 3 }}>تمّت التسوية</div><div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>{sel.resolution}</div></div></div>
            : <Card title="اتخاذ قرار" desc="القرار نهائي ويُطبَّق على رصيد الطرفين فورًا" pad={18}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Button variant="secondary" size="lg" icon="arrow-left" onClick={() => resolve(sel, 'cust')} style={{ justifyContent: 'flex-start' }}>لصالح العميل — استرداد {sel.amount} {CUR}</Button>
                <Button variant="secondary" size="lg" icon="arrow-right" onClick={() => resolve(sel, 'agency')} style={{ justifyContent: 'flex-start' }}>لصالح المعرض — رفض الاسترداد</Button>
                <Button variant="secondary" size="lg" icon="scale" onClick={() => resolve(sel, 'split')} style={{ justifyContent: 'flex-start' }}>تسوية بالتناصف — {Math.round(sel.amount / 2)} {CUR} لكل طرف</Button>
              </div>
            </Card>}
        </div>}
      </div>
    </div>
  );
}

// ============================================================
// Finance / commissions
// ============================================================
function FinancePage() {
  const top = [...AGENCIES].sort((a, b) => b.gmv - a.gmv).slice(0, 5);
  const maxG = top[0].gmv;
  const payouts = [{ d: '1 يونيو 2026', n: 6, a: 1240 }, { d: '25 مايو 2026', n: 6, a: 1180 }, { d: '18 مايو 2026', n: 5, a: 1090 }, { d: '11 مايو 2026', n: 5, a: 980 }];
  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <Kpi icon="wallet" tint="#16A34A" label="إيرادات العمولة (يونيو)" value="5,240" cur={CUR} delta="9%" deltaDir="up" sub="عن مايو" />
        <Kpi icon="receipt" tint="#2457D6" label="GMV (يونيو)" value="64.2k" cur={CUR} delta="11%" deltaDir="up" sub="حجم الحجوزات" />
        <Kpi icon="percent" tint="#7C3AED" label="متوسط العمولة" value="6.0%" sub="على كل حجز" />
        <Kpi icon="banknote" tint="#D97706" label="تحويلات مستحقّة" value="1,840" cur={CUR} sub="الدفعة القادمة 15 يونيو" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18 }}>
        <Card title="أعلى المعارض من حيث الإيرادات" desc="مساهمة كل معرض في GMV المنصّة">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
            {top.map(a => (
              <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <CoMark name={a.name} tint={a.tint} size={36} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}><span style={{ fontSize: 13.5, fontWeight: 600 }}>{a.name}</span><span style={{ fontSize: 13, fontWeight: 700 }}>{(a.gmv / 1000).toFixed(1)}k <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{CUR}</span></span></div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}><div style={{ flex: 1, height: 6, borderRadius: 999, background: 'var(--bg)', overflow: 'hidden' }}><div style={{ height: '100%', width: `${a.gmv / maxG * 100}%`, borderRadius: 999, background: `linear-gradient(90deg,${a.tint}cc,${a.tint})` }} /></div><span style={{ fontSize: 11, color: 'var(--green)', fontWeight: 700, whiteSpace: 'nowrap' }}>عمولة {Math.round(a.gmv * 0.06)}</span></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card title="إعدادات العمولة" desc="تُطبّق على كل المعارض الجديدة">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div><label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>نسبة عمولة المنصّة</label>
              <div style={{ position: 'relative' }}><input defaultValue="6" className="inp" style={{ ...inputStyle, paddingInlineEnd: 36 }} /><span style={{ position: 'absolute', insetInlineEnd: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 14, fontWeight: 700, color: 'var(--text-3)' }}>%</span></div></div>
            <div><label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>نسبة عربون التأكيد</label>
              <div style={{ position: 'relative' }}><input defaultValue="15" className="inp" style={{ ...inputStyle, paddingInlineEnd: 36 }} /><span style={{ position: 'absolute', insetInlineEnd: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 14, fontWeight: 700, color: 'var(--text-3)' }}>%</span></div></div>
            <div><label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>جدول التحويل للمعارض</label>
              <div style={{ position: 'relative' }}><select className="inp" style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}><option>كل أسبوعين</option><option>أسبوعيًا</option><option>شهريًا</option></select><Icon name="chevron-down" size={16} color="var(--text-3)" style={{ position: 'absolute', insetInlineStart: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} /></div></div>
            <Button icon="check" full>حفظ الإعدادات</Button>
          </div>
        </Card>
      </div>

      <Card title="آخر تحويلات العمولات" pad={0}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ background: 'var(--bg)' }}>{['التاريخ', 'عدد المعارض', 'إجمالي التحويل', 'الحالة', ''].map((h, i) => <th key={i} style={{ textAlign: 'start', padding: '11px 20px', fontSize: 12, fontWeight: 600, color: 'var(--text-3)' }}>{h}</th>)}</tr></thead>
          <tbody>{payouts.map((p, i) => (
            <tr key={i} className="row" style={{ borderTop: '1px solid var(--border)' }}>
              <td style={{ padding: '12px 20px', fontSize: 13.5, fontWeight: 600 }}>{p.d}</td>
              <td style={{ padding: '12px 20px', fontSize: 13.5, color: 'var(--text-2)' }}>{p.n} معارض</td>
              <td style={{ padding: '12px 20px', fontSize: 14, fontWeight: 700 }}>{p.a} <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{CUR}</span></td>
              <td style={{ padding: '12px 20px' }}><Pill tone="green" icon="check">مكتمل</Pill></td>
              <td style={{ padding: '12px 20px', textAlign: 'end' }}><button className="ic-btn"><Icon name="download" size={15} color="var(--text-2)" /></button></td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
    </div>
  );
}

// ============================================================
// Bookings (full txn table)
// ============================================================
function BookingsPage() {
  const [filter, setFilter] = uS2('all');
  const counts = { all: TXNS.length, active: TXNS.filter(t => t.status === 'active').length, confirmed: TXNS.filter(t => t.status === 'confirmed').length, completed: TXNS.filter(t => t.status === 'completed').length, cancelled: TXNS.filter(t => t.status === 'cancelled').length };
  const shown = filter === 'all' ? TXNS : TXNS.filter(t => t.status === filter);
  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <Kpi icon="receipt" tint="#2457D6" label="حجوزات اليوم" value="38" delta="6" deltaDir="up" sub="مقارنة بأمس" />
        <Kpi icon="gauge" tint="#7C3AED" label="نشطة الآن" value="64" sub="سيارات بحوزة العملاء" />
        <Kpi icon="check-circle" tint="#16A34A" label="مكتملة (يونيو)" value="780" sub="رحلة منتهية" />
        <Kpi icon="x-circle" tint="#DC2626" label="نسبة الإلغاء" value="4.2%" delta="0.5%" deltaDir="down" sub="تحسّن" />
      </div>
      <Card pad={0}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <Tabs tabs={[{ id: 'all', l: 'الكل' }, { id: 'active', l: 'نشطة' }, { id: 'confirmed', l: 'مؤكّدة' }, { id: 'completed', l: 'مكتملة' }, { id: 'cancelled', l: 'ملغاة' }]} value={filter} onChange={setFilter} counts={counts} />
          <Button variant="secondary" size="sm" icon="download">تصدير CSV</Button>
        </div>
        <TxnTable rows={shown} />
      </Card>
    </div>
  );
}

// ============================================================
// Customers
// ============================================================
function CustomersPage({ flash }) {
  const [list, setList] = uS2(CUSTOMERS.map((c, i) => ({ ...c, id: i })));
  const [q, setQ] = uS2('');
  const shown = list.filter(c => !q || c.name.includes(q) || c.city.includes(q));
  function toggleFlag(c) { setList(l => l.map(x => x.id === c.id ? { ...x, flag: !x.flag } : x)); flash(c.flag ? `تمت إزالة الإبلاغ عن ${c.name}` : `تم الإبلاغ عن ${c.name} للمراجعة`, 'flag'); }
  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <Kpi icon="users" tint="#2457D6" label="إجمالي العملاء" value="4,128" delta="184" deltaDir="up" sub="هذا الشهر" />
        <Kpi icon="badge-check" tint="#16A34A" label="موثّقون" value="3,640" sub="88% من العملاء" />
        <Kpi icon="receipt" tint="#7C3AED" label="متوسط الحجوزات" value="2.4" sub="لكل عميل" />
        <Kpi icon="flag" tint="#DC2626" label="حسابات مُبلّغ عنها" value={list.filter(c => c.flag).length} sub="بحاجة مراجعة" />
      </div>
      <Card pad={0}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>العملاء</div>
          <SearchInput value={q} onChange={e => setQ(e.target.value)} placeholder="ابحث عن عميل" />
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ background: 'var(--bg)' }}>{['العميل', 'المدينة', 'الرحلات', 'الإنفاق', 'التقييم', 'الحالة', ''].map((h, i) => <th key={i} style={{ textAlign: 'start', padding: '11px 18px', fontSize: 12, fontWeight: 600, color: 'var(--text-3)' }}>{h}</th>)}</tr></thead>
          <tbody>{shown.map(c => (
            <tr key={c.id} className="row" style={{ borderTop: '1px solid var(--border)' }}>
              <td style={{ padding: '12px 18px' }}><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Avatar name={c.name} tint={c.tint} size={36} /><div><div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 14, fontWeight: 600 }}>{c.name}{c.verified && <Icon name="badge-check" size={13} color="var(--primary)" />}</div><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>عضو منذ {c.since}</div></div></div></td>
              <td style={{ padding: '12px 18px', fontSize: 13.5, color: 'var(--text-2)' }}>{c.city}</td>
              <td style={{ padding: '12px 18px', fontSize: 13.5, fontWeight: 600 }}>{c.trips}</td>
              <td style={{ padding: '12px 18px', fontSize: 13.5, fontWeight: 700, whiteSpace: 'nowrap' }}>{c.spend} <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{CUR}</span></td>
              <td style={{ padding: '12px 18px' }}><span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600, color: c.rating < 4.2 ? 'var(--amber)' : 'var(--text)' }}><Icon name="star" size={13} color="#F59E0B" fill />{c.rating}</span></td>
              <td style={{ padding: '12px 18px' }}>{c.flag ? <Pill tone="red" icon="flag">مُبلّغ عنه</Pill> : <Pill tone="green" dot>جيّد</Pill>}</td>
              <td style={{ padding: '12px 18px', textAlign: 'end' }}><button className="ic-btn" title={c.flag ? 'إزالة الإبلاغ' : 'الإبلاغ'} onClick={() => toggleFlag(c)}><Icon name="flag" size={15} color={c.flag ? 'var(--red)' : 'var(--text-2)'} /></button></td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
    </div>
  );
}

// ============================================================
// Platform settings
// ============================================================
function SetToggle({ on, onChange }) {
  return <button onClick={() => onChange(!on)} style={{ width: 42, height: 24, borderRadius: 999, border: 'none', cursor: 'pointer', padding: 2, background: on ? 'var(--primary)' : 'var(--border-strong)', flexShrink: 0 }}><span style={{ display: 'block', width: 20, height: 20, borderRadius: 999, background: '#fff', boxShadow: 'var(--shadow-sm)', transform: on ? 'translateX(-18px)' : 'translateX(0)', transition: 'transform .18s ease' }} /></button>;
}
function SettingsPage() {
  const [feat, setFeat] = uS2({ delivery: true, cash: true, instant: false, reviews: true, multi: true });
  const set = k => setFeat(p => ({ ...p, [k]: !p[k] }));
  const cities = ['عمّان', 'إربد', 'الزرقاء', 'العقبة', 'رام الله', 'نابلس', 'الخليل', 'بيت لحم'];
  const flags = [['delivery', 'تفعيل خدمة التوصيل', 'السماح للمعارض بعرض توصيل السيارة'], ['cash', 'الدفع نقدًا عند الاستلام', 'إتاحة خيار الدفع النقدي للعملاء'], ['instant', 'التأكيد الفوري', 'تأكيد الحجوزات تلقائيًا دون موافقة المعرض'], ['reviews', 'التقييمات العامة', 'إظهار تقييمات العملاء على صفحات المعارض'], ['multi', 'تعدّد الفروع', 'السماح للمعرض بإضافة أكثر من فرع']];
  return (
    <div style={{ padding: 28, maxWidth: 760, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <Card title="هوية المنصّة">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div><label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>اسم المنصّة</label><input defaultValue="مشوار" className="inp" style={inputStyle} /></div>
          <div><label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 7 }}>بريد الدعم</label><input defaultValue="support@mishwar.app" dir="ltr" className="inp" style={inputStyle} /></div>
        </div>
      </Card>

      <Card title="المدن المدعومة" desc="المدن التي تستقبل فيها المنصّة معارض وحجوزات" action={<Button size="sm" icon="plus">إضافة مدينة</Button>}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
          {cities.map(c => <span key={c} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '8px 13px', borderRadius: 999, background: 'var(--bg)', border: '1px solid var(--border)', fontSize: 13, fontWeight: 600 }}><Icon name="map-pin" size={14} color="var(--text-3)" />{c}<Icon name="x" size={13} color="var(--text-3)" style={{ cursor: 'pointer' }} /></span>)}
        </div>
      </Card>

      <Card title="خصائص المنصّة">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {flags.map(([k, t, d], i) => (
            <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '14px 0', borderBottom: i < flags.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ flex: 1 }}><div style={{ fontSize: 13.5, fontWeight: 600 }}>{t}</div><div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{d}</div></div>
              <SetToggle on={feat[k]} onChange={() => set(k)} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

Object.assign(window, { DisputesPage, FinancePage, BookingsPage, CustomersPage, SettingsPage });
