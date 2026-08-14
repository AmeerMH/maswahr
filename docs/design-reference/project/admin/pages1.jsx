/* ============================================================
   مشوار · كونسول الإدارة — صفحات (1): نظرة عامة · المعارض · الاعتماد
   ============================================================ */
const { useState: uS1, useMemo: uM1 } = React;

const TXN_ST = { confirmed: { l: 'مؤكّد', tone: 'blue' }, active: { l: 'نشط', tone: 'green' }, completed: { l: 'مكتمل', tone: 'neutral' }, cancelled: { l: 'ملغى', tone: 'red' } };

// ============================================================
// Overview
// ============================================================
function GmvChart() {
  const max = Math.max(...GMV_SERIES.map(d => d.v));
  return (
    <Card title="إجمالي قيمة الحجوزات (GMV)" desc="آخر 8 أشهر · بآلاف الدنانير">
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 176 }}>
        {GMV_SERIES.map((d, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end' }}>
            <span style={{ fontSize: 10.5, fontWeight: 700, color: d.partial ? 'var(--text-3)' : 'var(--text-2)' }}>{d.v}k</span>
            <div style={{ width: '100%', maxWidth: 40, height: `${d.v / max * 100}%`, borderRadius: '7px 7px 3px 3px', background: d.partial ? 'repeating-linear-gradient(45deg,var(--primary-tint),var(--primary-tint) 5px,#DCE7FB 5px,#DCE7FB 10px)' : 'linear-gradient(180deg,#3D6FE6,#2457D6)', border: d.partial ? '1px dashed var(--primary)' : 'none' }} />
            <span style={{ fontSize: 10.5, color: 'var(--text-3)' }}>{d.m.slice(0, 4)}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
function CitySplit() {
  const total = CITY_SPLIT.reduce((s, p) => s + p.v, 0);
  let acc = 0;
  const segs = CITY_SPLIT.map(p => { const a = acc / total * 360; acc += p.v; return `${p.c} ${a}deg ${acc / total * 360}deg`; }).join(',');
  return (
    <Card title="توزيع الحجوزات حسب المدينة">
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ position: 'relative', width: 116, height: 116, flexShrink: 0 }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 999, background: `conic-gradient(${segs})` }} />
          <div style={{ position: 'absolute', inset: 16, borderRadius: 999, background: 'var(--surface)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 20, fontWeight: 800 }}>{total}%</span>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {CITY_SPLIT.map(p => <div key={p.l} style={{ display: 'flex', alignItems: 'center', gap: 9 }}><span style={{ width: 9, height: 9, borderRadius: 3, background: p.c }} /><span style={{ flex: 1, fontSize: 13, color: 'var(--text-2)' }}>{p.l}</span><span style={{ fontSize: 13, fontWeight: 700 }}>{p.v}%</span></div>)}
        </div>
      </div>
    </Card>
  );
}
function ActivityFeed() {
  return (
    <Card title="نشاط المنصّة">
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {PLATFORM_ACTIVITY.map((a, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, paddingBottom: i < PLATFORM_ACTIVITY.length - 1 ? 15 : 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: a.tint + '14', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={a.icon} size={15} color={a.tint} /></div>
              {i < PLATFORM_ACTIVITY.length - 1 && <div style={{ flex: 1, width: 1.5, background: 'var(--border)', marginTop: 4 }} />}
            </div>
            <div style={{ paddingTop: 2 }}><div style={{ fontSize: 13, lineHeight: 1.5 }}>{a.text}</div><div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{a.when}</div></div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function OverviewPage({ setPage }) {
  const openD = DISPUTES.filter(d => d.status !== 'resolved').length;
  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div><div style={{ fontSize: 17, fontWeight: 700 }}>نظرة عامة على المنصّة</div><div style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 2 }}>الأحد · 8 يونيو 2026 — {VERIF_QUEUE.length} طلبات اعتماد و{openD} نزاعات بانتظار المراجعة</div></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Button variant="secondary" icon="download" size="sm">تصدير تقرير</Button>
          <Button icon="badge-check" size="sm" onClick={() => setPage('verify')}>مراجعة الاعتمادات</Button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <Kpi icon="store" tint="#2457D6" label="معارض نشطة" value={AGENCIES.filter(a => a.status === 'active').length} delta="2" deltaDir="up" sub="هذا الشهر" />
        <Kpi icon="receipt" tint="#7C3AED" label="حجوزات يونيو" value="913" delta="11%" deltaDir="up" sub="عن مايو" />
        <Kpi icon="wallet" tint="#16A34A" label="إيرادات العمولة" value="5,240" cur={CUR} delta="9%" deltaDir="up" sub="صافي يونيو" />
        <Kpi icon="scale" tint="#DC2626" label="نزاعات مفتوحة" value={openD} delta="1" deltaDir="down" sub="بحاجة قرار" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 18 }}>
        <GmvChart />
        <CitySplit />
      </div>

      {/* verification preview + activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 18 }}>
        <Card title="طلبات اعتماد بانتظار المراجعة" action={<Button variant="ghost" size="sm" iconRight="chevron-left" onClick={() => setPage('verify')}>عرض الكل</Button>} pad={0}>
          {VERIF_QUEUE.slice(0, 3).map((v, i) => (
            <div key={v.id} className="row" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 20px', borderTop: i ? '1px solid var(--border)' : 'none' }}>
              <CoMark name={v.name} tint={v.tint} size={38} />
              <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 13.5, fontWeight: 600 }}>{v.name}</div><div style={{ fontSize: 12, color: 'var(--text-3)' }}>{v.city} · {v.cars} سيارة · {v.when}</div></div>
              {v.docs.every(d => d.ok) ? <Pill tone="green" dot>المستندات مكتملة</Pill> : <Pill tone="amber" dot>مستندات ناقصة</Pill>}
            </div>
          ))}
        </Card>
        <ActivityFeed />
      </div>

      {/* recent txns */}
      <Card title="أحدث الحجوزات على المنصّة" action={<Button variant="ghost" size="sm" iconRight="chevron-left" onClick={() => setPage('txns')}>الكل</Button>} pad={0}>
        <TxnTable rows={TXNS.slice(0, 5)} />
      </Card>
    </div>
  );
}

// ---------- shared txn table ----------
function TxnTable({ rows }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead><tr style={{ background: 'var(--bg)' }}>{['رقم الحجز', 'العميل', 'المعرض', 'السيارة', 'القيمة', 'العمولة', 'الحالة', 'الوقت'].map((h, i) => <th key={i} style={{ textAlign: 'start', padding: '10px 20px', fontSize: 12, fontWeight: 600, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{h}</th>)}</tr></thead>
      <tbody>
        {rows.map((r, i) => { const s = TXN_ST[r.status]; return (
          <tr key={r.id} className="row" style={{ borderTop: '1px solid var(--border)' }}>
            <td style={{ padding: '12px 20px', fontSize: 13, fontFamily: 'ui-monospace,monospace', color: 'var(--text-2)' }}>{r.id}</td>
            <td style={{ padding: '12px 20px' }}><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Avatar name={r.cust} tint={r.custTint} size={28} /><span style={{ fontSize: 13.5, fontWeight: 600 }}>{r.cust}</span></div></td>
            <td style={{ padding: '12px 20px', fontSize: 13.5, color: 'var(--text-2)' }}>{r.agency}</td>
            <td style={{ padding: '12px 20px', fontSize: 13, color: 'var(--text-3)' }}>{r.car}</td>
            <td style={{ padding: '12px 20px', fontSize: 13.5, fontWeight: 700, whiteSpace: 'nowrap' }}>{r.amount} <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{CUR}</span></td>
            <td style={{ padding: '12px 20px', fontSize: 13, color: 'var(--green)', fontWeight: 600, whiteSpace: 'nowrap' }}>+{r.fee}</td>
            <td style={{ padding: '12px 20px' }}><Pill tone={s.tone}>{s.l}</Pill></td>
            <td style={{ padding: '12px 20px', fontSize: 12, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{r.when}</td>
          </tr>
        ); })}
      </tbody>
    </table>
  );
}

// ============================================================
// Agencies
// ============================================================
function AgenciesPage({ flash }) {
  const [list, setList] = uS1(AGENCIES);
  const [filter, setFilter] = uS1('all');
  const [q, setQ] = uS1('');
  const counts = uM1(() => ({ all: list.length, active: list.filter(a => a.status === 'active').length, suspended: list.filter(a => a.status === 'suspended').length }), [list]);
  const shown = list.filter(a => (filter === 'all' || a.status === filter) && (!q || a.name.includes(q) || a.city.includes(q) || a.owner.includes(q)));
  function toggle(a) { setList(l => l.map(x => x.id === a.id ? { ...x, status: x.status === 'active' ? 'suspended' : 'active' } : x)); flash(a.status === 'active' ? `تم تعليق «${a.name}»` : `تم تفعيل «${a.name}»`, a.status === 'active' ? 'pause' : 'check'); }

  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 22 }}>
        <Kpi icon="store" tint="#2457D6" label="إجمالي المعارض" value={list.length} sub="على المنصّة" />
        <Kpi icon="car" tint="#7C3AED" label="سيارات مُدرجة" value={list.reduce((s, a) => s + a.cars, 0)} sub="عبر كل المعارض" />
        <Kpi icon="wallet" tint="#16A34A" label="GMV تراكمي" value={(list.reduce((s, a) => s + a.gmv, 0) / 1000).toFixed(1) + 'k'} cur={CUR} sub="منذ الإطلاق" />
        <Kpi icon="star" tint="#D97706" label="متوسط التقييم" value={(list.reduce((s, a) => s + a.rating, 0) / list.length).toFixed(2)} sub="رضا العملاء" />
      </div>
      <Card pad={0}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '14px 18px', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
          <Tabs tabs={[{ id: 'all', l: 'الكل' }, { id: 'active', l: 'نشطة' }, { id: 'suspended', l: 'معلّقة' }]} value={filter} onChange={setFilter} counts={counts} />
          <SearchInput value={q} onChange={e => setQ(e.target.value)} placeholder="ابحث باسم المعرض أو المالك" />
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ background: 'var(--bg)' }}>{['المعرض', 'المدينة', 'الأسطول', 'الحجوزات', 'GMV', 'التقييم', 'الحالة', ''].map((h, i) => <th key={i} style={{ textAlign: 'start', padding: '11px 18px', fontSize: 12, fontWeight: 600, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{h}</th>)}</tr></thead>
          <tbody>
            {shown.map(a => (
              <tr key={a.id} className="row" style={{ borderTop: '1px solid var(--border)' }}>
                <td style={{ padding: '12px 18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                    <CoMark name={a.name} tint={a.tint} size={40} />
                    <div><div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 14, fontWeight: 600 }}>{a.name}{a.verified && <Icon name="badge-check" size={14} color="var(--primary)" />}</div><div style={{ fontSize: 12, color: 'var(--text-3)' }}>{a.owner} · انضمّ {a.since}</div></div>
                  </div>
                </td>
                <td style={{ padding: '12px 18px', fontSize: 13.5, color: 'var(--text-2)' }}>{a.city}</td>
                <td style={{ padding: '12px 18px', fontSize: 13.5, fontWeight: 600 }}>{a.cars}</td>
                <td style={{ padding: '12px 18px', fontSize: 13.5, color: 'var(--text-2)' }}>{a.trips}</td>
                <td style={{ padding: '12px 18px', fontSize: 13.5, fontWeight: 700, whiteSpace: 'nowrap' }}>{(a.gmv / 1000).toFixed(1)}k</td>
                <td style={{ padding: '12px 18px' }}><span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600 }}><Icon name="star" size={13} color="#F59E0B" fill />{a.rating}</span></td>
                <td style={{ padding: '12px 18px' }}>{a.status === 'active' ? <Pill tone="green" dot>نشط</Pill> : <Pill tone="red" dot>معلّق</Pill>}</td>
                <td style={{ padding: '12px 18px', whiteSpace: 'nowrap' }}>
                  <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                    <button className="ic-btn" title="فتح الصفحة العامة" onClick={() => window.open('Agency Page.html', '_blank')}><Icon name="external" size={15} color="var(--text-2)" /></button>
                    <button className="ic-btn" title={a.status === 'active' ? 'تعليق' : 'تفعيل'} onClick={() => toggle(a)}><Icon name={a.status === 'active' ? 'ban' : 'check'} size={15} color={a.status === 'active' ? 'var(--red)' : 'var(--green)'} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// ============================================================
// Verification queue (master-detail)
// ============================================================
function VerifyPage({ flash }) {
  const [queue, setQueue] = uS1(VERIF_QUEUE);
  const [selId, setSelId] = uS1(VERIF_QUEUE[0].id);
  const sel = queue.find(v => v.id === selId);
  function decide(v, ok) { setQueue(q => q.filter(x => x.id !== v.id)); flash(ok ? `تم اعتماد «${v.name}» ونشر صفحته` : `تم رفض طلب «${v.name}»`, ok ? 'badge-check' : 'x-circle'); setSelId(p => { const rest = queue.filter(x => x.id !== v.id); return rest.length ? rest[0].id : null; }); }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)' }}>
      <div style={{ width: 320, flexShrink: 0, borderInlineStart: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '15px 18px', borderBottom: '1px solid var(--border)' }}><div style={{ fontSize: 14, fontWeight: 700 }}>طلبات الاعتماد</div><div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{queue.length} بانتظار المراجعة</div></div>
        <div style={{ flex: 1, overflow: 'auto' }}>
          {queue.length ? queue.map((v, i) => (
            <button key={v.id} onClick={() => setSelId(v.id)} style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%', textAlign: 'start', padding: '13px 18px', border: 'none', borderBottom: i < queue.length - 1 ? '1px solid var(--border)' : 'none', borderInlineEnd: v.id === selId ? '3px solid var(--primary)' : '3px solid transparent', background: v.id === selId ? 'var(--primary-tint)' : 'transparent', cursor: 'pointer', fontFamily: 'inherit' }}>
              <CoMark name={v.name} tint={v.tint} size={38} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>{v.name}</span>{v.fresh && <span style={{ width: 7, height: 7, borderRadius: 99, background: 'var(--primary)' }} />}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{v.city} · {v.cars} سيارة · {v.when}</div>
              </div>
            </button>
          )) : <div style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-3)' }}><Icon name="check-circle" size={30} color="var(--green)" style={{ marginBottom: 10 }} /><div style={{ fontSize: 13.5 }}>لا طلبات معلّقة — أحسنت!</div></div>}
        </div>
      </div>

      <div style={{ flex: 1, minWidth: 0, overflow: 'auto', background: 'var(--bg)' }}>
        {sel ? (
          <div style={{ padding: 28, maxWidth: 720 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
              <CoMark name={sel.name} tint={sel.tint} size={60} radius={15} />
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: 21, fontWeight: 800, margin: 0 }}>{sel.name}</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6, fontSize: 13, color: 'var(--text-2)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name="map-pin" size={14} color="var(--text-3)" />{sel.city}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name="car" size={14} color="var(--text-3)" />{sel.cars} سيارة</span>
                </div>
              </div>
              <Pill tone="amber" dot>بانتظار المراجعة</Pill>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 18 }}>
              <Card title="بيانات المالك" pad={16}><div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}><Icon name="users" size={16} color="var(--text-3)" /><span style={{ fontSize: 13.5, fontWeight: 600 }}>{sel.owner}</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}><Icon name="phone" size={16} color="var(--text-3)" /><span style={{ fontSize: 13.5, direction: 'ltr' }}>{sel.phone}</span></div>
              </div></Card>
              <Card title="الرابط المطلوب" pad={16}>
                <div style={{ fontSize: 13.5, fontFamily: 'ui-monospace,monospace', color: 'var(--primary)', fontWeight: 600 }}>mishwar.app/{sel.name.replace(/\s/g, '-')}</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 6 }}>يُنشر تلقائيًا عند الاعتماد</div>
              </Card>
            </div>

            <Card title="المستندات المرفقة" desc="راجع كل مستند قبل اتخاذ القرار" pad={0}>
              {sel.docs.map((d, i) => (
                <div key={i} className="row" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 18px', borderTop: i ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: d.ok ? 'var(--green-tint)' : 'var(--amber-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={d.ok ? 'file-text' : 'alert-triangle'} size={17} color={d.ok ? 'var(--green)' : 'var(--amber)'} /></div>
                  <span style={{ flex: 1, fontSize: 13.5, fontWeight: 600 }}>{d.k}</span>
                  {d.ok ? <Pill tone="green" icon="check">مُرفق</Pill> : <Pill tone="amber">غير مكتمل</Pill>}
                  <button className="ic-btn"><Icon name="eye" size={15} color="var(--text-2)" /></button>
                </div>
              ))}
            </Card>

            {sel.note && <div style={{ marginTop: 16, padding: 14, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, display: 'flex', gap: 10 }}><Icon name="message-square" size={16} color="var(--text-3)" style={{ marginTop: 2 }} /><div><div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 3 }}>ملاحظة المتقدّم</div><div style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.6 }}>{sel.note}</div></div></div>}

            <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
              <Button variant="green" size="lg" icon="badge-check" onClick={() => decide(sel, true)} style={{ flex: 1 }}>اعتماد ونشر المعرض</Button>
              <Button variant="danger" size="lg" icon="x-circle" onClick={() => decide(sel, false)}>رفض</Button>
              <Button variant="secondary" size="lg" icon="message-square">مراسلة</Button>
            </div>
          </div>
        ) : <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-3)', gap: 12 }}><Icon name="check-circle" size={40} color="var(--green)" /><div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-2)' }}>كل الطلبات تمّت مراجعتها</div></div>}
      </div>
    </div>
  );
}

Object.assign(window, { OverviewPage, AgenciesPage, VerifyPage, TxnTable, TXN_ST });
