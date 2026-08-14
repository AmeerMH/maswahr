/* ============================================================
   مشوار · لوحة المعرض — صفحتي العامة (Link in bio)
   معاينة الصفحة التي يراها العميل + أدوات المشاركة
   ============================================================ */
const { useState: uSP } = React;

const PG_URL = 'mishwar.app/elite.rentals';

// ---------- deterministic QR-ish pattern ----------
function QRPlaceholder({ size = 132 }) {
  const N = 21;
  const cells = [];
  // simple PRNG for a stable pattern
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) cells.push(rnd() > 0.5);
  const isFinder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= N - 7) || (r >= N - 7 && c < 7);
  return (
    <div style={{ width: size, height: size, padding: 8, background: '#fff', borderRadius: 12, border: '1px solid var(--border)', position: 'relative' }}>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${N},1fr)`, width: '100%', height: '100%', gap: 0 }}>
        {cells.map((on, i) => { const r = Math.floor(i / N), c = i % N; const f = isFinder(r, c); return <div key={i} style={{ background: f ? 'transparent' : (on ? '#131722' : 'transparent') }} />; })}
      </div>
      {/* finders */}
      {[[8, 8], [8, 'auto'], ['auto', 8]].map((pos, k) => (
        <div key={k} style={{ position: 'absolute', top: pos[0] === 'auto' ? 'auto' : pos[0], bottom: pos[0] === 'auto' ? 8 : 'auto', insetInlineStart: pos[1] === 'auto' ? 'auto' : pos[1], insetInlineEnd: pos[1] === 'auto' ? 8 : 'auto', width: 34, height: 34, border: '5px solid #131722', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 12, height: 12, background: '#131722', borderRadius: 3 }} />
        </div>
      ))}
    </div>
  );
}

// ---------- mini car card inside preview ----------
function PrevCar({ make, en, cat, price, rating }) {
  const tints = { economy: '#0E9F9F', family: '#2457D6', suv: '#16A34A', luxury: '#7C3AED', van: '#D97706', ev: '#0891B2' };
  const t = tints[cat] || '#2457D6';
  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', background: 'var(--surface)' }}>
      <div style={{ height: 64, background: t + '12', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid ' + t + '18' }}><Icon name="car-front" size={30} color={t} sw={1.5} /></div>
      <div style={{ padding: '8px 9px' }}>
        <div style={{ fontSize: 11.5, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{make}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)' }}>{price}<span style={{ fontSize: 9, color: 'var(--text-3)', fontWeight: 600 }}> د.أ/يوم</span></span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 10, color: 'var(--text-2)', fontWeight: 600 }}><Icon name="star" size={10} color="#F5A524" />{rating}</span>
        </div>
      </div>
    </div>
  );
}

// ---------- phone preview of public page ----------
function PublicPreview() {
  const cars = [
    { make: 'هيونداي أكسنت', cat: 'economy', price: 22, rating: 4.8 },
    { make: 'تويوتا كورولا', cat: 'family', price: 30, rating: 4.9 },
    { make: 'كيا سبورتاج', cat: 'suv', price: 45, rating: 4.7 },
    { make: 'تسلا موديل 3', cat: 'ev', price: 110, rating: 5.0 },
    { make: 'مرسيدس E200', cat: 'luxury', price: 95, rating: 5.0 },
    { make: 'هيونداي ستاريا', cat: 'van', price: 60, rating: 4.7 },
  ];
  return (
    <div style={{ width: 320, flexShrink: 0, borderRadius: 30, border: '8px solid #1B2030', background: 'var(--bg)', overflow: 'hidden', boxShadow: '0 24px 60px rgba(16,24,40,0.22)', height: 640, display: 'flex', flexDirection: 'column' }}>
      {/* status bar */}
      <div style={{ height: 30, background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px', fontSize: 11, fontWeight: 700, color: 'var(--text)', flexShrink: 0 }}>
        <span>9:41</span><span style={{ fontSize: 10, color: 'var(--text-3)' }}>{PG_URL}</span>
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>
        {/* cover + header */}
        <div style={{ height: 84, background: 'linear-gradient(135deg,#2457D6,#1C49B8)', position: 'relative' }} />
        <div style={{ padding: '0 16px', marginTop: -34 }}>
          <div style={{ width: 68, height: 68, borderRadius: 18, background: '#fff', border: '3px solid #fff', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#2457D6,#1C49B8)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 28 }}>ن</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10 }}>
            <span style={{ fontSize: 17, fontWeight: 800 }}>معرض النخبة</span>
            <Icon name="badge-check" size={16} color="var(--primary)" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6, fontSize: 11.5, color: 'var(--text-2)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}><Icon name="star" size={12} color="#F5A524" />4.9 (212)</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}><Icon name="map-pin" size={12} color="var(--text-3)" />عمّان</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}><Icon name="car" size={12} color="var(--text-3)" />16 سيارة</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-2)', lineHeight: 1.6, margin: '10px 0 0' }}>أسطول حديث من السيارات الاقتصادية والفاخرة مع تسليم داخل عمّان والمطار.</p>
          {/* CTAs */}
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <div style={{ flex: 1, background: 'var(--primary)', color: '#fff', borderRadius: 10, padding: '9px', textAlign: 'center', fontSize: 12.5, fontWeight: 700 }}>تصفّح السيارات</div>
            <div style={{ width: 42, background: '#25D366', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="whatsapp" size={18} color="#fff" /></div>
            <div style={{ width: 42, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="phone" size={17} color="var(--text-2)" /></div>
          </div>
        </div>
        {/* fleet */}
        <div style={{ padding: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>الأسطول</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
            {cars.map((c, i) => <PrevCar key={i} {...c} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Page
// ============================================================
function PublicPagePage() {
  const [copied, setCopied] = uSP(false);
  const [pub, setPub] = uSP(true);
  function copy() { setCopied(true); setTimeout(() => setCopied(false), 1800); try { navigator.clipboard && navigator.clipboard.writeText('https://' + PG_URL); } catch (e) {} }
  const socials = [
    { icon: 'instagram', l: 'انسخ للبايو', sub: 'Instagram' },
    { icon: 'whatsapp', l: 'شارك على واتساب', sub: 'WhatsApp' },
    { icon: 'link', l: 'انسخ الرابط', sub: 'أي مكان' },
  ];
  return (
    <div style={{ padding: 28, display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
      {/* left: controls */}
      <div style={{ flex: 1, minWidth: 380, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* status banner */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 42, height: 42, borderRadius: 10, background: pub ? 'var(--green-tint)' : 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={pub ? 'globe' : 'eye'} size={20} color={pub ? 'var(--green)' : 'var(--text-3)'} /></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14.5, fontWeight: 700 }}>{pub ? 'صفحتك منشورة ومتاحة للجمهور' : 'صفحتك مخفية حاليًا'}</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 2 }}>{pub ? 'أي شخص يملك الرابط يقدر يشوف سياراتك ويحجز' : 'فعّلها لتبدأ باستقبال الحجوزات'}</div>
          </div>
          <button onClick={() => setPub(!pub)} style={{ width: 46, height: 26, borderRadius: 999, border: 'none', cursor: 'pointer', padding: 2, background: pub ? 'var(--green)' : 'var(--border-strong)' }}>
            <span style={{ display: 'block', width: 22, height: 22, borderRadius: 999, background: '#fff', boxShadow: 'var(--shadow-sm)', transform: pub ? 'translateX(-20px)' : 'translateX(0)', transition: 'transform .18s ease' }} />
          </button>
        </div>

        {/* link */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 4px' }}>رابط المشاركة</h3>
          <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginBottom: 14 }}>حطّه في بايو إنستغرام أو شاركه مباشرة مع عملائك</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 9, padding: '10px 14px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10, direction: 'ltr' }}>
              <Icon name="link" size={16} color="var(--text-3)" />
              <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)', fontFamily: 'ui-monospace,monospace' }}>{PG_URL}</span>
            </div>
            <Button icon={copied ? 'check' : 'copy'} onClick={copy} style={copied ? { background: 'var(--green)', borderColor: 'var(--green)' } : null}>{copied ? 'تم النسخ' : 'نسخ'}</Button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 14 }}>
            {socials.map(s => (
              <button key={s.sub} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, padding: '14px 8px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 11, cursor: 'pointer', fontFamily: 'inherit' }}>
                <Icon name={s.icon} size={20} color="var(--text-2)" />
                <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text)' }}>{s.sub}</span>
              </button>
            ))}
          </div>
        </div>

        {/* QR */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20, display: 'flex', alignItems: 'center', gap: 18 }}>
          <QRPlaceholder />
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 4px' }}>رمز QR</h3>
            <div style={{ fontSize: 12.5, color: 'var(--text-3)', lineHeight: 1.6, marginBottom: 14 }}>اطبعه على بطاقة المعرض أو لوحة الاستقبال — يفتح صفحتك مباشرة عند المسح.</div>
            <Button variant="secondary" size="sm" icon="download">تنزيل الرمز</Button>
          </div>
        </div>

        {/* page stats */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 16px' }}>أداء الصفحة · آخر 30 يوم</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
            {[{ icon: 'eye', v: '1,284', l: 'زيارة', tint: '#2457D6' }, { icon: 'car', v: '342', l: 'فتح سيارة', tint: '#7C3AED' }, { icon: 'inbox', v: '48', l: 'طلب حجز', tint: '#16A34A' }].map(s => (
              <div key={s.l} style={{ background: 'var(--bg)', borderRadius: 11, padding: 14, textAlign: 'center' }}>
                <Icon name={s.icon} size={18} color={s.tint} style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: 20, fontWeight: 800 }}>{s.v}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 14, padding: '10px 14px', background: 'var(--green-tint)', borderRadius: 10, fontSize: 12.5, color: 'var(--green)', fontWeight: 600 }}>
            <Icon name="trending-up" size={15} color="var(--green)" />معدّل التحويل 14% — أعلى من متوسط المنصّة (9%)
          </div>
        </div>
      </div>

      {/* right: preview */}
      <div style={{ flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-2)' }}>معاينة مباشرة</span>
          <Button variant="secondary" size="sm" icon="external" onClick={() => window.open('Agency Page.html', '_blank')}>فتح الصفحة</Button>
        </div>
        <div onClick={() => window.open('Agency Page.html', '_blank')} style={{ cursor: 'pointer' }}><PublicPreview /></div>
      </div>
    </div>
  );
}

Object.assign(window, { PublicPagePage });
