/* ============================================================
   مشوار · لوحة المعرض — التقويم (جدول الإشغال)
   صفّ لكل سيارة · أعمدة أيام · أشرطة حجوزات ملوّنة بالحالة
   يمنع الحجز المزدوج بصريًا · مواعيد الاستلام والتسليم
   ============================================================ */

const CAL_DAY = 86400000;
const CAL_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const CAL_WD = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const CAL_WDS = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];

const CAL_ST = {
  upcoming: { ar: 'قادم',   c: 'var(--primary)', bg: 'var(--primary-tint)', bar: '#2457D6', barBg: '#E2EAFB', barBd: '#C9D8F7' },
  active:   { ar: 'نشط',    c: 'var(--green)',   bg: 'var(--green-tint)',   bar: '#15803D', barBg: '#DCF0E2', barBd: '#BFE6CC' },
  late:     { ar: 'متأخر',  c: 'var(--red)',     bg: 'var(--red-tint)',     bar: '#DC2626', barBg: '#FAE0E0', barBd: '#F3C7C7' },
  done:     { ar: 'مُكتمل', c: 'var(--text-2)',  bg: 'var(--bg)',           bar: '#9098A6', barBg: '#EEF0F3', barBd: '#E2E5EA' },
  maint:    { ar: 'صيانة',  c: 'var(--amber)',   bg: 'var(--amber-tint)',   bar: '#D97706', barBg: '#F7E8CF', barBd: '#EFD9B0' },
};

// ---------- أسطول مبسّط ----------
const CAL_CARS = [
  { id: 1, make: 'هيونداي', model: 'أكسنت',  plate: '42-31875', cat: 'economy', seats: 5 },
  { id: 8, make: 'تسلا',    model: 'موديل 3', plate: '90-31200', cat: 'ev',      seats: 5 },
  { id: 4, make: 'كيا',     model: 'سبورتاج', plate: '47-22087', cat: 'suv',     seats: 5 },
  { id: 3, make: 'تويوتا',  model: 'كورولا',  plate: '51-44012', cat: 'family',  seats: 5 },
  { id: 2, make: 'كيا',     model: 'بيكانتو', plate: '35-11920', cat: 'economy', seats: 4 },
  { id: 5, make: 'هيونداي', model: 'توسان',  plate: '22-90561', cat: 'suv',     seats: 5 },
  { id: 7, make: 'هيونداي', model: 'ستاريا', plate: '38-50122', cat: 'van',     seats: 8 },
  { id: 6, make: 'مرسيدس',  model: 'E200',    plate: '11-77340', cat: 'luxury',  seats: 5 },
];

function calSeed() {
  const D = (y, m, d) => new Date(y, m - 1, d);
  return [
    { id: 'B-1180', car: 1, name: 'رامي درويش', phone: '077 902 1145', start: D(2026, 6, 5), end: D(2026, 6, 9), status: 'active', pickT: '9:00 ص', retT: '9:00 ص', receive: 'branch' },
    { id: 'B-1183', car: 1, name: 'سلمى حدّاد', phone: '079 884 2210', start: D(2026, 6, 12), end: D(2026, 6, 14), status: 'upcoming', pickT: '10:00 ص', retT: '10:00 ص', receive: 'branch' },
    { id: 'B-1182', car: 8, name: 'أحمد الزعبي', phone: '077 612 9043', start: D(2026, 6, 7), end: D(2026, 6, 9), status: 'active', pickT: '10:00 ص', retT: '10:00 ص', receive: 'delivery' },
    { id: 'B-1170', car: 4, name: 'خالد العمري', phone: '078 330 5567', start: D(2026, 6, 3), end: D(2026, 6, 10), status: 'active', pickT: '8:00 ص', retT: '8:00 ص', receive: 'delivery' },
    { id: 'B-1181', car: 3, name: 'نور القاسم', phone: '079 145 8890', start: D(2026, 6, 10), end: D(2026, 6, 15), status: 'upcoming', pickT: '11:00 ص', retT: '11:00 ص', receive: 'branch' },
    { id: 'B-1176', car: 2, name: 'ليث ناصر', phone: '079 220 7781', start: D(2026, 6, 3), end: D(2026, 6, 6), status: 'late', pickT: '9:00 ص', retT: '6:00 م', receive: 'branch' },
    { id: 'B-1165', car: 5, name: 'هبة الشمري', phone: '078 410 3322', start: D(2026, 6, 4), end: D(2026, 6, 6), status: 'done', pickT: '9:00 ص', retT: '9:00 ص', receive: 'branch' },
    { id: 'B-1184', car: 5, name: 'وسيم خوري', phone: '077 651 9098', start: D(2026, 6, 11), end: D(2026, 6, 13), status: 'upcoming', pickT: '12:00 م', retT: '12:00 م', receive: 'branch' },
    { id: 'B-1178', car: 7, name: 'عُمر دعيبس', phone: '079 770 1240', start: D(2026, 6, 9), end: D(2026, 6, 12), status: 'upcoming', pickT: '9:00 ص', retT: '9:00 ص', receive: 'delivery' },
    { id: 'M-006', car: 6, name: 'صيانة دورية', start: D(2026, 6, 7), end: D(2026, 6, 13), status: 'maint', maint: true },
  ];
}

