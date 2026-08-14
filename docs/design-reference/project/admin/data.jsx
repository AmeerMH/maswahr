/* ============================================================
   مشوار · كونسول الإدارة — بيانات أوّلية
   ============================================================ */
const CUR = 'د.أ';

// ---------- المعارض المعتمدة ----------
const AGENCIES = [
  { id: 'elite', name: 'معرض النخبة', handle: 'elite.rentals', city: 'عمّان', tint: '#2457D6', cars: 16, trips: 312, rating: 4.9, reviews: 212, gmv: 18400, status: 'active', verified: true, since: 'مارس 2024', owner: 'نادر الحاج', phone: '079 555 1200' },
  { id: 'royal', name: 'رويال كار', handle: 'royal.car', city: 'عمّان', tint: '#7C3AED', cars: 9, trips: 142, rating: 5.0, reviews: 76, gmv: 24200, status: 'active', verified: true, since: 'يناير 2024', owner: 'ريما العبادي', phone: '079 770 4521' },
  { id: 'medina', name: 'سيارات المدينة', handle: 'medina.cars', city: 'رام الله', tint: '#15803D', cars: 12, trips: 198, rating: 4.8, reviews: 156, gmv: 15600, status: 'active', verified: true, since: 'فبراير 2024', owner: 'باسل خوري', phone: '059 882 1340' },
  { id: 'driveline', name: 'درايف لاين', handle: 'driveline.ps', city: 'نابلس', tint: '#D97706', cars: 8, trips: 121, rating: 4.9, reviews: 134, gmv: 13100, status: 'active', verified: true, since: 'أبريل 2024', owner: 'لؤي دعيبس', phone: '059 441 7788' },
  { id: 'wisam', name: 'الوسام رينت كار', handle: 'wisam.rent', city: 'إربد', tint: '#0E9F9F', cars: 7, trips: 96, rating: 4.7, reviews: 98, gmv: 8200, status: 'suspended', verified: false, since: 'مايو 2024', owner: 'سامي الوسام', phone: '077 612 9043' },
  { id: 'speed', name: 'سبيد كار', handle: 'speed.jo', city: 'الزرقاء', tint: '#DB2777', cars: 5, trips: 44, rating: 4.5, reviews: 38, gmv: 4100, status: 'active', verified: true, since: 'مايو 2024', owner: 'مهند زعبي', phone: '078 330 5567' },
];

// ---------- طلبات الاعتماد المعلّقة ----------
const VERIF_QUEUE = [
  { id: 'V-118', name: 'كابيتال موتورز', city: 'عمّان', tint: '#2457D6', owner: 'وسيم القاضي', phone: '079 220 7781', cars: 14, when: 'قبل ساعتين', fresh: true,
    docs: [{ k: 'السجل التجاري', ok: true }, { k: 'رخصة تأجير المركبات', ok: true }, { k: 'هوية المالك', ok: true }, { k: 'إثبات ملكية الأسطول', ok: false }],
    note: 'معرض قائم منذ 2018، أسطول حديث في الدوار السابع.' },
  { id: 'V-117', name: 'النور لتأجير السيارات', city: 'العقبة', tint: '#0891B2', owner: 'خالد النور', phone: '077 901 2233', cars: 6, when: 'قبل 5 ساعات', fresh: true,
    docs: [{ k: 'السجل التجاري', ok: true }, { k: 'رخصة تأجير المركبات', ok: true }, { k: 'هوية المالك', ok: true }, { k: 'إثبات ملكية الأسطول', ok: true }],
    note: '' },
  { id: 'V-116', name: 'أوتو هب', city: 'بيت لحم', tint: '#15803D', owner: 'جورج صباغ', phone: '059 330 1199', cars: 9, when: 'أمس', fresh: false,
    docs: [{ k: 'السجل التجاري', ok: true }, { k: 'رخصة تأجير المركبات', ok: false }, { k: 'هوية المالك', ok: true }, { k: 'إثبات ملكية الأسطول', ok: true }],
    note: 'بانتظار تجديد رخصة التأجير من الجهات المختصة.' },
  { id: 'V-115', name: 'جولدن درايف', city: 'إربد', tint: '#D97706', owner: 'تيسير منصور', phone: '077 554 8821', cars: 4, when: 'قبل يومين', fresh: false,
    docs: [{ k: 'السجل التجاري', ok: true }, { k: 'رخصة تأجير المركبات', ok: true }, { k: 'هوية المالك', ok: true }, { k: 'إثبات ملكية الأسطول', ok: true }],
    note: '' },
];

