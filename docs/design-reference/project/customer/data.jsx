/* ============================================================
   مشوار · Customer app — data, i18n, pricing & fees
   ============================================================ */

// ---------- i18n strings ----------
const STR = {
  appName:{ar:'مشوار',en:'Mishwar'},
  explore:{ar:'استكشف',en:'Explore'}, trips:{ar:'حجوزاتي',en:'Trips'}, saved:{ar:'المفضلة',en:'Saved'}, account:{ar:'حسابي',en:'Account'},
  search_ph:{ar:'ابحث عن سيارة، معرض أو مدينة',en:'Search a car, agency or city'},
  cars:{ar:'السيارات',en:'Cars'}, agencies:{ar:'المعارض',en:'Agencies'}, allCars:{ar:'كل السيارات',en:'All cars'},
  nearYou:{ar:'بالقرب منك',en:'Near you'}, topRated:{ar:'الأعلى تقييمًا',en:'Top rated'}, popular:{ar:'الأكثر طلبًا',en:'Most booked'},
  filters:{ar:'الفلاتر',en:'Filters'}, sort:{ar:'ترتيب',en:'Sort'}, apply:{ar:'تطبيق',en:'Apply'}, reset:{ar:'مسح',en:'Reset'}, results:{ar:'نتيجة',en:'results'},
  category:{ar:'الفئة',en:'Category'}, priceRange:{ar:'السعر / اليوم',en:'Price / day'}, transmission:{ar:'ناقل الحركة',en:'Transmission'}, fuel:{ar:'الوقود',en:'Fuel'}, seats:{ar:'المقاعد',en:'Seats'}, year:{ar:'سنة الصنع',en:'Year'},
  any:{ar:'الكل',en:'Any'}, auto:{ar:'أوتوماتيك',en:'Automatic'}, manual:{ar:'يدوي',en:'Manual'},
  petrol:{ar:'بنزين',en:'Petrol'}, diesel:{ar:'ديزل',en:'Diesel'}, hybrid:{ar:'هايبرد',en:'Hybrid'}, electric:{ar:'كهرباء',en:'Electric'},
  perHour:{ar:'ساعة',en:'hr'}, perDay:{ar:'يوم',en:'day'}, perWeek:{ar:'أسبوع',en:'week'}, perMonth:{ar:'شهر',en:'month'},
  from:{ar:'من',en:'from'}, availableNow:{ar:'متاحة الآن',en:'Available now'}, booked:{ar:'محجوزة',en:'Booked'}, verified:{ar:'موثّق',en:'Verified'},
  specs:{ar:'المواصفات',en:'Specs'}, features:{ar:'المميّزات',en:'Features'}, reviews:{ar:'التقييمات',en:'Reviews'}, about:{ar:'نبذة',en:'About'},
  pickReturn:{ar:'الاستلام والتسليم',en:'Pickup & return'}, pickup:{ar:'الاستلام',en:'Pickup'}, ret:{ar:'التسليم',en:'Return'}, selectDates:{ar:'اختر التواريخ',en:'Select dates'},
  extras:{ar:'إضافات وخدمات',en:'Extras'}, requirements:{ar:'متطلبات الإيجار',en:'Requirements'},
  book:{ar:'احجز الآن',en:'Book now'}, total:{ar:'الإجمالي',en:'Total'}, continue:{ar:'متابعة',en:'Continue'}, day:{ar:'يوم',en:'day'}, days:{ar:'أيام',en:'days'}, hour:{ar:'ساعة',en:'hr'}, hours:{ar:'ساعات',en:'hrs'},
  viewAgency:{ar:'عرض المعرض',en:'View agency'}, fleet:{ar:'الأسطول',en:'Fleet'},
  // booking
  bookingSummary:{ar:'ملخّص الحجز',en:'Booking summary'}, howReceive:{ar:'طريقة الاستلام',en:'How to receive'}, fromBranch:{ar:'من المعرض',en:'At the agency'}, delivery:{ar:'توصيل للموقع',en:'Delivery'}, free:{ar:'مجانًا',en:'Free'},
  driverInfo:{ar:'بيانات السائق',en:'Driver details'}, fullName:{ar:'الاسم الكامل',en:'Full name'}, phone:{ar:'رقم الجوال',en:'Phone'}, license:{ar:'رخصة القيادة',en:"Driver's license"}, idCard:{ar:'الهوية / جواز السفر',en:'ID / Passport'}, uploadDoc:{ar:'إرفاق صورة',en:'Upload photo'}, uploaded:{ar:'تم الإرفاق',en:'Uploaded'},
  payment:{ar:'الدفع',en:'Payment'}, payMethod:{ar:'طريقة الدفع',en:'Payment method'}, card:{ar:'بطاقة بنكية',en:'Card'}, cash:{ar:'نقدًا عند الاستلام',en:'Cash on pickup'},
  priceDetails:{ar:'تفاصيل السعر',en:'Price details'}, rental:{ar:'الإيجار',en:'Rental'}, serviceFee:{ar:'رسوم الخدمة',en:'Service fee'}, deliveryFee:{ar:'رسوم التوصيل',en:'Delivery fee'}, insurance:{ar:'تأمين شامل',en:'Insurance'}, included:{ar:'مشمول',en:'Included'},
  deposit:{ar:'عربون التأكيد',en:'Reservation deposit'}, dueNow:{ar:'يُدفع الآن',en:'Due now'}, restOnPickup:{ar:'الباقي عند الاستلام',en:'Rest on pickup'}, refundable:{ar:'تأمين مسترد',en:'Refundable hold'},
  payDeposit:{ar:'ادفع العربون وأكّد',en:'Pay deposit & confirm'}, freeCancel:{ar:'إلغاء مجاني خلال 24 ساعة',en:'Free cancellation within 24h'},
  done:{ar:'تم تأكيد حجزك',en:'Booking confirmed'}, doneMsg:{ar:'سيتواصل معك المعرض لتأكيد موعد الاستلام',en:'The agency will contact you to arrange pickup'}, bookingNo:{ar:'رقم الحجز',en:'Booking no.'}, viewTrips:{ar:'عرض حجوزاتي',en:'View my trips'}, backHome:{ar:'الرئيسية',en:'Home'}, chat:{ar:'محادثة المعرض',en:'Message agency'},
  upcoming:{ar:'القادمة',en:'Upcoming'}, active:{ar:'نشطة',en:'Active'}, past:{ar:'السابقة',en:'Past'},
  st_pending:{ar:'بانتظار التأكيد',en:'Pending'}, st_confirmed:{ar:'مؤكّد',en:'Confirmed'}, st_active:{ar:'جارية',en:'Ongoing'}, st_done:{ar:'منتهية',en:'Completed'}, st_cancelled:{ar:'ملغاة',en:'Cancelled'},
  noTrips:{ar:'لا حجوزات بعد',en:'No trips yet'}, noSaved:{ar:'لا سيارات محفوظة',en:'No saved cars'}, startExplore:{ar:'ابدأ الاستكشاف',en:'Start exploring'},
  profile:{ar:'الملف الشخصي',en:'Profile'}, documents:{ar:'وثائقي',en:'My documents'}, paymentMethods:{ar:'طرق الدفع',en:'Payment methods'}, rewards:{ar:'نقاط المكافآت',en:'Rewards'}, language:{ar:'اللغة',en:'Language'}, currency:{ar:'العملة',en:'Currency'}, help:{ar:'المساعدة والدعم',en:'Help & support'}, logout:{ar:'تسجيل الخروج',en:'Log out'},
  country:{ar:'الدولة',en:'Country'}, city:{ar:'المدينة',en:'City'}, jordan:{ar:'الأردن',en:'Jordan'}, palestine:{ar:'فلسطين',en:'Palestine'},
  writeReview:{ar:'أضف تقييمًا',en:'Write a review'}, basedOn:{ar:'بناءً على',en:'based on'}, review:{ar:'تقييم',en:'reviews'},
  age21:{ar:'العمر 21 سنة فأكثر',en:'21 years or older'}, validLicense:{ar:'رخصة قيادة سارية',en:'Valid driving license'}, idProof:{ar:'إثبات هوية',en:'Proof of identity'}, depositReq:{ar:'تأمين مسترد عند الاستلام',en:'Refundable deposit at pickup'},
  kmLimit:{ar:'حد المسافة',en:'Mileage'}, unlimited:{ar:'غير محدودة',en:'Unlimited'}, kmDay:{ar:'كم/يوم',en:'km/day'}, extraKm:{ar:'الكم الزائد',en:'Extra km'},
  sortRec:{ar:'موصى به',en:'Recommended'}, sortPriceLow:{ar:'الأرخص أولًا',en:'Price: low to high'}, sortPriceHigh:{ar:'الأغلى أولًا',en:'Price: high to low'}, sortRating:{ar:'الأعلى تقييمًا',en:'Top rated'},
  selectLocation:{ar:'حدّد موقعك',en:'Set your location'}, change:{ar:'تغيير',en:'Change'}, confirm:{ar:'تأكيد',en:'Confirm'},
  addToTrip:{ar:'أضف للرحلة',en:'Add'}, perTrip:{ar:'للرحلة',en:'per trip'}, perDay2:{ar:'لليوم',en:'per day'},
  responseTime:{ar:'يردّ خلال',en:'Responds in'}, min:{ar:'دقيقة',en:'min'}, yearsExp:{ar:'سنوات خبرة',en:'yrs experience'},
};

