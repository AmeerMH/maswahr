/* ============================================================
   مشوار · لوحة المعرض — Dashboard app
   ============================================================ */
const { useState, useMemo } = React;

const CUR = 'د.أ';
const CAT = [
  { v: 'economy', l: 'اقتصادية' }, { v: 'family', l: 'عائلية' }, { v: 'suv', l: 'دفع رباعي' },
  { v: 'luxury', l: 'فاخرة' }, { v: 'van', l: '7 ركاب' }, { v: 'ev', l: 'كهربائية' },
];
const CATL = Object.fromEntries(CAT.map(c => [c.v, c.l]));
const GEARS = [{ v: 'أوتوماتيك', l: 'أوتوماتيك' }, { v: 'يدوي', l: 'يدوي' }];
const FUELS = [{ v: 'بنزين', l: 'بنزين' }, { v: 'ديزل', l: 'ديزل' }, { v: 'هايبرد', l: 'هايبرد' }, { v: 'كهرباء', l: 'كهرباء' }];
const STATUS_OPTS = [{ v: 'available', l: 'متاحة' }, { v: 'rented', l: 'مؤجّرة' }, { v: 'maintenance', l: 'تحت الصيانة' }];

const SEED = [
  { id: 1, make: 'هيونداي', model: 'أكسنت', en: 'Hyundai Accent', year: 2023, plate: '42-31875', cat: 'economy', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, status: 'available',
    rates: mkRates({ hour: 4, packages: [{ hours: 4, price: 12 }, { hours: 8, price: 18 }, { hours: 12, price: 22 }], day: 22, week: 130, month: 480 }), deposit: 50, mileage: { unlimited: false, dailyLimit: 250, extraKm: 0.1 } },
  { id: 2, make: 'كيا', model: 'بيكانتو', en: 'Kia Picanto', year: 2022, plate: '35-11920', cat: 'economy', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 4, status: 'rented',
    rates: mkRates({ hour: 3, day: 18, week: 105, month: 400 }), deposit: 40, mileage: { unlimited: true, dailyLimit: 0, extraKm: 0 } },
  { id: 3, make: 'تويوتا', model: 'كورولا', en: 'Toyota Corolla', year: 2024, plate: '51-44012', cat: 'family', gear: 'أوتوماتيك', fuel: 'هايبرد', seats: 5, status: 'available',
    rates: mkRates({ day: 30, week: 180, month: 650 }), deposit: 75, mileage: { unlimited: false, dailyLimit: 300, extraKm: 0.12 } },
  { id: 4, make: 'كيا', model: 'سبورتاج', en: 'Kia Sportage', year: 2023, plate: '47-22087', cat: 'suv', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, status: 'rented',
    rates: mkRates({ day: 45, week: 270, month: 980 }), deposit: 150, mileage: { unlimited: false, dailyLimit: 300, extraKm: 0.15 } },
  { id: 5, make: 'هيونداي', model: 'توسان', en: 'Hyundai Tucson', year: 2024, plate: '22-90561', cat: 'suv', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, status: 'available',
    rates: mkRates({ day: 48, week: 290, month: 1050 }), deposit: 150, mileage: { unlimited: false, dailyLimit: 300, extraKm: 0.15 } },
  { id: 6, make: 'مرسيدس', model: 'E200', en: 'Mercedes E200', year: 2023, plate: '11-77340', cat: 'luxury', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, status: 'maintenance',
    rates: mkRates({ day: 95, week: 580, month: 2100 }), deposit: 300, mileage: { unlimited: false, dailyLimit: 250, extraKm: 0.3 } },
  { id: 7, make: 'هيونداي', model: 'ستاريا', en: 'Hyundai Staria', year: 2023, plate: '38-50122', cat: 'van', gear: 'أوتوماتيك', fuel: 'ديزل', seats: 8, status: 'available',
    rates: mkRates({ day: 60, week: 360, month: 1300 }), deposit: 150, mileage: { unlimited: false, dailyLimit: 300, extraKm: 0.15 } },
  { id: 8, make: 'تسلا', model: 'موديل 3', en: 'Tesla Model 3', year: 2024, plate: '90-31200', cat: 'ev', gear: 'أوتوماتيك', fuel: 'كهرباء', seats: 5, status: 'available',
    rates: mkRates({ hour: 8, packages: [{ hours: 4, price: 30 }, { hours: 8, price: 55 }], day: 110, week: 660, month: 2400 }), deposit: 300, mileage: { unlimited: true, dailyLimit: 0, extraKm: 0 } },
];