// ---------- النزاعات ----------
const DISPUTES = [
  { id: 'D-3042', when: 'قبل ساعة', fresh: true, status: 'open', priority: 'high', reason: 'خلاف على رسوم تأمين',
    cust: { name: 'سلمى حدّاد', tint: '#7C3AED' }, agency: { name: 'معرض النخبة', tint: '#2457D6' }, booking: 'B-1183', amount: 75,
    summary: 'العميلة تطالب باسترداد عربون التأمين (75 د.أ) بحجة أن السيارة سُلّمت بحالة جيدة، بينما يدّعي المعرض وجود خدش جديد.',
    msgs: [
      { who: 'cust', t: 'السيارة رجعت نظيفة وما في أي ضرر، بدي العربون كامل.' },
      { who: 'agency', t: 'في خدش على الباب الخلفي الأيسر، عندنا صور قبل وبعد.' },
    ] },
  { id: 'D-3041', when: 'قبل 4 ساعات', fresh: true, status: 'open', priority: 'medium', reason: 'تأخّر في التسليم',
    cust: { name: 'أحمد الزعبي', tint: '#0E9F9F' }, agency: { name: 'رويال كار', tint: '#7C3AED' }, booking: 'B-1182', amount: 110,
    summary: 'العميل يطلب تعويضًا عن تأخّر تسليم السيارة 3 ساعات عن الموعد المتفق عليه.',
    msgs: [{ who: 'cust', t: 'انتظرت 3 ساعات بالمطار، ضيّعت موعد مهم.' }, { who: 'agency', t: 'كان في زحمة، اعتذرنا وقتها.' }] },
  { id: 'D-3038', when: 'أمس', fresh: false, status: 'review', priority: 'low', reason: 'جودة السيارة',
    cust: { name: 'ليث ناصر', tint: '#D97706' }, agency: { name: 'الوسام رينت كار', tint: '#0E9F9F' }, booking: 'B-1176', amount: 40,
    summary: 'العميل يشكو من عدم نظافة السيارة عند الاستلام ويطلب خصمًا جزئيًا.',
    msgs: [{ who: 'cust', t: 'السيارة كانت بحاجة تنظيف داخلي.' }] },
  { id: 'D-3030', when: 'قبل 3 أيام', fresh: false, status: 'resolved', priority: 'medium', reason: 'إلغاء حجز',
    cust: { name: 'نور القاسم', tint: '#15803D' }, agency: { name: 'سيارات المدينة', tint: '#15803D' }, booking: 'B-1170', amount: 124,
    summary: 'نزاع على استرداد عربون بعد إلغاء الحجز. تمّت التسوية باسترداد 50%.',
    resolution: 'تمّت التسوية وديًا: استرداد 62 د.أ للعميلة وخصم 62 د.أ رسوم إلغاء للمعرض.',
    msgs: [] },
];