const CAL_TODAY = new Date(2026, 5, 7); // 7 يونيو 2026

function calDayOff(date, base) { return Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()) - base) / CAL_DAY); }
function calFmt(d) { return `${CAL_WD[d.getDay()]} ${d.getDate()} ${CAL_MONTHS[d.getMonth()]}`; }
function calNights(b) { return Math.max(1, Math.round((new Date(b.end.getFullYear(), b.end.getMonth(), b.end.getDate()) - new Date(b.start.getFullYear(), b.start.getMonth(), b.start.getDate())) / CAL_DAY)); }

// ---------- شريط حجز ----------
function BookingBar({ b, base, days, dayPct, onClick }) {
  const s = CAL_ST[b.status];
  let off = calDayOff(b.start, base);
  let endOff = calDayOff(b.end, base);
  const clipStart = Math.max(0, off);
  const clipEnd = Math.min(days, endOff);
  if (clipEnd <= 0 || clipStart >= days) return null;
  const span = clipEnd - clipStart;
  const truncS = off < 0, truncE = endOff > days;
  return (
    <button onClick={onClick} title={`${b.name} · ${b.id}`} style={{
      position: 'absolute', top: 7, height: 38, insetInlineStart: `calc(${clipStart * dayPct}% + 4px)`, width: `calc(${span * dayPct}% - 8px)`,
      background: b.maint ? 'repeating-linear-gradient(135deg,#F7E8CF,#F7E8CF 7px,#FCEFD6 7px,#FCEFD6 14px)' : s.barBg,
      border: '1px solid ' + s.barBd, borderInlineStart: '3px solid ' + s.bar,
      borderStartStartRadius: truncS ? 0 : 8, borderEndStartRadius: truncS ? 0 : 8, borderStartEndRadius: truncE ? 0 : 8, borderEndEndRadius: truncE ? 0 : 8,
      cursor: 'pointer', padding: '0 9px', display: 'flex', alignItems: 'center', gap: 6, overflow: 'hidden', fontFamily: 'inherit', textAlign: 'start',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 99, background: s.bar, flexShrink: 0 }} />
      <span style={{ fontSize: 12.5, fontWeight: 600, color: s.bar, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.name}</span>
    </button>
  );
}

// ---------- تفاصيل الحجز ----------
function CalDrawer({ b, car, onClose, onStatus }) {
  if (!b) return null;
  const s = CAL_ST[b.status];
  const nights = calNights(b);
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', justifyContent: 'flex-start' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(16,22,30,0.4)', backdropFilter: 'blur(1px)' }} />
      <div style={{ position: 'relative', width: 420, maxWidth: '92vw', height: '100%', background: 'var(--surface)', boxShadow: 'var(--shadow-lg)', display: 'flex', flexDirection: 'column', animation: 'panelIn .26s cubic-bezier(0.2,0.8,0.2,1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px', borderBottom: '1px solid var(--border)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{b.maint ? 'فترة صيانة' : `حجز ${b.id}`}</h2>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600, color: s.c, background: s.bg }}>
                <span style={{ width: 5, height: 5, borderRadius: 99, background: s.bar }} />{s.ar}
              </span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 3 }}>{car.make} {car.model} · <span dir="ltr" style={{ fontVariantNumeric: 'tabular-nums' }}>{car.plate}</span></div>
          </div>
          <button onClick={onClose} className="ic-btn"><Icon name="x" size={19} color="var(--text-2)" /></button>
        </div>

        <div style={{ flex: 1, overflow: 'auto', padding: 22 }}>
          {!b.maint && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: avTint(b.name) + '18', color: avTint(b.name), display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 18 }}>{b.name.trim()[0]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{b.name}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 1 }} dir="ltr">{b.phone}</div>
              </div>
              <Button variant="secondary" size="sm" icon="phone">اتصال</Button>
            </div>
          )}

          {/* timeline استلام/تسليم */}
          <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 12, padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 4 }}>الاستلام</div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{calFmt(b.start)}</div>
                {b.pickT && <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 2 }}>{b.pickT}</div>}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 12px' }}>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--primary)', background: 'var(--primary-tint)', borderRadius: 999, padding: '2px 9px' }}>{b.maint ? `${nights} يوم` : (nights === 1 ? 'يوم' : nights === 2 ? 'يومان' : `${nights} أيام`)}</span>
                <Icon name="arrow-left" size={16} color="var(--text-3)" style={{ marginTop: 6 }} />
              </div>
              <div style={{ flex: 1, textAlign: 'end' }}>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 4 }}>التسليم</div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{calFmt(b.end)}</div>
                {b.retT && <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 2 }}>{b.retT}</div>}
              </div>
            </div>
          </div>

          {b.status === 'late' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 14, padding: '11px 14px', borderRadius: 10, background: 'var(--red-tint)', border: '1px solid var(--red-border)' }}>
              <Icon name="alert-triangle" size={17} color="var(--red)" />
              <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--red)' }}>تجاوز موعد التسليم — يُفضّل التواصل مع الزبون.</span>
            </div>
          )}

          {!b.maint && (
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 11 }}>
              <InfoRow icon={b.receive === 'delivery' ? 'navigation' : 'map-pin'} label={b.receive === 'delivery' ? 'طريقة الاستلام' : 'مكان الاستلام'}>{b.receive === 'delivery' ? 'توصيل إلى موقع الزبون' : 'فرع عمّان الرئيسي'}</InfoRow>
            </div>
          )}
        </div>

        {/* actions حسب الحالة */}
        {!b.maint && b.status !== 'done' && (
          <div style={{ display: 'flex', gap: 10, padding: '16px 22px', borderTop: '1px solid var(--border)' }}>
            {b.status === 'upcoming' ? (
              <React.Fragment>
                <Button variant="secondary" onClick={onClose} style={{ flex: 1 }}>إغلاق</Button>
                <Button icon="check" onClick={() => onStatus(b, 'active')} style={{ flex: 2 }}>تأكيد تسليم السيارة</Button>
              </React.Fragment>
            ) : (
              <React.Fragment>
                <Button variant="secondary" onClick={onClose} style={{ flex: 1 }}>إغلاق</Button>
                <Button icon="corner-down" onClick={() => onStatus(b, 'done')} style={{ flex: 2 }}>تسجيل استرجاع السيارة</Button>
              </React.Fragment>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// الصفحة
// ============================================================
function CalendarPage() {
  const DAYS = 14;
  const [anchor, setAnchor] = React.useState(() => { const d = new Date(2026, 5, 4); return d; });
  const [bookings, setBookings] = React.useState(calSeed);
  const [sel, setSel] = React.useState(null);
  const [toast, setToast] = React.useState(null);

  const base = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate());
  const days = Array.from({ length: DAYS }, (_, i) => new Date(base.getTime() + i * CAL_DAY));
  const dayPct = 100 / DAYS;
  const todayOff = calDayOff(CAL_TODAY, base);

  const stats = React.useMemo(() => {
    const out = bookings.filter(b => !b.maint && (b.status === 'active' || b.status === 'late') && calDayOff(b.start, base) <= todayOff && calDayOff(b.end, base) > todayOff);
    const late = bookings.filter(b => b.status === 'late').length;
    const upcoming = bookings.filter(b => b.status === 'upcoming').length;
    const occ = Math.round((out.length / CAL_CARS.length) * 100);
    return { out: out.length, late, upcoming, occ };
  }, [bookings, base, todayOff]);

  function flash(msg, icon, tint) { setToast({ msg, icon, tint }); setTimeout(() => setToast(null), 2600); }
  function changeStatus(b, next) {
    setBookings(bs => bs.map(x => x.id === b.id ? { ...x, status: next } : x));
    setSel(s => s && s.id === b.id ? { ...s, status: next } : s);
    flash(next === 'active' ? `تم تسليم السيارة إلى ${b.name} — الحجز الآن نشط` : `تم استرجاع السيارة من ${b.name} — اكتمل الحجز`, next === 'active' ? 'check-circle' : 'corner-down', '#4ADE80');
  }
  function shift(dir) { setAnchor(a => new Date(a.getTime() + dir * 7 * CAL_DAY)); }
  function goToday() { setAnchor(new Date(2026, 5, 4)); }

  const carOf = id => CAL_CARS.find(c => c.id === id);
  const rangeLabel = `${base.getDate()} ${CAL_MONTHS[base.getMonth()]} — ${days[DAYS - 1].getDate()} ${CAL_MONTHS[days[DAYS - 1].getMonth()]}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 64px)' }}>
      {/* stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, padding: '22px 28px 8px' }}>
        <StatCard icon="key" tint="#2457D6" label="مؤجّرة الآن" value={stats.out} sub={`من ${CAL_CARS.length} سيارات`} />
        <StatCard icon="trending-up" tint="#16A34A" label="نسبة الإشغال اليوم" value={stats.occ + '%'} sub="من الأسطول" />
        <StatCard icon="alert-triangle" tint="#DC2626" label="تسليمات متأخرة" value={stats.late} sub="تحتاج متابعة" />
        <StatCard icon="calendar" tint="#7C3AED" label="حجوزات قادمة" value={stats.upcoming} sub="بانتظار الاستلام" />
      </div>

      {/* timeline card */}
      <div style={{ flex: 1, minHeight: 0, margin: '12px 28px 24px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '13px 18px', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', gap: 4 }}>
              <button onClick={() => shift(-1)} className="ic-btn"><Icon name="chevron-right" size={17} color="var(--text-2)" /></button>
              <button onClick={() => shift(1)} className="ic-btn"><Icon name="chevron-left" size={17} color="var(--text-2)" /></button>
            </div>
            <Button variant="secondary" size="sm" onClick={goToday}>اليوم</Button>
            <span style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text)' }}>{rangeLabel}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            {['active', 'upcoming', 'late', 'done', 'maint'].map(k => (
              <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-2)' }}>
                <span style={{ width: 11, height: 11, borderRadius: 3, background: CAL_ST[k].barBg, border: '1px solid ' + CAL_ST[k].barBd, borderInlineStart: '3px solid ' + CAL_ST[k].bar }} />{CAL_ST[k].ar}
              </span>
            ))}
          </div>
        </div>

        {/* grid */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          {/* day header */}
          <div style={{ display: 'flex', position: 'sticky', top: 0, zIndex: 5, background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: 196, flexShrink: 0, padding: '10px 16px', fontSize: 12, fontWeight: 600, color: 'var(--text-3)', borderInlineEnd: '1px solid var(--border)', display: 'flex', alignItems: 'center' }}>السيارة</div>
            <div style={{ flex: 1, display: 'flex' }}>
              {days.map((d, i) => {
                const wknd = d.getDay() === 5 || d.getDay() === 6;
                const today = i === todayOff;
                return (
                  <div key={i} style={{ flex: 1, padding: '7px 2px', textAlign: 'center', borderInlineStart: i ? '1px solid var(--border)' : 'none', background: today ? 'var(--primary-tint)' : wknd ? '#FAFAFB' : 'transparent' }}>
                    <div style={{ fontSize: 10.5, color: today ? 'var(--primary)' : 'var(--text-3)', fontWeight: today ? 700 : 500 }}>{CAL_WDS[d.getDay()]}</div>
                    <div style={{ fontSize: 14, fontWeight: today ? 800 : 600, color: today ? 'var(--primary)' : 'var(--text)', marginTop: 1, fontVariantNumeric: 'tabular-nums' }}>{d.getDate()}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* car rows */}
          {CAL_CARS.map(car => {
            const carBookings = bookings.filter(b => b.car === car.id);
            return (
              <div key={car.id} style={{ display: 'flex', borderBottom: '1px solid var(--border)', minHeight: 52 }}>
                <div style={{ width: 196, flexShrink: 0, padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 10, borderInlineEnd: '1px solid var(--border)' }}>
                  <CarThumb car={car} size={34} radius={8} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{car.make} {car.model}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-3)', fontVariantNumeric: 'tabular-nums' }} dir="ltr">{car.plate}</div>
                  </div>
                </div>
                <div style={{ flex: 1, position: 'relative' }}>
                  {/* bg columns */}
                  <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
                    {days.map((d, i) => {
                      const wknd = d.getDay() === 5 || d.getDay() === 6;
                      const today = i === todayOff;
                      return <div key={i} style={{ flex: 1, borderInlineStart: i ? '1px solid var(--border)' : 'none', background: today ? 'rgba(36,87,214,0.05)' : wknd ? '#FAFAFB' : 'transparent' }} />;
                    })}
                  </div>
                  {/* bars */}
                  {carBookings.map(b => <BookingBar key={b.id} b={b} base={base} days={DAYS} dayPct={dayPct} onClick={() => setSel(b)} />)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <CalDrawer b={sel} car={sel ? carOf(sel.car) : null} onClose={() => setSel(null)} onStatus={changeStatus} />
      <Toast toast={toast} />
    </div>
  );
}

Object.assign(window, { CalendarPage });
