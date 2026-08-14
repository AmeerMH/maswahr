/* ============================================================
   مشوار · لوحة المعرض — التقييمات
   ملخّص التقييم · توزيع النجوم · ردود المعرض على العملاء
   ============================================================ */
const { useState: uSR, useMemo: uMR } = React;

// ---------- stars ----------
function RvStars({ value, size = 14 }) {
  return (
    <span style={{ display: 'inline-flex', gap: 1.5 }}>
      {[1, 2, 3, 4, 5].map(i => <Icon key={i} name="star" size={size} color={i <= value ? '#F5A524' : '#DDE1E8'} />)}
    </span>
  );
}

const RV_TINTS = ['#2457D6', '#7C3AED', '#0E9F9F', '#15803D', '#D97706', '#DB2777'];

function rvSeed() {
  return [
    { id: 'rv1', name: 'محمد العلي', av: 'م', tint: 0, rating: 5, car: 'هيونداي أكسنت', when: 'قبل يومين', verified: true,
      text: 'سيارة نظيفة جدًا والتسليم كان سريع وسلس. التعامل راقٍ من بداية الحجز للتسليم. أكيد رح أأجّر منهم مرة ثانية.', reply: null },
    { id: 'rv2', name: 'نور القاسم', av: 'ن', tint: 1, rating: 5, car: 'تويوتا كورولا', when: 'قبل 3 أيام', verified: true,
      text: 'الكورولا هايبرد وفّرت عليّ كثير بنزين بالرحلة. السيارة كانت ممتازة ونظيفة.', reply: 'شكرًا نور، سعداء إنها عجبتك — بانتظارك دايمًا.' },
    { id: 'rv3', name: 'خالد العمري', av: 'خ', tint: 4, rating: 4, car: 'كيا سبورتاج', when: 'قبل أسبوع', verified: true,
      text: 'السيارة حلوة والسعر منطقي، بس تأخّر التسليم شوي عن الموعد المتفق عليه.', reply: null },
    { id: 'rv4', name: 'سلمى حدّاد', av: 'س', tint: 2, rating: 5, car: 'هيونداي أكسنت', when: 'قبل أسبوع', verified: true,
      text: 'خدمة ممتازة وردّ سريع على الواتساب. السيارة بحالة الوكالة.', reply: 'يسعدنا تقييمك سلمى 🌟' },
    { id: 'rv5', name: 'أحمد الزعبي', av: 'أ', tint: 3, rating: 5, car: 'تسلا موديل 3', when: 'قبل أسبوعين', verified: true,
      text: 'تجربة التسلا كانت رائعة، والمعرض محترف بكل تفصيلة. شحن السيارة كان كامل عند الاستلام.', reply: null },
    { id: 'rv6', name: 'ليث ناصر', av: 'ل', tint: 5, rating: 3, car: 'كيا بيكانتو', when: 'قبل 3 أسابيع', verified: false,
      text: 'السيارة كويسة للسعر لكن كانت بحاجة لتنظيف داخلي أكثر.', reply: 'نعتذر ليث عن الملاحظة، صار في تشديد على نظافة السيارات. نقدّر صراحتك.' },
  ];
}

// ---------- summary ----------
function RvSummary({ reviews }) {
  const total = reviews.length;
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / total).toFixed(1);
  const dist = [5, 4, 3, 2, 1].map(n => ({ n, c: reviews.filter(r => r.rating === n).length }));
  const replied = reviews.filter(r => r.reply).length;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1fr', gap: 18, marginBottom: 22 }}>
      {/* big avg */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ fontSize: 46, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.02em' }}>{avg}</div>
        <div style={{ marginTop: 10 }}><RvStars value={Math.round(avg)} size={18} /></div>
        <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 8 }}>بناءً على {total} تقييم</div>
      </div>
      {/* distribution */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 9 }}>
        {dist.map(d => (
          <div key={d.n} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, width: 30, fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)' }}>{d.n}<Icon name="star" size={11} color="#F5A524" /></span>
            <div style={{ flex: 1, height: 8, borderRadius: 999, background: 'var(--bg)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${total ? d.c / total * 100 : 0}%`, borderRadius: 999, background: '#F5A524', transition: 'width .4s ease' }} />
            </div>
            <span style={{ width: 22, textAlign: 'start', fontSize: 12.5, color: 'var(--text-3)', fontWeight: 600 }}>{d.c}</span>
          </div>
        ))}
      </div>
      {/* response */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}><span style={{ fontSize: 26, fontWeight: 800 }}>{Math.round(replied / total * 100)}%</span></div>
          <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 2 }}>نسبة الردّ على التقييمات</div>
        </div>
        <div style={{ height: 1, background: 'var(--border)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--text-2)' }}>
          <Icon name="message-square" size={15} color="var(--text-3)" />ردّيت على {replied} من {total} — {total - replied} بانتظار ردّك
        </div>
      </div>
    </div>
  );
}

