/* ============================================================
   مشوار · Customer app — shell + Tweaks
   ============================================================ */
const { useState: uSA, useEffect: uEA } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "primaryColor": "#2457D6",
  "carImages": "صورة",
  "lang": "عربي",
  "serviceFee": 6
}/*EDITMODE-END*/;

// hex helpers for theming
function _hx(h){h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16));}
function _toHex(r,g,b){return '#'+[r,g,b].map(x=>Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,'0')).join('');}
function _mix(hex,target,p){const a=_hx(hex);return _toHex(a[0]+(target-a[0])*p,a[1]+(target-a[1])*p,a[2]+(target-a[2])*p);}

function mkDate(off){ const d=new Date(); d.setDate(d.getDate()+off); d.setHours(0,0,0,0); return d; }
const SEED_BOOKINGS = [
  { id:'MSH-48217', car:CARById['c3'], co:CO['elite'], dt:{start:mkDate(3),end:mkDate(6),startH:10,endH:10}, hours:72, days:3, rental:90, extrasTotal:6, deliveryFee:0, serviceFee:6, total:111, depositDue:17, securityHold:75, receive:'branch', name:'محمد العلي', phone:'+962 79 884 2210', pay:'card', status:'confirmed' },
  { id:'MSH-48108', car:CARById['c7'], co:CO['royal'], dt:{start:mkDate(8),end:mkDate(11),startH:11,endH:11}, hours:72, days:3, rental:450, extrasTotal:0, deliveryFee:60, serviceFee:31, total:541, depositDue:81, securityHold:500, receive:'delivery', address:'عمّان · عبدون', name:'محمد العلي', phone:'+962 79 884 2210', pay:'cash', status:'pending' },
  { id:'MSH-47720', car:CARById['c1'], co:CO['elite'], dt:{start:mkDate(-1),end:mkDate(2),startH:9,endH:9}, hours:72, days:3, rental:66, extrasTotal:0, deliveryFee:0, serviceFee:4, total:70, depositDue:11, securityHold:50, receive:'branch', name:'محمد العلي', phone:'+962 79 884 2210', pay:'card', status:'active' },
  { id:'MSH-39960', car:CARById['c13'], co:CO['medina'], dt:{start:mkDate(-18),end:mkDate(-15),startH:9,endH:9}, hours:72, days:3, rental:780, extrasTotal:0, deliveryFee:0, serviceFee:46, total:826, depositDue:124, securityHold:800, receive:'branch', name:'محمد العلي', phone:'+962 79 884 2210', pay:'card', status:'done' },
];