// ---------- categories ----------
const CATS = [
  { id:'economy', ar:'اقتصادية', en:'Economy' },
  { id:'family',  ar:'عائلية',  en:'Family' },
  { id:'suv',     ar:'دفع رباعي',en:'SUV' },
  { id:'luxury',  ar:'فاخرة',   en:'Luxury' },
  { id:'van',     ar:'7 ركاب',  en:'Van' },
  { id:'ev',      ar:'كهربائية',en:'Electric' },
];

// ---------- cities ----------
const CITIES = {
  jordan: [
    { id:'amman', ar:'عمّان', en:'Amman' }, { id:'irbid', ar:'إربد', en:'Irbid' },
    { id:'zarqa', ar:'الزرقاء', en:'Zarqa' }, { id:'aqaba', ar:'العقبة', en:'Aqaba' },
  ],
  palestine: [
    { id:'ramallah', ar:'رام الله', en:'Ramallah' }, { id:'nablus', ar:'نابلس', en:'Nablus' },
    { id:'hebron', ar:'الخليل', en:'Hebron' }, { id:'bethlehem', ar:'بيت لحم', en:'Bethlehem' },
  ],
};

// ---------- pricing helpers ----------
function R({ hour, packages, day, week, month }) {
  return {
    hour: { enabled: hour!=null, price: hour||0 }, packages: packages||[],
    day: { enabled: day!=null, price: day||0 }, week: { enabled: week!=null, price: week||0 }, month: { enabled: month!=null, price: month||0 },
  };
}
function rateUnits(r){
  const u=[];
  if(r.hour?.enabled&&+r.hour.price>0) u.push({key:'hour',hours:1,price:+r.hour.price});
  (r.packages||[]).forEach((p,i)=>{ if(+p.hours>0&&+p.price>0) u.push({key:'pkg'+i,hours:+p.hours,price:+p.price}); });
  if(r.day?.enabled&&+r.day.price>0) u.push({key:'day',hours:24,price:+r.day.price});
  if(r.week?.enabled&&+r.week.price>0) u.push({key:'week',hours:168,price:+r.week.price});
  if(r.month?.enabled&&+r.month.price>0) u.push({key:'month',hours:720,price:+r.month.price});
  return u;
}
function computePrice(rates, hours){
  if(!rates||hours<=0) return null;
  const units=rateUnits(rates); if(!units.length) return null;
  const N=Math.ceil(hours); const cost=new Array(N+1).fill(Infinity); cost[0]=0; const pick=new Array(N+1).fill(null);
  for(let h=1;h<=N;h++) for(const u of units){ const c=u.price+cost[Math.max(0,h-u.hours)]; if(c<cost[h]){cost[h]=c;pick[h]=u;} }
  if(!isFinite(cost[N])) return null;
  let h=N; const agg={}; while(h>0&&pick[h]){ const u=pick[h]; (agg[u.key]=agg[u.key]||{key:u.key,hours:u.hours,count:0}).count++; h=Math.max(0,h-u.hours); }
  return { total: Math.round(cost[N]), breakdown: Object.values(agg) };
}
function lowestRate(r){
  const u=rateUnits(r); if(!u.length) return null;
  const hour=u.find(x=>x.key==='hour'); if(hour) return { price:hour.price, unit:'perHour' };
  const day=u.find(x=>x.key==='day'); if(day) return { price:day.price, unit:'perDay' };
  const m=u.reduce((a,b)=>b.price<a.price?b:a); return { price:m.price, unit:'perDay' };
}
const SERVICE_FEE_RATE = 0.06;   // عمولة المنصّة الصغيرة
const DEPOSIT_RATE = 0.15;        // عربون التأكيد