// ---------- أحدث الحجوزات على المنصّة ----------
const TXNS = [
  { id: 'B-1184', cust: 'وسيم خوري', custTint: '#2457D6', agency: 'معرض النخبة', car: 'هيونداي توسان', amount: 144, fee: 9, status: 'confirmed', when: 'قبل 8 د' },
  { id: 'B-1183', cust: 'سلمى حدّاد', custTint: '#7C3AED', agency: 'معرض النخبة', car: 'هيونداي أكسنت', amount: 66, fee: 4, status: 'active', when: 'قبل 22 د' },
  { id: 'B-1182', cust: 'أحمد الزعبي', custTint: '#0E9F9F', agency: 'رويال كار', car: 'تسلا موديل 3', amount: 330, fee: 20, status: 'active', when: 'قبل ساعة' },
  { id: 'B-1181', cust: 'نور القاسم', custTint: '#15803D', agency: 'سيارات المدينة', car: 'تويوتا راف4', amount: 780, fee: 46, status: 'confirmed', when: 'قبل ساعتين' },
  { id: 'B-1180', cust: 'رامي درويش', custTint: '#D97706', agency: 'درايف لاين', car: 'MG ZS كهربائية', amount: 240, fee: 14, status: 'completed', when: 'قبل 3 س' },
  { id: 'B-1179', cust: 'هبة الشمري', custTint: '#DB2777', agency: 'سبيد كار', car: 'كيا سيراتو', amount: 78, fee: 5, status: 'cancelled', when: 'قبل 5 س' },
];

// ---------- العملاء ----------
const CUSTOMERS = [
  { name: 'سلمى حدّاد', tint: '#7C3AED', city: 'عمّان', trips: 8, spend: 720, rating: 4.9, verified: true, since: '2024', flag: false },
  { name: 'أحمد الزعبي', tint: '#0E9F9F', city: 'عمّان', trips: 12, spend: 1840, rating: 4.7, verified: true, since: '2023', flag: false },
  { name: 'نور القاسم', tint: '#15803D', city: 'إربد', trips: 9, spend: 1120, rating: 4.8, verified: true, since: '2024', flag: false },
  { name: 'رامي درويش', tint: '#D97706', city: 'نابلس', trips: 6, spend: 540, rating: 4.6, verified: true, since: '2024', flag: false },
  { name: 'ليث ناصر', tint: '#DB2777', city: 'الزرقاء', trips: 3, spend: 210, rating: 3.9, verified: false, since: '2025', flag: true },
  { name: 'هبة الشمري', tint: '#2457D6', city: 'عمّان', trips: 5, spend: 430, rating: 4.5, verified: true, since: '2024', flag: false },
];

// ---------- بيانات الرسوم البيانية ----------
const GMV_SERIES = [
  { m: 'نوفمبر', v: 38 }, { m: 'ديسمبر', v: 44 }, { m: 'يناير', v: 41 }, { m: 'فبراير', v: 52 },
  { m: 'مارس', v: 61 }, { m: 'أبريل', v: 73 }, { m: 'مايو', v: 88 }, { m: 'يونيو', v: 64, partial: true },
];
const CITY_SPLIT = [
  { l: 'عمّان', v: 48, c: '#2457D6' }, { l: 'رام الله', v: 19, c: '#15803D' },
  { l: 'نابلس', v: 14, c: '#D97706' }, { l: 'إربد', v: 11, c: '#0E9F9F' }, { l: 'أخرى', v: 8, c: '#9098A6' },
];

const PLATFORM_ACTIVITY = [
  { icon: 'badge-check', tint: '#16A34A', text: 'اعتماد معرض «جولدن درايف» في إربد', when: 'قبل 30 دقيقة' },
  { icon: 'scale', tint: '#DC2626', text: 'نزاع جديد D-3042 بين سلمى حدّاد ومعرض النخبة', when: 'قبل ساعة' },
  { icon: 'store', tint: '#D97706', text: 'تعليق حساب «الوسام رينت كار» مؤقتًا', when: 'قبل 3 ساعات' },
  { icon: 'banknote', tint: '#2457D6', text: 'تحويل عمولات أسبوعية بقيمة 1,240 د.أ', when: 'أمس' },
  { icon: 'flag', tint: '#B45309', text: 'الإبلاغ عن حساب عميل «ليث ناصر» للمراجعة', when: 'أمس' },
];

Object.assign(window, { CUR, AGENCIES, VERIF_QUEUE, DISPUTES, TXNS, CUSTOMERS, GMV_SERIES, CITY_SPLIT, PLATFORM_ACTIVITY });
