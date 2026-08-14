/* ============================================================
   مشوار · لوحة المعرض — الطلبات (Requests)
   الحلقة التي تربط التطبيقين:
   طلب الزبون يصل → النظام يحسب السعر → المعرض يقبل/يرفض → يتحوّل لحجز
   ============================================================ */

const RQ_CUR = 'د.أ';

// ---------- add-ons المتاحة ----------
const RQ_EXTRAS = {
  driver:     { ar: 'سائق خاص',        icon: 'user',       price: 25, per: 'day' },
  childseat:  { ar: 'كرسي أطفال',      icon: 'baby',       price: 3,  per: 'day' },
  gps:        { ar: 'جهاز ملاحة GPS',  icon: 'navigation', price: 2,  per: 'day' },
  wifi:       { ar: 'راوتر إنترنت',    icon: 'wifi',       price: 4,  per: 'day' },
  extradriver:{ ar: 'سائق إضافي',      icon: 'users',      price: 10, per: 'trip' },
};

// ---------- حالات الطلب ----------
const RQ_STATUS = {
  pending:  { ar: 'بانتظار ردّك', c: 'var(--amber)',  bg: 'var(--amber-tint)',  dot: '#D97706' },
  accepted: { ar: 'مقبول',        c: 'var(--green)',  bg: 'var(--green-tint)',  dot: '#16A34A' },
  rejected: { ar: 'مرفوض',        c: 'var(--text-2)', bg: 'var(--bg)',          dot: '#9098A6' },
};

const AV_TINTS = ['#2457D6', '#7C3AED', '#0E9F9F', '#15803D', '#D97706', '#DB2777'];