// ---------- review card ----------
function RvCard({ r, onReply }) {
  const [open, setOpen] = uSR(false);
  const [txt, setTxt] = uSR('');
  function send() { if (txt.trim()) { onReply(r.id, txt.trim()); setOpen(false); setTxt(''); } }
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 18 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ width: 42, height: 42, borderRadius: 999, background: RV_TINTS[r.tint], color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 17, flexShrink: 0 }}>{r.av}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontSize: 14, fontWeight: 700 }}>{r.name}</span>
              {r.verified && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10.5, fontWeight: 600, color: 'var(--green)', background: 'var(--green-tint)', padding: '2px 7px', borderRadius: 999 }}><Icon name="check-circle" size={11} />حجز موثّق</span>}
            </div>
            <span style={{ fontSize: 11.5, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{r.when}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 6 }}>
            <RvStars value={r.rating} size={14} />
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>·</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-2)', fontWeight: 600 }}><Icon name="car-front" size={13} color="var(--text-3)" />{r.car}</span>
          </div>
          <p style={{ fontSize: 13.5, color: 'var(--text)', lineHeight: 1.65, margin: '10px 0 0' }}>{r.text}</p>

          {/* reply shown */}
          {r.reply && (
            <div style={{ marginTop: 12, padding: 12, background: 'var(--primary-tint)', borderRadius: 11, borderInlineStart: '3px solid var(--primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
                <Icon name="reply" size={13} color="var(--primary)" />
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>ردّ معرض النخبة</span>
              </div>
              <p style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.6, margin: 0 }}>{r.reply}</p>
            </div>
          )}

          {/* reply composer */}
          {!r.reply && !open && (
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <Button variant="secondary" size="sm" icon="reply" onClick={() => setOpen(true)}>ردّ</Button>
              <Button variant="ghost" size="sm" icon="flag">إبلاغ</Button>
            </div>
          )}
          {!r.reply && open && (
            <div style={{ marginTop: 12 }}>
              <textarea autoFocus value={txt} onChange={e => setTxt(e.target.value)} rows={2} placeholder="اكتب ردًّا لطيفًا للعميل…" className="inp" style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6, fontSize: 13.5 }} />
              <div style={{ display: 'flex', gap: 8, marginTop: 9 }}>
                <Button size="sm" icon="send" onClick={send} disabled={!txt.trim()}>نشر الردّ</Button>
                <Button variant="ghost" size="sm" onClick={() => { setOpen(false); setTxt(''); }}>إلغاء</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Page
// ============================================================
function ReviewsPage() {
  const [reviews, setReviews] = uSR(rvSeed);
  const [filter, setFilter] = uSR('all');

  const counts = uMR(() => ({
    all: reviews.length,
    pending: reviews.filter(r => !r.reply).length,
    replied: reviews.filter(r => r.reply).length,
  }), [reviews]);

  const shown = reviews.filter(r => filter === 'all' ? true : filter === 'pending' ? !r.reply : !!r.reply);
  const reply = (id, text) => setReviews(rs => rs.map(r => r.id === id ? { ...r, reply: text } : r));

  const tabs = [{ id: 'all', l: 'الكل' }, { id: 'pending', l: 'بانتظار الردّ' }, { id: 'replied', l: 'تم الردّ' }];

  return (
    <div style={{ padding: 28 }}>
      <RvSummary reviews={reviews} />

      {/* toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'inline-flex', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 9, padding: 3, gap: 2 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setFilter(t.id)} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 14px', borderRadius: 7, border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600,
              background: filter === t.id ? 'var(--primary)' : 'transparent', color: filter === t.id ? '#fff' : 'var(--text-2)',
            }}>
              {t.l}<span style={{ fontSize: 11, fontWeight: 700, color: filter === t.id ? '#fff' : 'var(--text-3)', background: filter === t.id ? 'rgba(255,255,255,0.22)' : 'var(--bg)', padding: '1px 7px', borderRadius: 999 }}>{counts[t.id]}</span>
            </button>
          ))}
        </div>
        <Button variant="secondary" size="sm" icon="external" onClick={() => window.open('Agency Page.html', '_blank')}>عرض على صفحتي العامة</Button>
      </div>

      {/* list */}
      {shown.length ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {shown.map(r => <RvCard key={r.id} r={r} onReply={reply} />)}
        </div>
      ) : (
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '60px 20px', textAlign: 'center' }}>
          <Icon name="star" size={28} color="var(--text-3)" style={{ margin: '0 auto 10px' }} />
          <div style={{ fontSize: 14, color: 'var(--text-3)' }}>لا تقييمات في هذا التبويب</div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { ReviewsPage });