// ---------- extras / add-ons ----------
const EXTRAS = [
  { id:'driver',   ar:'سائق خاص',     en:'Private driver', icon:'user', price:25, per:'day' },
  { id:'childseat',ar:'كرسي أطفال',   en:'Child seat',     icon:'baby', price:3,  per:'day' },
  { id:'gps',      ar:'جهاز ملاحة GPS',en:'GPS device',     icon:'navigation', price:2, per:'day' },
  { id:'insurance',ar:'تأمين شامل إضافي',en:'Full insurance+',icon:'shield', price:8, per:'day' },
  { id:'extradriver',ar:'سائق إضافي',  en:'Extra driver',   icon:'users', price:10, per:'trip' },
  { id:'wifi',     ar:'راوتر إنترنت',  en:'WiFi hotspot',    icon:'wifi', price:4, per:'day' },
];

// ---------- agencies ----------
const COMPANIES = [
  { id:'elite', name:{ar:'النخبة لتأجير السيارات',en:'Elite Car Rental'}, handle:'elite.rentals', city:'amman', country:'jordan', cur:'JOD', rating:4.9, reviews:212, years:8, verified:true, tint:'#2457D6', response:8,
    about:{ar:'أسطول حديث من السيارات الاقتصادية والفاخرة مع تسليم داخل عمّان والمطار.',en:'A modern fleet of economy and luxury cars with delivery across Amman and the airport.'} },
  { id:'royal', name:{ar:'رويال كار',en:'Royal Car'}, handle:'royal.car', city:'amman', country:'jordan', cur:'JOD', rating:5.0, reviews:76, years:10, verified:true, tint:'#7C3AED', response:5,
    about:{ar:'سيارات فاخرة وكهربائية مع سائق أو بدون. خدمة كبار الشخصيات.',en:'Luxury and electric cars with or without a driver. VIP service.'} },
  { id:'wisam', name:{ar:'الوسام رينت كار',en:'Al-Wisam Rent a Car'}, handle:'wisam.rent', city:'irbid', country:'jordan', cur:'JOD', rating:4.7, reviews:98, years:5, verified:false, tint:'#0E9F9F', response:15,
    about:{ar:'أسعار يومية وأسبوعية مناسبة مع استلام من إربد وعمّان.',en:'Affordable daily and weekly rates, pickup from Irbid and Amman.'} },
  { id:'medina', name:{ar:'سيارات المدينة',en:'Medina Cars'}, handle:'medina.cars', city:'ramallah', country:'palestine', cur:'ILS', rating:4.8, reviews:156, years:6, verified:true, tint:'#15803D', response:10,
    about:{ar:'تأجير يومي وشهري في رام الله والبيرة مع تأمين شامل على كل السيارات.',en:'Daily and monthly rentals in Ramallah & Al-Bireh, full insurance on every car.'} },
  { id:'driveline', name:{ar:'درايف لاين',en:'Driveline'}, handle:'driveline.ps', city:'nablus', country:'palestine', cur:'ILS', rating:4.9, reviews:134, years:4, verified:true, tint:'#D97706', response:12,
    about:{ar:'سيارات حديثة وكهربائية مع توصيل المركبة لباب بيتك في نابلس.',en:'Modern and electric cars with door-to-door delivery in Nablus.'} },
];
const CO = Object.fromEntries(COMPANIES.map(c=>[c.id,c]));

