/* ============================================================
   مشوار · كونسول الإدارة — الهيكل (sidebar · topbar · routing)
   ============================================================ */
const { useState: uSA, useMemo: uMA } = React;

const NAV = [
  { id: 'overview', l: 'نظرة عامة', icon: 'grid' },
  { id: 'agencies', l: 'المعارض', icon: 'store' },
  { id: 'verify', l: 'طلبات الاعتماد', icon: 'badge-check', badge: VERIF_QUEUE.length },
  { id: 'txns', l: 'الحجوزات', icon: 'receipt' },
  { id: 'disputes', l: 'النزاعات', icon: 'scale', badge: DISPUTES.filter(d => d.status !== 'resolved').length, danger: true },
  { id: 'finance', l: 'المالية والعمولات', icon: 'wallet' },
  { id: 'customers', l: 'العملاء', icon: 'users' },
];
const META = {
  overview: { t: 'نظرة عامة', s: 'مؤشّرات أداء منصّة مشوار' },
  agencies: { t: 'المعارض', s: 'إدارة المعارض المسجّلة على المنصّة' },
  verify: { t: 'طلبات الاعتماد', s: 'مراجعة واعتماد المعارض الجديدة' },
  txns: { t: 'الحجوزات', s: 'كل الحجوزات عبر المنصّة' },
  disputes: { t: 'النزاعات', s: 'فضّ النزاعات بين العملاء والمعارض' },
  finance: { t: 'المالية والعمولات', s: 'إيرادات المنصّة وتحويلات المعارض' },
  customers: { t: 'العملاء', s: 'قاعدة عملاء المنصّة' },
  settings: { t: 'الإعدادات', s: 'إعدادات المنصّة العامة' },
};

function Sidebar({ page, setPage }) {
  return (
    <aside style={{ width: 252, flexShrink: 0, background: 'var(--ink)', display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0 }}>
      <div style={{ padding: '20px 20px 16px', display: 'flex', alignItems: 'center', gap: 11 }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--grad)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#fff', fontSize: 17 }}>م</div>
        <div>
          <div style={{ fontSize: 15.5, fontWeight: 700, color: '#fff' }}>مشوار</div>
          <div style={{ fontSize: 11, color: '#8A8A99', display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="shield-check" size={11} color="#8A8A99" />كونسول الإدارة</div>
        </div>
      </div>
      <nav style={{ flex: 1, padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: 2, overflow: 'auto' }}>
        {NAV.map(n => {
          const on = page === n.id;
          return (
            <button key={n.id} onClick={() => setPage(n.id)} className="navbtn" style={{
              display: 'flex', alignItems: 'center', gap: 11, padding: '9px 12px', borderRadius: 9, border: 'none', cursor: 'pointer',
              background: on ? 'var(--ink-3)' : 'transparent', color: on ? '#fff' : '#A9AEBD', fontSize: 14, fontWeight: on ? 600 : 500, fontFamily: 'inherit', textAlign: 'start', width: '100%',
            }}>
              <Icon name={n.icon} size={19} sw={on ? 2 : 1.7} color={on ? '#fff' : '#8A8A99'} />
              <span style={{ flex: 1 }}>{n.l}</span>
              {n.badge ? <span style={{ minWidth: 19, height: 19, padding: '0 5px', borderRadius: 999, background: n.danger ? 'var(--red)' : 'var(--primary)', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n.badge}</span> : null}
            </button>
          );
        })}
        <div style={{ height: 1, background: 'var(--ink-3)', margin: '10px 4px' }} />
        <button onClick={() => setPage('settings')} className="navbtn" style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '9px 12px', borderRadius: 9, border: 'none', cursor: 'pointer', background: page === 'settings' ? 'var(--ink-3)' : 'transparent', color: page === 'settings' ? '#fff' : '#A9AEBD', fontSize: 14, fontWeight: 500, fontFamily: 'inherit', textAlign: 'start', width: '100%' }}>
          <Icon name="settings" size={19} color={page === 'settings' ? '#fff' : '#8A8A99'} /><span>الإعدادات</span>
        </button>
      </nav>
      <div style={{ padding: 12, borderTop: '1px solid var(--ink-3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px' }}>
          <div style={{ width: 38, height: 38, borderRadius: 999, background: 'var(--grad)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 15 }}>ع</div>
          <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 13.5, fontWeight: 600, color: '#fff' }}>عمر المدير</div><div style={{ fontSize: 11, color: '#8A8A99' }}>مشرف المنصّة</div></div>
          <Icon name="logout" size={17} color="#8A8A99" style={{ cursor: 'pointer' }} />
        </div>
      </div>
    </aside>
  );
}

function Topbar({ meta }) {
  return (
    <header style={{ height: 64, flexShrink: 0, background: 'var(--surface)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', position: 'sticky', top: 0, zIndex: 10 }}>
      <div><h1 style={{ fontSize: 19, fontWeight: 700, margin: 0 }}>{meta.t}</h1><div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 1 }}>{meta.s}</div></div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <SearchInput value="" onChange={() => {}} placeholder="بحث سريع…" width={220} />
        <button style={{ position: 'relative', width: 38, height: 38, borderRadius: 9, border: '1px solid var(--border-strong)', background: 'var(--surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="bell" size={18} color="var(--text-2)" /><span style={{ position: 'absolute', top: 8, insetInlineStart: 9, width: 7, height: 7, borderRadius: 99, background: 'var(--red)', border: '2px solid var(--surface)' }} />
        </button>
      </div>
    </header>
  );
}

function Toast({ toast }) {
  if (!toast) return null;
  return <div style={{ position: 'fixed', bottom: 24, insetInlineStart: 24, zIndex: 100, display: 'flex', alignItems: 'center', gap: 11, padding: '13px 18px', background: 'var(--ink)', color: '#fff', borderRadius: 12, boxShadow: '0 12px 40px rgba(0,0,0,0.3)', animation: 'fadeIn .2s ease', maxWidth: 420 }}>
    <div style={{ width: 30, height: 30, borderRadius: 8, background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={toast.icon} size={17} color="#fff" /></div>
    <span style={{ fontSize: 13.5, fontWeight: 500 }}>{toast.msg}</span>
  </div>;
}

function App() {
  const [page, setPage] = uSA('overview');
  const [toast, setToast] = uSA(null);
  const flash = (msg, icon = 'check') => { setToast({ msg, icon }); setTimeout(() => setToast(null), 2800); };
  const meta = META[page];
  return (
    <div style={{ display: 'flex', flexDirection: 'row-reverse', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar page={page} setPage={setPage} />
      <main style={{ flex: 1, minWidth: 0 }}>
        <Topbar meta={meta} />
        {page === 'overview' ? <OverviewPage setPage={setPage} />
          : page === 'agencies' ? <AgenciesPage flash={flash} />
          : page === 'verify' ? <VerifyPage flash={flash} />
          : page === 'txns' ? <BookingsPage />
          : page === 'disputes' ? <DisputesPage flash={flash} />
          : page === 'finance' ? <FinancePage />
          : page === 'customers' ? <CustomersPage flash={flash} />
          : <SettingsPage />}
      </main>
      <Toast toast={toast} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