// ---------- بيانات أوّلية: طلبات واردة ----------
function seedRequests() {
  return [
    {
      id: 'R-2041', no: '#2041', cust: { name: 'سلمى حدّاد', phone: '079 884 2210', city: 'عمّان', rating: 4.9, trips: 6, verified: true, since: '2024' },
      car: { make: 'هيونداي', model: 'أكسنت', en: 'Hyundai Accent', year: 2023, plate: '42-31875', cat: 'اقتصادية', gear: 'أوتو', fuel: 'بنزين', seats: 5, status: 'available',
        rates: mkRates({ hour: 4, packages: [{ hours: 4, price: 12 }, { hours: 8, price: 18 }, { hours: 12, price: 22 }], day: 22, week: 130, month: 480 }), deposit: 50 },
      hours: 8, pickup: 'الجمعة 13 يونيو · 9:00 ص', ret: 'الجمعة 13 يونيو · 5:00 م',
      receive: 'branch', address: '', extras: [], pay: 'card', status: 'pending', when: 'قبل 12 دقيقة', fresh: true,
      note: 'بحتاجها لرحلة عمل داخل عمّان، أرجّعها نفس اليوم.',
    },
    {
      id: 'R-2040', no: '#2040', cust: { name: 'أحمد الزعبي', phone: '077 612 9043', city: 'عمّان', rating: 4.7, trips: 12, verified: true, since: '2023' },
      car: { make: 'تسلا', model: 'موديل 3', en: 'Tesla Model 3', year: 2024, plate: '90-31200', cat: 'كهربائية', gear: 'أوتو', fuel: 'كهرباء', seats: 5, status: 'available',
        rates: mkRates({ hour: 8, packages: [{ hours: 4, price: 30 }, { hours: 8, price: 55 }], day: 110, week: 660, month: 2400 }), deposit: 300 },
      hours: 72, pickup: 'السبت 14 يونيو · 10:00 ص', ret: 'الثلاثاء 17 يونيو · 10:00 ص',
      receive: 'delivery', address: 'مطار الملكة علياء · صالة القدوم', extras: ['gps'], pay: 'card', status: 'pending', when: 'قبل 40 دقيقة', fresh: true,
      note: '',
    },
    {
      id: 'R-2039', no: '#2039', cust: { name: 'خالد العمري', phone: '078 330 5567', city: 'الزرقاء', rating: 4.5, trips: 3, verified: false, since: '2025' },
      car: { make: 'كيا', model: 'سبورتاج', en: 'Kia Sportage', year: 2023, plate: '47-22087', cat: 'دفع رباعي', gear: 'أوتو', fuel: 'بنزين', seats: 5, status: 'rented',
        rates: mkRates({ day: 45, week: 270, month: 980 }), deposit: 150 },
      hours: 168, pickup: 'الأحد 15 يونيو · 8:00 ص', ret: 'الأحد 22 يونيو · 8:00 ص',
      receive: 'delivery', address: 'الزرقاء · شارع 36', extras: ['childseat'], pay: 'cash', status: 'pending', when: 'قبل ساعتين', fresh: false,
      note: 'رحلة عائلية للعقبة، نهتم تكون السيارة نظيفة.',
    },
    {
      id: 'R-2038', no: '#2038', cust: { name: 'نور القاسم', phone: '079 145 8890', city: 'إربد', rating: 4.8, trips: 9, verified: true, since: '2024' },
      car: { make: 'تويوتا', model: 'كورولا', en: 'Toyota Corolla', year: 2024, plate: '51-44012', cat: 'عائلية', gear: 'أوتو', fuel: 'هايبرد', seats: 5, status: 'available',
        rates: mkRates({ day: 30, week: 180, month: 650 }), deposit: 75 },
      hours: 120, pickup: 'الإثنين 16 يونيو · 11:00 ص', ret: 'السبت 21 يونيو · 11:00 ص',
      receive: 'branch', address: '', extras: ['childseat', 'gps'], pay: 'card', status: 'pending', when: 'قبل 3 ساعات', fresh: false,
      note: '',
    },
    {
      id: 'R-2035', no: '#2035', cust: { name: 'رامي درويش', phone: '077 902 1145', city: 'عمّان', rating: 4.9, trips: 21, verified: true, since: '2022' },
      car: { make: 'هيونداي', model: 'توسان', en: 'Hyundai Tucson', year: 2024, plate: '22-90561', cat: 'دفع رباعي', gear: 'أوتو', fuel: 'بنزين', seats: 5, status: 'available',
        rates: mkRates({ day: 48, week: 290, month: 1050 }), deposit: 150 },
      hours: 96, pickup: 'الخميس 12 يونيو · 9:00 ص', ret: 'الإثنين 16 يونيو · 9:00 ص',
      receive: 'branch', address: '', extras: [], pay: 'card', status: 'accepted', when: 'أمس', fresh: false,
      note: '', booking: 'B-1183',
    },
    {
      id: 'R-2031', no: '#2031', cust: { name: 'يوسف منصور', phone: '078 551 7720', city: 'عمّان', rating: 4.2, trips: 1, verified: false, since: '2025' },
      car: { make: 'مرسيدس', model: 'E200', en: 'Mercedes E200', year: 2023, plate: '11-77340', cat: 'فاخرة', gear: 'أوتو', fuel: 'بنزين', seats: 5, status: 'maintenance',
        rates: mkRates({ day: 95, week: 580, month: 2100 }), deposit: 300 },
      hours: 48, pickup: 'الأربعاء 11 يونيو · 12:00 م', ret: 'الجمعة 13 يونيو · 12:00 م',
      receive: 'delivery', address: 'عبدون · عمّان', extras: [], pay: 'cash', status: 'rejected', when: 'قبل يومين', fresh: false,
      reason: 'السيارة تحت الصيانة في هذه الفترة', note: '',
    },
  ];
}

// ---------- مساعدات ----------
function rqDays(h) { return Math.max(1, Math.ceil(h / 24)); }
function arDays(d) { return d === 1 ? 'يوم واحد' : d === 2 ? 'يومان' : d <= 10 ? `${d} أيام` : `${d} يومًا`; }
function arHours(h) { return h === 1 ? 'ساعة' : h === 2 ? 'ساعتان' : h <= 10 ? `${h} ساعات` : `${h} ساعة`; }
function rqDur(h) {
  if (h < 24) return arHours(h);
  if (h % 24 === 0) return arDays(h / 24);
  return `${arDays(Math.floor(h / 24))} و${arHours(h % 24)}`;
}
function avTint(name) { let s = 0; for (const ch of name) s += ch.charCodeAt(0); return AV_TINTS[s % AV_TINTS.length]; }