// ---------- cars ----------
const FEATS = ['ac','bluetooth','camera','cruise','usb','sunroof','applecarplay','keyless'];
const FEAT_L = { ac:{ar:'مكيّف',en:'A/C'}, bluetooth:{ar:'بلوتوث',en:'Bluetooth'}, camera:{ar:'كاميرا خلفية',en:'Rear camera'}, cruise:{ar:'مثبّت سرعة',en:'Cruise control'}, usb:{ar:'منافذ USB',en:'USB ports'}, sunroof:{ar:'فتحة سقف',en:'Sunroof'}, applecarplay:{ar:'Apple CarPlay',en:'Apple CarPlay'}, keyless:{ar:'تشغيل ذكي',en:'Keyless start'} };

const CARS = [
  { id:'c1', co:'elite', name:{ar:'هيونداي أكسنت',en:'Hyundai Accent'}, en:'Hyundai Accent', year:2023, cat:'economy', seats:5, gear:'auto', fuel:'petrol', avail:true, rating:4.8, trips:64, feats:['ac','bluetooth','usb','camera'], rates:R({hour:4,packages:[{hours:4,price:12},{hours:8,price:18},{hours:12,price:22}],day:22,week:130,month:480}), deposit:50, mile:{unlimited:false,day:250,extra:0.1} },
  { id:'c2', co:'elite', name:{ar:'كيا بيكانتو',en:'Kia Picanto'}, en:'Kia Picanto', year:2022, cat:'economy', seats:4, gear:'auto', fuel:'petrol', avail:true, rating:4.6, trips:51, feats:['ac','bluetooth','usb'], rates:R({hour:3,day:18,week:105,month:400}), deposit:40, mile:{unlimited:true} },
  { id:'c3', co:'elite', name:{ar:'تويوتا كورولا',en:'Toyota Corolla'}, en:'Toyota Corolla', year:2024, cat:'family', seats:5, gear:'auto', fuel:'hybrid', avail:true, rating:4.9, trips:88, feats:['ac','bluetooth','camera','cruise','applecarplay'], rates:R({day:30,week:180,month:650}), deposit:75, mile:{unlimited:false,day:300,extra:0.12} },
  { id:'c4', co:'elite', name:{ar:'مرسيدس E200',en:'Mercedes E200'}, en:'Mercedes E200', year:2023, cat:'luxury', seats:5, gear:'auto', fuel:'petrol', avail:true, rating:5.0, trips:32, feats:['ac','bluetooth','camera','cruise','sunroof','keyless','applecarplay'], rates:R({day:95,week:580,month:2100}), deposit:300, mile:{unlimited:false,day:250,extra:0.3} },
  { id:'c5', co:'elite', name:{ar:'هيونداي ستاريا',en:'Hyundai Staria'}, en:'Hyundai Staria', year:2023, cat:'van', seats:8, gear:'auto', fuel:'diesel', avail:true, rating:4.7, trips:40, feats:['ac','bluetooth','camera','usb'], rates:R({day:60,week:360,month:1300}), deposit:150, mile:{unlimited:false,day:300,extra:0.15} },
  { id:'c6', co:'royal', name:{ar:'تسلا موديل 3',en:'Tesla Model 3'}, en:'Tesla Model 3', year:2024, cat:'ev', seats:5, gear:'auto', fuel:'electric', avail:true, rating:5.0, trips:29, feats:['ac','bluetooth','camera','cruise','keyless','applecarplay'], rates:R({hour:8,packages:[{hours:4,price:30},{hours:8,price:55}],day:110,week:660,month:2400}), deposit:300, mile:{unlimited:true} },
  { id:'c7', co:'royal', name:{ar:'رينج روفر سبورت',en:'Range Rover Sport'}, en:'Range Rover Sport', year:2023, cat:'suv', seats:5, gear:'auto', fuel:'petrol', avail:true, rating:4.9, trips:22, feats:['ac','bluetooth','camera','cruise','sunroof','keyless'], rates:R({day:150,week:900,month:3200}), deposit:500, mile:{unlimited:false,day:250,extra:0.4} },
  { id:'c8', co:'royal', name:{ar:'مرسيدس S500',en:'Mercedes S500'}, en:'Mercedes S500', year:2024, cat:'luxury', seats:5, gear:'auto', fuel:'petrol', avail:false, rating:5.0, trips:14, feats:['ac','bluetooth','camera','cruise','sunroof','keyless','applecarplay'], rates:R({day:180,week:1080,month:3900}), deposit:600, mile:{unlimited:false,day:250,extra:0.5} },
  { id:'c9', co:'wisam', name:{ar:'كيا سيراتو',en:'Kia Cerato'}, en:'Kia Cerato', year:2023, cat:'family', seats:5, gear:'auto', fuel:'petrol', avail:true, rating:4.6, trips:47, feats:['ac','bluetooth','usb','camera'], rates:R({day:26,week:156,month:560}), deposit:60, mile:{unlimited:false,day:300,extra:0.1} },
  { id:'c10', co:'wisam', name:{ar:'هيونداي توسان',en:'Hyundai Tucson'}, en:'Hyundai Tucson', year:2023, cat:'suv', seats:5, gear:'auto', fuel:'petrol', avail:true, rating:4.7, trips:38, feats:['ac','bluetooth','camera','cruise'], rates:R({day:42,week:252,month:920}), deposit:150, mile:{unlimited:false,day:300,extra:0.15} },
  { id:'c11', co:'wisam', name:{ar:'نيسان صني',en:'Nissan Sunny'}, en:'Nissan Sunny', year:2022, cat:'economy', seats:5, gear:'auto', fuel:'petrol', avail:true, rating:4.4, trips:55, feats:['ac','bluetooth','usb'], rates:R({hour:3,day:20,week:120,month:440}), deposit:40, mile:{unlimited:true} },
  { id:'c12', co:'medina', name:{ar:'هيونداي أكسنت',en:'Hyundai Accent'}, en:'Hyundai Accent', year:2023, cat:'economy', seats:5, gear:'auto', fuel:'petrol', avail:true, rating:4.7, trips:72, feats:['ac','bluetooth','usb','camera'], rates:R({hour:20,day:110,week:650,month:2300}), deposit:300, mile:{unlimited:false,day:250,extra:0.5} },
  { id:'c13', co:'medina', name:{ar:'تويوتا راف4',en:'Toyota RAV4'}, en:'Toyota RAV4', year:2024, cat:'suv', seats:5, gear:'auto', fuel:'hybrid', avail:true, rating:4.9, trips:41, feats:['ac','bluetooth','camera','cruise','applecarplay','keyless'], rates:R({day:260,week:1560,month:5600}), deposit:800, mile:{unlimited:false,day:300,extra:0.6} },
  { id:'c14', co:'medina', name:{ar:'هيونداي H1',en:'Hyundai H1'}, en:'Hyundai H1', year:2023, cat:'van', seats:9, gear:'auto', fuel:'diesel', avail:true, rating:4.6, trips:33, feats:['ac','bluetooth','usb'], rates:R({day:350,week:2100,month:7500}), deposit:900, mile:{unlimited:false,day:300,extra:0.7} },
  { id:'c15', co:'driveline', name:{ar:'MG ZS كهربائية',en:'MG ZS EV'}, en:'MG ZS EV', year:2024, cat:'ev', seats:5, gear:'auto', fuel:'electric', avail:true, rating:4.8, trips:36, feats:['ac','bluetooth','camera','cruise','applecarplay'], rates:R({day:240,week:1440,month:5200}), deposit:700, mile:{unlimited:true} },
  { id:'c16', co:'driveline', name:{ar:'سكودا أوكتافيا',en:'Skoda Octavia'}, en:'Skoda Octavia', year:2023, cat:'family', seats:5, gear:'auto', fuel:'petrol', avail:true, rating:4.7, trips:44, feats:['ac','bluetooth','camera','cruise','sunroof'], rates:R({day:170,week:1020,month:3700}), deposit:500, mile:{unlimited:false,day:300,extra:0.4} },
];
const CARById = Object.fromEntries(CARS.map(c=>[c.id,c]));