function App() {
  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const lang = tw.lang === 'English' ? 'en' : 'ar';
  const setLang = (v) => setTweak('lang', v === 'en' ? 'English' : 'عربي');

  const [country, setCountry] = uSA('jordan');
  const [city, setCity] = uSA('amman');
  const [tab, setTab] = uSA('explore');
  const [stack, setStack] = uSA([]);
  const [filters, setFilters] = uSA(DEFAULT_FILTERS);
  const [fav, setFav] = uSA(['c4','c6']);
  const [bookings, setBookings] = uSA(SEED_BOOKINGS);
  const [dt, setDt] = uSA({ start:null, end:null, startH:10, endH:10 });
  const [locOpen, setLocOpen] = uSA(false);
  const [user, setUser] = uSA(null);

  // share tweak state with non-context consumers (CarImage, BookingScreen)
  window.__TW = { lang, carImages: tw.carImages, serviceFee: (tw.serviceFee||0)/100 };

  uEA(()=>{
    const r=document.documentElement;
    r.style.setProperty('--primary', tw.primaryColor);
    r.style.setProperty('--primary-hover', _mix(tw.primaryColor,0,0.18));
    r.style.setProperty('--primary-tint', _mix(tw.primaryColor,255,0.9));
  },[tw.primaryColor]);

  const dir = lang==='ar'?'rtl':'ltr';
  const top = stack[stack.length-1];
  const push = (v)=>setStack(s=>[...s,v]);
  const pop = ()=>setStack(s=>s.slice(0,-1));
  const toggleFav = (id)=>setFav(f=>f.includes(id)?f.filter(x=>x!==id):[...f,id]);
  const openCar = (car)=>push({s:'car',id:car.id});
  const openAgency = (coId)=>push({s:'agency',coId});
  const openBooking = (b)=>push({s:'bookingDetail',id:b.id});
  const cancelBooking = (id)=>{ setBookings(bs=>bs.map(b=>b.id===id?{...b,status:'cancelled'}:b)); pop(); };
  const submitReview = (id)=>{ setBookings(bs=>bs.map(b=>b.id===id?{...b,reviewed:true}:b)); pop(); };

  function overlay(){
    if(top.s==='agency') return <AgencyScreen coId={top.coId} onBack={pop} openCar={openCar} fav={fav} toggleFav={toggleFav} />;
    if(top.s==='car'){ const car=CARById[top.id]; return <CarScreen car={car} dt={dt} setDt={setDt} onBack={pop} onBook={()=>push({s:'booking',id:car.id})} openAgency={openAgency} fav={fav.includes(car.id)} toggleFav={toggleFav} />; }
    if(top.s==='booking'){ const car=CARById[top.id]; return <BookingScreen car={car} dt={dt} onBack={pop} onConfirm={(bk)=>{ setBookings(b=>[bk,...b]); setStack([{s:'confirm',bk}]); }} />; }
    if(top.s==='confirm') return <ConfirmScreen booking={top.bk} onChat={()=>push({s:'chat',co:top.bk.co,car:top.bk.car})} onHome={()=>{setStack([]);setTab('explore');}} onTrips={()=>{setStack([]);setTab('trips');}} />;
    if(top.s==='bookingDetail'){ const bk=bookings.find(b=>b.id===top.id); if(!bk) return null; return <BookingDetailScreen booking={bk} onBack={pop} onChat={()=>push({s:'chat',co:bk.co,car:bk.car})} onReview={()=>push({s:'review',id:bk.id})} onCancel={cancelBooking} openCar={openCar} />; }
    if(top.s==='chat') return <ChatScreen co={top.co} car={top.car} onBack={pop} />;
    if(top.s==='review'){ const bk=bookings.find(b=>b.id===top.id); if(!bk) return null; return <ReviewScreen booking={bk} onBack={pop} onSubmit={submitReview} />; }
    if(top.s==='auth') return <AuthScreen onBack={pop} onDone={(u)=>{ setUser(u); pop(); }} />;
  }
  function curTab(){
    if(tab==='explore') return <ExploreScreen country={country} city={city} onLocation={()=>setLocOpen(true)} lang={lang} setLang={setLang} filters={filters} setFilters={setFilters} openCar={openCar} openAgency={openAgency} fav={fav} toggleFav={toggleFav} />;
    if(tab==='trips') return <TripsScreen bookings={bookings} onExplore={()=>setTab('explore')} openBooking={openBooking} />;
    if(tab==='saved') return <SavedScreen fav={fav} onExplore={()=>setTab('explore')} openCar={openCar} toggleFav={toggleFav} />;
    if(tab==='account') return <AccountScreen lang={lang} setLang={setLang} user={user} onLogin={()=>push({s:'auth'})} onLogout={()=>setUser(null)} />;
  }

  return <LangContext.Provider value={{lang}}>
    <div dir={dir} style={{height:'100%',display:'flex',flexDirection:'column',background:'var(--bg)',color:'var(--text)',fontFamily:'var(--font)'}}>
      {stack.length?<div style={{flex:1,minHeight:0,display:'flex',flexDirection:'column',overflow:'auto'}}>{overlay()}</div>
        :<><div style={{flex:1,minHeight:0,overflow:'auto'}}>{curTab()}</div><BottomNav tab={tab} onTab={setTab} /></>}
      <LocationSheet open={locOpen} onClose={()=>setLocOpen(false)} country={country} city={city} onPick={(c,ci)=>{setCountry(c);setCity(ci);setLocOpen(false);}} />
    </div>
    <TweaksPanel title="Tweaks">
      <TweakSection label="الهوية البصرية" />
      <TweakColor label="اللون الأساسي" value={tw.primaryColor} options={['#2457D6','#0E9F9F','#15803D','#7C3AED','#EA6E2B']} onChange={v=>setTweak('primaryColor',v)} />
      <TweakRadio label="صور السيارات" value={tw.carImages} options={['صورة','أيقونة']} onChange={v=>setTweak('carImages',v)} />
      <TweakRadio label="اللغة الافتراضية" value={tw.lang} options={['عربي','English']} onChange={v=>setTweak('lang',v)} />
      <TweakSection label="الأعمال" />
      <TweakSlider label="رسوم الخدمة (عمولة المنصّة)" value={tw.serviceFee} min={0} max={15} step={1} unit="%" onChange={v=>setTweak('serviceFee',v)} />
    </TweaksPanel>
  </LangContext.Provider>;
}

function Root(){ return <AndroidDevice dark={false}><App /></AndroidDevice>; }
ReactDOM.createRoot(document.getElementById('root')).render(<Root />);