// النظام يحسب السعر تلقائيًا
function rqPrice(req) {
  const rental = computePrice(req.car.rates, req.hours) || { total: 0, breakdown: [] };
  const days = rqDays(req.hours);
  const extras = req.extras.map(id => {
    const e = RQ_EXTRAS[id]; const amount = e.per === 'day' ? e.price * days : e.price;
    return { ...e, id, amount };
  });
  const extrasTotal = extras.reduce((s, e) => s + e.amount, 0);
  const subtotal = rental.total + extrasTotal;
  const serviceFee = Math.round(subtotal * 0.06);
  const total = subtotal + serviceFee;
  const deposit = Math.round(total * 0.15);
  return { rental, days, extras, extrasTotal, subtotal, serviceFee, total, deposit, hold: req.car.deposit, rest: total - deposit };
}

// ---------- نجوم التقييم ----------
function Stars({ value, size = 13 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      <Icon name="star" size={size} color="#F59E0B" />
      <span style={{ fontSize: size, fontWeight: 600, color: 'var(--text)' }}>{value.toFixed(1)}</span>
    </span>
  );
}

// ---------- Avatar ----------
function Avatar({ name, size = 40, font = 16 }) {
  const tint = avTint(name);
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.28, flexShrink: 0, background: tint + '18', color: tint, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: font }}>
      {name.trim()[0]}
    </div>
  );
}

// ---------- بطاقة طلب في القائمة ----------
function ReqListItem({ req, active, onClick }) {
  const p = rqPrice(req);
  const st = RQ_STATUS[req.status];
  return (
    <button onClick={onClick} style={{
      width: '100%', textAlign: 'start', display: 'flex', flexDirection: 'column', gap: 9, padding: '13px 15px', cursor: 'pointer',
      border: 'none', borderInlineStart: '3px solid ' + (active ? 'var(--primary)' : 'transparent'),
      background: active ? 'var(--primary-tint)' : 'transparent', fontFamily: 'inherit', position: 'relative', transition: 'background .12s ease',
    }} onMouseEnter={e => { if (!active) e.currentTarget.style.background = '#FAFBFC'; }} onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%' }}>
        <Avatar name={req.cust.name} size={38} font={15} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{req.cust.name}</span>
            {req.cust.verified && <Icon name="badge-check" size={14} color="var(--primary)" />}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 1 }}>{req.car.make} {req.car.model} · {rqDur(req.hours)}</div>
        </div>
        {req.fresh && req.status === 'pending'
          ? <span style={{ width: 8, height: 8, borderRadius: 99, background: 'var(--primary)', flexShrink: 0 }} />
          : <span style={{ fontSize: 11, color: 'var(--text-3)', whiteSpace: 'nowrap' }}>{req.when}</span>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 9px', borderRadius: 999, fontSize: 11.5, fontWeight: 600, color: st.c, background: st.bg }}>
          <span style={{ width: 5, height: 5, borderRadius: 99, background: st.dot }} />{st.ar}
        </span>
        <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text)' }}>{p.total} <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-3)' }}>{RQ_CUR}</span></span>
      </div>
    </button>
  );
}

// ---------- صفّ معلومة ----------
function InfoRow({ icon, label, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 11 }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon name={icon} size={16} color="var(--text-2)" />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>{children}</div>
      </div>
    </div>
  );
}

// ---------- عنوان قسم ----------
function RqSection({ icon, title, extra, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name={icon} size={16} color="var(--text-2)" />
          <h3 style={{ fontSize: 13.5, fontWeight: 700, margin: 0, color: 'var(--text)' }}>{title}</h3>
        </div>
        {extra}
      </div>
      {children}
    </div>
  );
}