// ============================================================
// Sidebar
// ============================================================
function Sidebar({ page, setPage }) {
  const nav = [
    { id: 'dashboard', l: 'لوحة التحكم', icon: 'dashboard' },
    { id: 'cars', l: 'السيارات', icon: 'car' },
    { id: 'requests', l: 'الطلبات', icon: 'inbox', badge: 3 },
    { id: 'calendar', l: 'التقويم', icon: 'calendar' },
    { id: 'page', l: 'صفحتي العامة', icon: 'file' },
    { id: 'reviews', l: 'التقييمات', icon: 'star' },
  ];
  return (
    <aside style={{ width: 248, flexShrink: 0, background: 'var(--surface)', borderInlineStart: '1px solid var(--border)', display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0 }}>
      <div style={{ padding: '20px 20px 16px', display: 'flex', alignItems: 'center', gap: 11 }}>
        <div style={{ width: 36, height: 36, borderRadius: 9, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="car-front" size={21} color="#fff" /></div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>مشوار</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>لوحة المعرض</div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {nav.map(n => {
          const on = page === n.id;
          return (
            <button key={n.id} onClick={() => setPage(n.id)} style={{
              display: 'flex', alignItems: 'center', gap: 11, padding: '9px 12px', borderRadius: 9, border: 'none', cursor: 'pointer',
              background: on ? 'var(--primary-tint)' : 'transparent', color: on ? 'var(--primary)' : 'var(--text-2)',
              fontSize: 14, fontWeight: on ? 600 : 500, fontFamily: 'inherit', textAlign: 'start', width: '100%', position: 'relative',
            }}>
              <Icon name={n.icon} size={19} sw={on ? 2 : 1.7} />
              <span style={{ flex: 1 }}>{n.l}</span>
              {n.badge && <span style={{ minWidth: 19, height: 19, padding: '0 5px', borderRadius: 999, background: 'var(--red)', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n.badge}</span>}
            </button>
          );
        })}
        <div style={{ height: 1, background: 'var(--border)', margin: '10px 4px' }} />
        <button onClick={() => setPage('settings')} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '9px 12px', borderRadius: 9, border: 'none', cursor: 'pointer', background: page === 'settings' ? 'var(--primary-tint)' : 'transparent', color: page === 'settings' ? 'var(--primary)' : 'var(--text-2)', fontSize: 14, fontWeight: 500, fontFamily: 'inherit', textAlign: 'start', width: '100%' }}>
          <Icon name="settings" size={19} /><span>الإعدادات</span>
        </button>
      </nav>

      <div style={{ padding: 12, borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 8px' }}>
          <div style={{ width: 38, height: 38, borderRadius: 9, background: 'linear-gradient(135deg,#2457D6,#1C49B8)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16 }}>ن</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>معرض النخبة</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 3 }}><Icon name="map-pin" size={11} />عمّان · الأردن</div>
          </div>
          <Icon name="logout" size={17} color="var(--text-3)" style={{ cursor: 'pointer' }} />
        </div>
      </div>
    </aside>
  );
}

// ============================================================
// Topbar
// ============================================================
function Topbar({ title, sub }) {
  return (
    <header style={{ height: 64, flexShrink: 0, background: 'var(--surface)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', position: 'sticky', top: 0, zIndex: 10 }}>
      <div>
        <h1 style={{ fontSize: 19, fontWeight: 700, color: 'var(--text)', margin: 0 }}>{title}</h1>
        {sub && <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 1 }}>{sub}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Button variant="secondary" icon="external" size="sm" onClick={() => window.open('Agency Page.html', '_blank')}>معاينة صفحتي</Button>
        <button style={{ position: 'relative', width: 38, height: 38, borderRadius: 9, border: '1px solid var(--border-strong)', background: 'var(--surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="bell" size={18} color="var(--text-2)" />
          <span style={{ position: 'absolute', top: 8, insetInlineStart: 9, width: 7, height: 7, borderRadius: 99, background: 'var(--red)', border: '2px solid var(--surface)' }} />
        </button>
      </div>
    </header>
  );
}

// ============================================================
// Stat cards
// ============================================================
function StatCard({ icon, tint, label, value, sub }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 500 }}>{label}</span>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: tint + '14', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={18} color={tint} /></div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span style={{ fontSize: 28, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.01em' }}>{value}</span>
        {sub && <span style={{ fontSize: 12.5, color: 'var(--text-3)' }}>{sub}</span>}
      </div>
    </div>
  );
}

// ---------- Price cell (flexible) ----------
function PriceCell({ car }) {
  const low = lowestRate(car.rates);
  const tags = enabledUnitTags(car.rates);
  if (!low) return <span style={{ fontSize: 12.5, color: 'var(--text-3)' }}>—</span>;
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <span style={{ fontSize: 11, color: 'var(--text-3)' }}>من</span>
        <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>{low.price}</span>
        <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{CUR}/{low.unit}</span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 5 }}>
        {tags.map(t => <span key={t} style={{ fontSize: 10.5, color: 'var(--text-2)', background: 'var(--bg)', border: '1px solid var(--border)', padding: '1px 7px', borderRadius: 6 }}>{t}</span>)}
      </div>
    </div>
  );
}

// ============================================================
// Fleet page
// ============================================================
function FleetPage({ cars, setCars, openAdd, openEdit }) {
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');

  const counts = useMemo(() => ({
    all: cars.length,
    available: cars.filter(c => c.status === 'available').length,
    rented: cars.filter(c => c.status === 'rented').length,
    maintenance: cars.filter(c => c.status === 'maintenance').length,
  }), [cars]);

  const shown = cars.filter(c => {
    if (filter !== 'all' && c.status !== filter) return false;
    if (q) { const s = q.trim().toLowerCase(); if (!(`${c.make} ${c.model}`.includes(s) || c.en.toLowerCase().includes(s) || c.plate.includes(s))) return false; }
    return true;
  });

  function cycleStatus(car) {
    const order = ['available', 'rented', 'maintenance'];
    const next = order[(order.indexOf(car.status) + 1) % 3];
    setCars(cs => cs.map(c => c.id === car.id ? { ...c, status: next } : c));
  }
  function del(car) { if (confirm(`حذف ${car.make} ${car.model}؟`)) setCars(cs => cs.filter(c => c.id !== car.id)); }

  const tabs = [
    { id: 'all', l: 'الكل' }, { id: 'available', l: 'متاحة' }, { id: 'rented', l: 'مؤجّرة' }, { id: 'maintenance', l: 'صيانة' },
  ];

  return (
    <div style={{ padding: 28 }}>
      {/* stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
        <StatCard icon="car" tint="#2457D6" label="إجمالي السيارات" value={counts.all} sub="في الأسطول" />
        <StatCard icon="check-circle" tint="#16A34A" label="متاحة الآن" value={counts.available} sub="جاهزة للتأجير" />
        <StatCard icon="key" tint="#7C3AED" label="مؤجّرة حاليًا" value={counts.rented} sub="قيد الاستخدام" />
        <StatCard icon="wrench" tint="#D97706" label="تحت الصيانة" value={counts.maintenance} sub="غير متاحة" />
      </div>

      {/* table card */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
        {/* toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '14px 18px', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', background: 'var(--bg)', borderRadius: 9, padding: 3, gap: 2 }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setFilter(t.id)} style={{
                display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 13px', borderRadius: 7, border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600,
                background: filter === t.id ? 'var(--surface)' : 'transparent', color: filter === t.id ? 'var(--text)' : 'var(--text-2)',
                boxShadow: filter === t.id ? 'var(--shadow-sm)' : 'none',
              }}>
                {t.l}<span style={{ fontSize: 11.5, color: filter === t.id ? 'var(--primary)' : 'var(--text-3)', fontWeight: 700 }}>{counts[t.id]}</span>
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ position: 'relative' }}>
              <Icon name="search" size={16} color="var(--text-3)" style={{ position: 'absolute', insetInlineStart: 11, top: '50%', transform: 'translateY(-50%)' }} />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="ابحث بالاسم أو رقم اللوحة" className="inp" style={{ ...inputStyle, width: 240, padding: '8px 12px', paddingInlineStart: 34, fontSize: 13 }} />
            </div>
            <Button icon="plus" onClick={openAdd}>أضف سيارة</Button>
          </div>
        </div>

        {/* table */}
        {shown.length ? (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--bg)' }}>
                {['السيارة', 'رقم اللوحة', 'الفئة', 'المواصفات', 'التسعير', 'الحالة', ''].map((h, i) => (
                  <th key={i} style={{ textAlign: 'start', padding: '11px 18px', fontSize: 12, fontWeight: 600, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map(car => (
                <tr key={car.id} className="row" style={{ borderTop: '1px solid var(--border)' }}>
                  <td style={{ padding: '12px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <CarThumb car={car} />
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{car.make} {car.model}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-3)' }}>{car.en} · {car.year}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px 18px', fontSize: 13.5, color: 'var(--text-2)', fontVariantNumeric: 'tabular-nums', letterSpacing: '0.02em' }}>{car.plate}</td>
                  <td style={{ padding: '12px 18px' }}>
                    <span style={{ fontSize: 12.5, color: 'var(--text-2)', background: 'var(--bg)', border: '1px solid var(--border)', padding: '4px 10px', borderRadius: 7, whiteSpace: 'nowrap' }}>{CATL[car.cat]}</span>
                  </td>
                  <td style={{ padding: '12px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 13, color: 'var(--text-2)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5 }}><Icon name="gear" size={14} color="var(--text-3)" />{car.gear === 'أوتوماتيك' ? 'أوتو' : 'يدوي'}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5 }}><Icon name={car.fuel === 'كهرباء' ? 'zap' : 'fuel'} size={14} color="var(--text-3)" />{car.fuel}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5 }}><Icon name="users" size={14} color="var(--text-3)" />{car.seats}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 18px', whiteSpace: 'nowrap' }}>
                    <PriceCell car={car} />
                  </td>
                  <td style={{ padding: '12px 18px' }}>
                    <button onClick={() => cycleStatus(car)} title="اضغط لتغيير الحالة" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}><StatusBadge status={car.status} /></button>
                  </td>
                  <td style={{ padding: '12px 18px', whiteSpace: 'nowrap' }}>
                    <div className="row-actions" style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                      <button onClick={() => openEdit(car)} className="ic-btn" title="تعديل"><Icon name="pencil" size={16} color="var(--text-2)" /></button>
                      <button onClick={() => del(car)} className="ic-btn" title="حذف"><Icon name="trash" size={16} color="var(--text-2)" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ padding: '64px 20px', textAlign: 'center' }}>
            <div style={{ width: 54, height: 54, borderRadius: 14, background: 'var(--bg)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}><Icon name="car" size={26} color="var(--text-3)" /></div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 5 }}>لا توجد سيارات مطابقة</div>
            <div style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 16 }}>جرّب تغيير الفلتر أو أضف سيارة جديدة</div>
            <Button icon="plus" onClick={openAdd}>أضف سيارة</Button>
          </div>
        )}
      </div>
      <div style={{ marginTop: 14, fontSize: 12.5, color: 'var(--text-3)', textAlign: 'center' }}>عرض {shown.length} من {cars.length} سيارة</div>
    </div>
  );
}

// ============================================================
// Add / Edit drawer
// ============================================================
function CarDrawer({ open, initial, onClose, onSave }) {
  const blank = { make: '', model: '', en: '', year: 2024, plate: '', cat: 'economy', gear: 'أوتوماتيك', fuel: 'بنزين', seats: 5, status: 'available', rates: BLANK_RATES(), deposit: '', mileage: { unlimited: false, dailyLimit: 300, extraKm: '' } };
  const [f, setF] = useState(blank);
  React.useEffect(() => { setF(initial ? { ...blank, ...initial } : blank); }, [initial, open]);
  if (!open) return null;
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  const setRates = (rates) => setF(p => ({ ...p, rates }));
  const setMile = (patch) => setF(p => ({ ...p, mileage: { ...p.mileage, ...patch } }));
  const valid = f.make.trim() && f.model.trim() && f.plate.trim() && rateUnits(f.rates).length > 0;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', justifyContent: 'flex-start' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(16,22,30,0.4)', backdropFilter: 'blur(1px)' }} />
      <div style={{ position: 'relative', width: 460, maxWidth: '92vw', height: '100%', background: 'var(--surface)', boxShadow: 'var(--shadow-lg)', display: 'flex', flexDirection: 'column', animation: 'slideIn .25s ease' }}>
        {/* header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px', borderBottom: '1px solid var(--border)' }}>
          <div>
            <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{initial ? 'تعديل السيارة' : 'إضافة سيارة'}</h2>
            <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 2 }}>{initial ? `${initial.make} ${initial.model}` : 'أدخل بيانات السيارة لإضافتها للأسطول'}</div>
          </div>
          <button onClick={onClose} className="ic-btn"><Icon name="x" size={19} color="var(--text-2)" /></button>
        </div>

        {/* body */}
        <div style={{ flex: 1, overflow: 'auto', padding: 22 }}>
          {/* photo */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>صور السيارة</div>
            <div style={{ border: '1.5px dashed var(--border-strong)', borderRadius: 12, padding: '24px', textAlign: 'center', background: 'var(--bg)', cursor: 'pointer' }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}><Icon name="image" size={20} color="var(--text-3)" /></div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>اسحب الصور هنا أو تصفّح</div>
              <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 3 }}>PNG أو JPG · حتى 5 صور</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Field label="الشركة المصنّعة" required><Input value={f.make} onChange={e => set('make', e.target.value)} placeholder="هيونداي" /></Field>
            <Field label="الطراز" required><Input value={f.model} onChange={e => set('model', e.target.value)} placeholder="أكسنت" /></Field>
            <Field label="الاسم بالإنجليزية" full><Input value={f.en} onChange={e => set('en', e.target.value)} placeholder="Hyundai Accent" dir="ltr" /></Field>
            <Field label="سنة الصنع"><Input type="number" value={f.year} onChange={e => set('year', e.target.value)} /></Field>
            <Field label="رقم اللوحة" required><Input value={f.plate} onChange={e => set('plate', e.target.value)} placeholder="42-31875" dir="ltr" /></Field>
            <Field label="الفئة"><Select value={f.cat} onChange={e => set('cat', e.target.value)} options={CAT} /></Field>
            <Field label="عدد المقاعد"><Input type="number" value={f.seats} onChange={e => set('seats', e.target.value)} /></Field>
            <Field label="ناقل الحركة"><Select value={f.gear} onChange={e => set('gear', e.target.value)} options={GEARS} /></Field>
            <Field label="نوع الوقود"><Select value={f.fuel} onChange={e => set('fuel', e.target.value)} options={FUELS} /></Field>
            <Field label="الحالة" full><Select value={f.status} onChange={e => set('status', e.target.value)} options={STATUS_OPTS} /></Field>
          </div>

          {/* pricing */}
          <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <Icon name="wallet" size={17} color="var(--primary)" />
              <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>التسعير</h3>
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--text-3)', margin: '0 0 14px' }}>فعّل وحدات التأجير التي تناسب هذه السيارة — النظام يحسب أرخص تركيبة تلقائيًا.</p>
            <RatesEditor value={f.rates} onChange={setRates} cur={CUR} />
          </div>

          {/* deposit + mileage */}
          <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Field label={`مبلغ التأمين (${CUR})`} hint="يُسترد عند التسليم">
              <Input type="number" value={f.deposit} onChange={e => set('deposit', e.target.value)} placeholder="50" />
            </Field>
            <Field label="حد المسافة">
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, height: 41 }}>
                <Toggle on={f.mileage.unlimited} onChange={v => setMile({ unlimited: v })} />
                <span style={{ fontSize: 13, color: 'var(--text-2)' }}>غير محدودة</span>
              </div>
            </Field>
            {!f.mileage.unlimited && <React.Fragment>
              <Field label="الحد اليومي (كم)"><Input type="number" value={f.mileage.dailyLimit} onChange={e => setMile({ dailyLimit: e.target.value })} placeholder="300" /></Field>
              <Field label={`رسوم الكيلومتر الزائد (${CUR})`}><Input type="number" step="0.01" value={f.mileage.extraKm} onChange={e => setMile({ extraKm: e.target.value })} placeholder="0.15" /></Field>
            </React.Fragment>}
          </div>

          {/* preview */}
          <div style={{ marginTop: 20, padding: 16, background: 'var(--primary-tint)', borderRadius: 12, border: '1px solid #D5E1FB' }}>
            <PricePreview rates={f.rates} cur={CUR} />
          </div>
        </div>

        {/* footer */}
        <div style={{ display: 'flex', gap: 10, padding: '16px 22px', borderTop: '1px solid var(--border)', background: 'var(--surface)' }}>
          <Button variant="secondary" onClick={onClose} style={{ flex: 1 }}>إلغاء</Button>
          <Button disabled={!valid} onClick={() => onSave({ ...f, year: +f.year, seats: +f.seats, deposit: +f.deposit || 0, mileage: { unlimited: f.mileage.unlimited, dailyLimit: +f.mileage.dailyLimit || 0, extraKm: +f.mileage.extraKm || 0 }, price: (f.rates.day.enabled && +f.rates.day.price) || (lowestRate(f.rates) || {}).price || 0 })} style={{ flex: 2 }} icon={initial ? 'check' : 'plus'}>
            {initial ? 'حفظ التعديلات' : 'إضافة السيارة'}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Placeholder (other nav)