// ---------- sample reviews ----------
const REVIEWS = [
  { car:'c1', name:{ar:'محمد ع.',en:'Mohammad A.'}, rating:5, when:{ar:'قبل أسبوع',en:'1 week ago'}, text:{ar:'سيارة نظيفة والتسليم كان سريع. تجربة ممتازة.',en:'Clean car and fast handover. Great experience.'} },
  { car:'c1', name:{ar:'سارة م.',en:'Sara M.'}, rating:4, when:{ar:'قبل أسبوعين',en:'2 weeks ago'}, text:{ar:'سعر مناسب جدًا، بس تأخّر شوي بالرد.',en:'Very good price, replies were a bit slow.'} },
  { car:'c3', name:{ar:'أحمد خ.',en:'Ahmad K.'}, rating:5, when:{ar:'قبل 3 أيام',en:'3 days ago'}, text:{ar:'كورولا هايبرد وفّرت كثير بنزين. أنصح فيها.',en:'The hybrid Corolla saved a lot on fuel. Recommended.'} },
  { car:'c6', name:{ar:'ليلى ت.',en:'Layla T.'}, rating:5, when:{ar:'قبل شهر',en:'1 month ago'}, text:{ar:'التسلا خيالية والمعرض محترف.',en:'The Tesla was amazing and the agency is professional.'} },
];

Object.assign(window, {
  STR, CATS, CITIES, EXTRAS, COMPANIES, CO, CARS, CARById, REVIEWS, FEATS, FEAT_L,
  rateUnits, computePrice, lowestRate, SERVICE_FEE_RATE, DEPOSIT_RATE,
});