// ---------- صورة وثيقة ----------
function DocThumb({ icon, label }) {
  return (
    <div style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden', background: 'var(--surface)' }}>
      <div style={{ height: 64, background: 'linear-gradient(135deg,#EEF1F6,#E2E7EF)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <Icon name={icon} size={24} color="#A9B2C2" />
        <span style={{ position: 'absolute', top: 7, insetInlineEnd: 7, display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10, fontWeight: 600, color: 'var(--green)', background: '#fff', borderRadius: 999, padding: '2px 7px', boxShadow: 'var(--shadow-sm)' }}>
          <Icon name="check" size={10} color="var(--green)" />موثّقة
        </span>
      </div>
      <div style={{ padding: '7px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-2)' }}>{label}</span>
        <span style={{ fontSize: 11.5, color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}>عرض</span>
      </div>
    </div>
  );
}

// ---------- صفّ سعر ----------
function PriceLine({ label, sub, value, strong, accent }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 0' }}>
      <div style={{ minWidth: 0 }}>
        <span style={{ fontSize: strong ? 14.5 : 13, fontWeight: strong ? 700 : 500, color: strong ? 'var(--text)' : 'var(--text-2)' }}>{label}</span>
        {sub && <span style={{ display: 'block', fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{sub}</span>}
      </div>
      <span style={{ fontSize: strong ? 16 : 13.5, fontWeight: strong ? 700 : 600, color: accent || (strong ? 'var(--text)' : 'var(--text)'), whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
        {value} <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-3)' }}>{RQ_CUR}</span>
      </span>
    </div>
  );
}

// ============================================================
// لوحة التفاصيل
// ============================================================
function ReqDetail({ req, onAccept, onReject }) {
  const [rejecting, setRejecting] = React.useState(false);
  const [reason, setReason] = React.useState('السيارة غير متاحة في هذه الفترة');
  React.useEffect(() => { setRejecting(false); }, [req && req.id]);

  if (!req) return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-3)', gap: 12 }}>
      <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="inbox" size={26} color="var(--text-3)" /></div>
      <div style={{ fontSize: 14 }}>اختر طلبًا لعرض تفاصيله</div>
    </div>
  );

  const p = rqPrice(req);
  const st = RQ_STATUS[req.status];
  const conflict = req.status === 'pending' && (req.car.status === 'rented' || req.car.status === 'maintenance');
  const conflictMsg = req.car.status === 'maintenance' ? 'هذه السيارة حالتها «تحت الصيانة» حاليًا.' : 'هذه السيارة مؤجّرة حاليًا — تأكّد من تفريغها قبل القبول.';
  const recv = req.receive === 'delivery';

  return (
    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* header */}
      <div style={{ flexShrink: 0, background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '18px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
          <Avatar name={req.cust.name} size={46} font={18} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>{req.cust.name}</h2>
              {req.cust.verified && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11.5, fontWeight: 600, color: 'var(--primary)', background: 'var(--primary-tint)', borderRadius: 999, padding: '2px 8px' }}><Icon name="badge-check" size={13} />موثّق</span>}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>طلب {req.no} · {req.when}</div>
          </div>
        </div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 13px', borderRadius: 999, fontSize: 13, fontWeight: 600, color: st.c, background: st.bg }}>
          <span style={{ width: 6, height: 6, borderRadius: 99, background: st.dot }} />{st.ar}
        </span>
      </div>

      {/* scroll body */}
      <div style={{ flex: 1, overflow: 'auto', padding: '22px 26px' }}>

        {/* converted-to-booking banner */}
        {req.status === 'accepted' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--green-tint)', border: '1px solid #BFE6CC', borderRadius: 12, padding: '13px 16px', marginBottom: 20 }}>
            <Icon name="corner-down" size={20} color="var(--green)" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--green)' }}>تم تحويل الطلب إلى حجز مؤكّد</div>
              <div style={{ fontSize: 12, color: '#3F7A55', marginTop: 1 }}>حجز رقم {req.booking} · أُضيف إلى التقويم مع مواعيد الاستلام والتسليم</div>
            </div>
            <Button variant="secondary" size="sm" icon="calendar">في التقويم</Button>
          </div>
        )}
        {req.status === 'rejected' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--red-tint)', border: '1px solid var(--red-border)', borderRadius: 12, padding: '13px 16px', marginBottom: 20 }}>
            <Icon name="x" size={18} color="var(--red)" />
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--red)' }}>تم رفض الطلب</div>
              {req.reason && <div style={{ fontSize: 12, color: '#A33', marginTop: 1 }}>السبب: {req.reason}</div>}
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
          {/* ============ يسار ============ */}
          <div>
            {/* السيارة المطلوبة */}
            <RqSection icon="car" title="السيارة المطلوبة">
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 14, display: 'flex', alignItems: 'center', gap: 13 }}>
                <CarThumb car={{ cat: 'family' }} size={52} radius={10} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text)' }}>{req.car.make} {req.car.model}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 1 }}>{req.car.en} · {req.car.year}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginTop: 7, color: 'var(--text-2)' }}>
                    <span style={{ fontSize: 11.5, fontFamily: 'monospace', letterSpacing: '0.04em', background: 'var(--bg)', border: '1px solid var(--border)', padding: '1px 7px', borderRadius: 6 }} dir="ltr">{req.car.plate}</span>
                    <span style={{ fontSize: 11.5, display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name="users" size={13} color="var(--text-3)" />{req.car.seats}</span>
                    <span style={{ fontSize: 11.5, display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name={req.car.fuel === 'كهرباء' ? 'zap' : 'fuel'} size={13} color="var(--text-3)" />{req.car.fuel}</span>
                  </div>
                </div>
              </div>
              {/* availability check */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 10, padding: '9px 12px', borderRadius: 10,
                background: conflict ? 'var(--amber-tint)' : 'var(--green-tint)', border: '1px solid ' + (conflict ? '#F0D9A8' : '#BFE6CC') }}>
                <Icon name={conflict ? 'alert-triangle' : 'shield-check'} size={16} color={conflict ? 'var(--amber)' : 'var(--green)'} />
                <span style={{ fontSize: 12.5, fontWeight: 600, color: conflict ? 'var(--amber)' : 'var(--green)' }}>
                  {conflict ? conflictMsg : 'السيارة متاحة في الفترة المطلوبة — لا تعارض في التقويم.'}
                </span>
              </div>
            </RqSection>

            {/* فترة الإيجار */}
            <RqSection icon="calendar" title="فترة الإيجار">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                <InfoRow icon="calendar" label="الاستلام">{req.pickup}</InfoRow>
                <InfoRow icon="calendar" label="التسليم">{req.ret}</InfoRow>
                <InfoRow icon="clock" label="المدّة الإجمالية">{rqDur(req.hours)}</InfoRow>
                <InfoRow icon={recv ? 'navigation' : 'map-pin'} label={recv ? 'توصيل إلى الموقع' : 'الاستلام من المعرض'}>
                  {recv ? req.address : 'فرع عمّان الرئيسي'}
                </InfoRow>
              </div>
            </RqSection>

            {req.note && (
              <RqSection icon="message-square" title="ملاحظة الزبون">
                <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '12px 14px', fontSize: 13, color: 'var(--text-2)', lineHeight: 1.7 }}>{req.note}</div>
              </RqSection>
            )}
          </div>

          {/* ============ يمين ============ */}
          <div>
            {/* بيانات الزبون */}
            <RqSection icon="user" title="بيانات الزبون">
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 13, padding: '4px 2px' }}>
                <div><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>التقييم</div><div style={{ marginTop: 3 }}><Stars value={req.cust.rating} /></div></div>
                <div style={{ width: 1, height: 26, background: 'var(--border)' }} />
                <div><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>رحلات سابقة</div><div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{req.cust.trips}</div></div>
                <div style={{ width: 1, height: 26, background: 'var(--border)' }} />
                <div><div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>عضو منذ</div><div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{req.cust.since}</div></div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                <InfoRow icon="phone" label="رقم الجوال"><span dir="ltr" style={{ fontVariantNumeric: 'tabular-nums' }}>{req.cust.phone}</span></InfoRow>
                <InfoRow icon="map-pin" label="المدينة">{req.cust.city}</InfoRow>
              </div>
              {/* docs */}
              <div style={{ display: 'flex', gap: 10, marginTop: 13 }}>
                <DocThumb icon="id-card" label="رخصة القيادة" />
                <DocThumb icon="id-card" label="الهوية" />
              </div>
            </RqSection>

            {/* الإضافات */}
            {req.extras.length > 0 && (
              <RqSection icon="sparkles" title="إضافات وخدمات">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {req.extras.map(id => {
                    const e = RQ_EXTRAS[id];
                    return <span key={id} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 500, color: 'var(--text-2)', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 11px' }}>
                      <Icon name={e.icon} size={14} color="var(--primary)" />{e.ar}
                    </span>;
                  })}
                </div>
              </RqSection>
            )}

            {/* التسعير — النظام يحسبه */}
            <RqSection icon="wallet" title="التسعير المحسوب آليًا"
              extra={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600, color: 'var(--primary)', background: 'var(--primary-tint)', borderRadius: 999, padding: '3px 9px' }}><Icon name="clock-fast" size={12} />تلقائي</span>}>
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '6px 16px' }}>
                <PriceLine label="الإيجار" sub={p.rental.breakdown.map(b => `${b.count}×${b.label}`).join(' + ')} value={p.rental.total} />
                {p.extras.map(e => (
                  <React.Fragment key={e.id}><div style={{ height: 1, background: 'var(--border)' }} /><PriceLine label={e.ar} sub={e.per === 'day' ? `${e.price} × ${p.days} يوم` : 'للرحلة'} value={e.amount} /></React.Fragment>
                ))}
                <div style={{ height: 1, background: 'var(--border)' }} />
                <PriceLine label="رسوم خدمة المنصّة" sub="6%" value={p.serviceFee} />
                <div style={{ height: 1, background: 'var(--border-strong)' }} />
                <PriceLine label="الإجمالي" value={p.total} strong />
              </div>
              {/* breakdown of payment */}
              <div style={{ marginTop: 10, background: 'var(--primary-tint)', border: '1px solid #D5E1FB', borderRadius: 12, padding: '6px 16px' }}>
                <PriceLine label="العربون المدفوع أونلاين" sub="حجزه الزبون لتأكيد الطلب" value={p.deposit} accent="var(--green)" />
                <div style={{ height: 1, background: '#D5E1FB' }} />
                <PriceLine label="يُحصّل عند الاستلام" value={p.rest} />
                <div style={{ height: 1, background: '#D5E1FB' }} />
                <PriceLine label="تأمين مسترد (يُحجز)" sub="يُعاد عند تسليم السيارة سليمة" value={p.hold} />
              </div>
            </RqSection>
          </div>
        </div>
      </div>

      {/* action footer */}
      {req.status === 'pending' && (
        <div style={{ flexShrink: 0, background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '14px 26px' }}>
          {rejecting ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>سبب الرفض:</span>
              <div style={{ flex: 1, minWidth: 220, position: 'relative' }}>
                <select value={reason} onChange={e => setReason(e.target.value)} className="inp" style={{ ...inputStyle, appearance: 'none', cursor: 'pointer', paddingInlineStart: 36, padding: '9px 12px' }}>
                  {['السيارة غير متاحة في هذه الفترة', 'التواريخ محجوزة مسبقًا', 'بيانات الزبون غير مكتملة', 'خارج نطاق التوصيل', 'سبب آخر'].map(r => <option key={r} value={r}>{r}</option>)}
                </select>
                <Icon name="chevron-down" size={16} color="var(--text-3)" style={{ position: 'absolute', insetInlineStart: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              </div>
              <Button variant="secondary" onClick={() => setRejecting(false)}>تراجع</Button>
              <Button variant="danger" icon="x" onClick={() => onReject(req, reason)}>تأكيد الرفض</Button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Button variant="secondary" icon="message-square">مراسلة الزبون</Button>
              <div style={{ flex: 1 }} />
              <Button variant="danger" icon="x" onClick={() => setRejecting(true)}>رفض الطلب</Button>
              <Button icon="check" onClick={() => onAccept(req)} style={{ minWidth: 168 }}>قبول وتحويل لحجز</Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------- Toast ----------
function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div style={{ position: 'fixed', bottom: 24, insetInlineStart: '50%', transform: 'translateX(50%)', zIndex: 100,
      display: 'flex', alignItems: 'center', gap: 10, background: 'var(--text)', color: '#fff', padding: '12px 18px', borderRadius: 11, boxShadow: '0 12px 32px rgba(16,24,40,0.28)', animation: 'slideIn .22s ease' }}>
      <Icon name={toast.icon || 'check-circle'} size={18} color={toast.tint || '#4ADE80'} />
      <span style={{ fontSize: 13.5, fontWeight: 600 }}>{toast.msg}</span>
    </div>
  );
}

// ============================================================
// الصفحة
// ============================================================
function RequestsPage() {
  const [requests, setRequests] = React.useState(seedRequests);
  const [filter, setFilter] = React.useState('pending');
  const [selId, setSelId] = React.useState('R-2041');
  const [toast, setToast] = React.useState(null);

  const counts = React.useMemo(() => ({
    all: requests.length,
    pending: requests.filter(r => r.status === 'pending').length,
    accepted: requests.filter(r => r.status === 'accepted').length,
    rejected: requests.filter(r => r.status === 'rejected').length,
  }), [requests]);

  const shown = requests.filter(r => filter === 'all' ? true : r.status === filter);
  const selected = requests.find(r => r.id === selId) || null;

  function flash(msg, icon, tint) { setToast({ msg, icon, tint }); setTimeout(() => setToast(null), 2600); }

  function accept(req) {
    const bookingNo = 'B-' + (1184 + Math.floor(Math.random() * 40));
    setRequests(rs => rs.map(r => r.id === req.id ? { ...r, status: 'accepted', booking: bookingNo, when: 'الآن', fresh: false } : r));
    flash(`تم قبول طلب ${req.cust.name} وتحويله إلى حجز ${bookingNo}`, 'corner-down', '#4ADE80');
  }
  function reject(req, reason) {
    setRequests(rs => rs.map(r => r.id === req.id ? { ...r, status: 'rejected', reason, when: 'الآن', fresh: false } : r));
    flash(`تم رفض الطلب وإشعار ${req.cust.name}`, 'x', '#FCA5A5');
  }

  const tabs = [
    { id: 'pending', l: 'جديدة' }, { id: 'accepted', l: 'مقبولة' }, { id: 'rejected', l: 'مرفوضة' }, { id: 'all', l: 'الكل' },
  ];

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)' }}>
      {/* list column */}
      <div style={{ width: 340, flexShrink: 0, borderInlineStart: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 15px 12px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'inline-flex', background: 'var(--bg)', borderRadius: 9, padding: 3, gap: 2, width: '100%' }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setFilter(t.id)} style={{
                flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 5, padding: '6px 6px', borderRadius: 7, border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600,
                background: filter === t.id ? 'var(--surface)' : 'transparent', color: filter === t.id ? 'var(--text)' : 'var(--text-2)', boxShadow: filter === t.id ? 'var(--shadow-sm)' : 'none',
              }}>
                {t.l}<span style={{ fontSize: 11, fontWeight: 700, color: filter === t.id ? 'var(--primary)' : 'var(--text-3)' }}>{counts[t.id]}</span>
              </button>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'auto' }}>
          {shown.length ? shown.map((r, i) => (
            <div key={r.id} style={{ borderBottom: i < shown.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <ReqListItem req={r} active={r.id === selId} onClick={() => setSelId(r.id)} />
            </div>
          )) : (
            <div style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-3)' }}>
              <Icon name="inbox" size={28} color="var(--text-3)" style={{ marginBottom: 10 }} />
              <div style={{ fontSize: 13.5 }}>لا طلبات في هذا التبويب</div>
            </div>
          )}
        </div>
      </div>

      {/* detail column */}
      <ReqDetail req={selected} onAccept={accept} onReject={reject} />

      <Toast toast={toast} />
    </div>
  );
}

Object.assign(window, { RequestsPage });