// ============================================================
function Soon({ icon, title }) {
  return (
    <div style={{ padding: 28 }}>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '72px 20px', textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--primary-tint)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}><Icon name={icon} size={26} color="var(--primary)" /></div>
        <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>{title}</div>
        <div style={{ fontSize: 13.5, color: 'var(--text-3)', maxWidth: 360, margin: '0 auto' }}>نبنيها في الخطوة القادمة. بدأنا بإدارة السيارات — قُل لي ماذا نبني بعدها.</div>
      </div>
    </div>
  );
}

// ============================================================
// App
// ============================================================
const PAGE_META = {
  dashboard: { t: 'لوحة التحكم', s: 'نظرة عامة على معرضك', icon: 'dashboard' },
  cars: { t: 'السيارات', s: 'أضف وأدِر أسطول سياراتك', icon: 'car' },
  requests: { t: 'الطلبات', s: 'طلبات التأجير الواردة', icon: 'inbox' },
  calendar: { t: 'التقويم', s: 'مواعيد الاستلام والتسليم', icon: 'calendar' },
  page: { t: 'صفحتي العامة', s: 'الصفحة التي يراها العملاء', icon: 'file' },
  reviews: { t: 'التقييمات', s: 'آراء العملاء', icon: 'star' },
  settings: { t: 'الإعدادات', s: 'إعدادات الحساب والمعرض', icon: 'settings' },
};

function App() {
  const [page, setPage] = useState('dashboard');
  const [cars, setCars] = useState(SEED);
  const [drawer, setDrawer] = useState({ open: false, car: null });

  const openAdd = () => setDrawer({ open: true, car: null });
  const openEdit = (car) => setDrawer({ open: true, car });
  const save = (data) => {
    if (drawer.car) setCars(cs => cs.map(c => c.id === drawer.car.id ? { ...c, ...data } : c));
    else setCars(cs => [{ ...data, id: Date.now() }, ...cs]);
    setDrawer({ open: false, car: null });
  };

  const meta = PAGE_META[page];
  return (
    <div style={{ display: 'flex', flexDirection: 'row-reverse', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar page={page} setPage={setPage} />
      <main style={{ flex: 1, minWidth: 0 }}>
        <Topbar title={meta.t} sub={meta.s} />
        {page === 'dashboard'
          ? <DashboardPage setPage={setPage} />
          : page === 'cars'
          ? <FleetPage cars={cars} setCars={setCars} openAdd={openAdd} openEdit={openEdit} />
          : page === 'requests'
          ? <RequestsPage />
          : page === 'calendar'
          ? <CalendarPage />
          : page === 'page'
          ? <PublicPagePage />
          : page === 'reviews'
          ? <ReviewsPage />
          : page === 'settings'
          ? <SettingsPage />
          : <Soon icon={meta.icon} title={meta.t} />}
      </main>
      <CarDrawer open={drawer.open} initial={drawer.car} onClose={() => setDrawer({ open: false, car: null })} onSave={save} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
