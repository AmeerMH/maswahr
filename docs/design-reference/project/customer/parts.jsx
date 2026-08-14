/* ============================================================
   مشوار · Customer app — composite parts
   ============================================================ */
const MONTHS = {
  ar:['كانون الثاني','شباط','آذار','نيسان','أيار','حزيران','تموز','آب','أيلول','تشرين الأول','تشرين الثاني','كانون الأول'],
  en:['January','February','March','April','May','June','July','August','September','October','November','December'],
};
const WD = { ar:['أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'], en:['Su','Mo','Tu','We','Th','Fr','Sa'] };

function fmtDay(d, lang){ return d ? `${d.getDate()} ${MONTHS[lang][d.getMonth()]}` : '—'; }
function fmtTime(h){ const hh=String(h).padStart(2,'0'); return `${hh}:00`; }
function dayDiff(a,b){ return Math.round((b-a)/86400000); }
function durationHours(sd, sh, ed, eh){
  if(!sd||!ed) return 0;
  const s=new Date(sd); s.setHours(sh,0,0,0); const e=new Date(ed); e.setHours(eh,0,0,0);
  return Math.max(0,(e-s)/3600000);
}
function durLabel(hours, lang){
  if(hours<=0) return '—';
  if(hours<24){ const h=Math.round(hours); return lang==='ar'?`${h} ${h===1?'ساعة':'ساعات'}`:`${h} ${h===1?'hr':'hrs'}`; }
  const d=Math.round(hours/24); return lang==='ar'?`${d} ${d===1?'يوم':'أيام'}`:`${d} ${d===1?'day':'days'}`;
}

// ---------- Price tag ----------
function PriceTag({ price, cur, unit, size=20, strong=true }) {
  const { t, lang } = useI18n();
  return <span style={{display:'inline-flex',alignItems:'baseline',gap:4}}>
    <b style={{fontWeight:700,fontSize:size,color:strong?'var(--text)':'var(--text-2)',letterSpacing:'-0.01em'}}>{price}</b>
    <span style={{fontSize:size*0.62,color:'var(--text-3)',fontWeight:600}}>{curLabel(cur,lang)}</span>
    {unit&&<span style={{fontSize:size*0.6,color:'var(--text-3)'}}>/ {t(unit)}</span>}
  </span>;
}

// ---------- Section label ----------
function SectionLabel({ children, action, onAction }) {
  const { t } = useI18n();
  return <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',margin:'2px 0 12px'}}>
    <h3 style={{fontSize:17,fontWeight:700,margin:0}}>{children}</h3>
    {action&&<button onClick={onAction} style={{background:'none',border:'none',color:'var(--primary)',fontFamily:'inherit',fontSize:13,fontWeight:600,cursor:'pointer'}}>{action}</button>}
  </div>;
}

// ---------- Favorite heart ----------
function Fav({ on, onClick, size=18 }) {
  return <button onClick={(e)=>{e.stopPropagation();onClick();}} style={{width:size+16,height:size+16,borderRadius:999,border:'none',background:'rgba(255,255,255,0.92)',boxShadow:'0 1px 4px rgba(16,24,40,.12)',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>
    <Icon name="heart" size={size} color={on?'#E5484D':'var(--text-3)'} fill={on} />
  </button>;
}

// ---------- Car card (grid) ----------
function CarCard({ car, onClick, fav, onFav }) {
  const { t, L, lang } = useI18n();
  const co = CO[car.co]; const low = lowestRate(car.rates);
  return <div role="button" onClick={()=>onClick(car)} style={{textAlign:'start',border:'1px solid var(--border)',background:'var(--surface)',borderRadius:16,cursor:'pointer',width:'100%',overflow:'hidden',boxShadow:'0 1px 2px rgba(16,24,40,.04)'}}>
    <div style={{position:'relative'}}>
      <CarImage car={car} height={120} radius={0} />
      <div style={{position:'absolute',top:8,insetInlineStart:8}}><span style={{padding:'3px 9px',borderRadius:999,fontSize:10.5,fontWeight:600,background:'rgba(255,255,255,0.94)',color:'var(--text-2)'}}>{L(CATS.find(c=>c.id===car.cat))}</span></div>
      {onFav&&<div style={{position:'absolute',top:6,insetInlineEnd:6}}><Fav on={fav} onClick={onFav} size={16} /></div>}
      {!car.avail&&<div style={{position:'absolute',inset:0,background:'rgba(255,255,255,0.55)',display:'flex',alignItems:'center',justifyContent:'center'}}><span style={{padding:'4px 12px',borderRadius:999,background:'var(--text)',color:'#fff',fontSize:12,fontWeight:600}}>{t('booked')}</span></div>}
    </div>
    <div style={{padding:'11px 12px 13px'}}>
      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:6}}>
        <div style={{fontSize:14.5,fontWeight:700,lineHeight:1.25}}>{L(car.name)}</div>
        <Stars value={car.rating} size={12} />
      </div>
      <div style={{display:'flex',alignItems:'center',gap:10,margin:'8px 0 10px',color:'var(--text-3)'}}>
        <span style={{display:'inline-flex',alignItems:'center',gap:3,fontSize:11.5}}><Icon name="users" size={13} color="var(--text-3)" />{car.seats}</span>
        <span style={{display:'inline-flex',alignItems:'center',gap:3,fontSize:11.5}}><Icon name="gear" size={13} color="var(--text-3)" />{car.gear==='auto'?t('auto'):t('manual')}</span>
        <span style={{display:'inline-flex',alignItems:'center',gap:3,fontSize:11.5}}><Icon name={car.fuel==='electric'?'zap':'fuel'} size={13} color="var(--text-3)" />{t(car.fuel)}</span>
      </div>
      <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between'}}>
        <PriceTag price={low.price} cur={co.cur} unit={low.unit} size={16} />
        <span style={{fontSize:11,color:'var(--text-3)'}}>{L(co.name)}</span>
      </div>
    </div>
  </div>;
}

// ---------- Agency card ----------
function AgencyCard({ co, onClick }) {
  const { t, L } = useI18n();
  const cityName = [...CITIES.jordan,...CITIES.palestine].find(c=>c.id===co.city);
  return <button onClick={()=>onClick(co.id)} style={{display:'flex',alignItems:'center',gap:13,padding:14,width:'100%',textAlign:'start',background:'var(--surface)',border:'1px solid var(--border)',borderRadius:16,cursor:'pointer'}}>
    <CoAvatar co={co} size={52} />
    <div style={{flex:1,minWidth:0}}>
      <div style={{display:'flex',alignItems:'center',gap:5}}><span style={{fontSize:15,fontWeight:700}}>{L(co.name)}</span>{co.verified&&<Icon name="badge-check" size={15} color="var(--primary)" />}</div>
      <div style={{fontSize:12,color:'var(--text-3)',margin:'3px 0 7px',display:'flex',alignItems:'center',gap:4}}><Icon name="map-pin" size={12} color="var(--text-3)" />{L(cityName)}</div>
      <div style={{display:'flex',alignItems:'center',gap:12}}><Stars value={co.rating} size={12} count={co.reviews} /><span style={{fontSize:12,color:'var(--text-2)'}}>{CARS.filter(c=>c.co===co.id&&c.avail).length} {t('cars')}</span></div>
    </div>
    <Icon name="chevron-left" size={20} color="var(--text-3)" style={{transform:useI18n().dir==='ltr'?'rotate(180deg)':'none'}} />
  </button>;
}

// ---------- Date + time picker ----------
function DateTimePicker({ value, onChange }) {
  const { lang, t } = useI18n();
  const today = React.useMemo(()=>{const d=new Date();d.setHours(0,0,0,0);return d;},[]);
  const [view, setView] = React.useState(()=>new Date(today.getFullYear(),today.getMonth(),1));
  const { start, end, startH=10, endH=10 } = value;
  const y=view.getFullYear(), m=view.getMonth();
  const firstWd=new Date(y,m,1).getDay(), days=new Date(y,m+1,0).getDate();
  const cells=[]; for(let i=0;i<firstWd;i++)cells.push(null); for(let d=1;d<=days;d++)cells.push(new Date(y,m,d));
  const same=(a,b)=>a&&b&&a.toDateString()===b.toDateString();
  const inRange=(d)=>start&&end&&d>start&&d<end;
  function pick(d){ if(d<today)return; if(!start||(start&&end)){onChange({...value,start:d,end:null});return;} if(d<start){onChange({...value,start:d,end:null});return;} onChange({...value,end:d}); }
  const nb={width:34,height:34,borderRadius:9,background:'var(--bg)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'};
  const TimeSel=({val,onSet,label})=>(<div style={{flex:1}}><div style={{fontSize:11.5,color:'var(--text-3)',marginBottom:5}}>{label}</div><div style={{position:'relative'}}><select value={val} onChange={e=>onSet(+e.target.value)} style={{...inputS,padding:'9px 12px',appearance:'none',cursor:'pointer'}}>{Array.from({length:24},(_,h)=><option key={h} value={h}>{fmtTime(h)}</option>)}</select><Icon name="clock" size={14} color="var(--text-3)" style={{position:'absolute',insetInlineEnd:11,top:'50%',transform:'translateY(-50%)',pointerEvents:'none'}} /></div></div>);
  return <div>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:10}}>
      <button onClick={()=>setView(new Date(y,m+1,1))} style={nb}><Icon name="chevron-left" size={17} color="var(--text-2)" /></button>
      <div style={{fontSize:15,fontWeight:700}}>{MONTHS[lang][m]} {y}</div>
      <button onClick={()=>{const pv=new Date(y,m-1,1); if(pv>=new Date(today.getFullYear(),today.getMonth(),1))setView(pv);}} style={nb}><Icon name="chevron-right" size={17} color="var(--text-2)" /></button>
    </div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:2,marginBottom:5}}>{WD[lang].map((w,i)=><div key={i} style={{textAlign:'center',fontSize:10.5,color:'var(--text-3)',fontWeight:600}}>{w}</div>)}</div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:2}}>
      {cells.map((d,i)=>{ if(!d)return <div key={i} />; const past=d<today; const isS=same(d,start),isE=same(d,end),mid=inRange(d);
        return <button key={i} onClick={()=>pick(d)} disabled={past} style={{aspectRatio:'1',border:'none',cursor:past?'default':'pointer',fontSize:13,fontWeight:isS||isE?700:500,borderRadius:isS||isE?9:(mid?0:9),background:isS||isE?'var(--primary)':(mid?'var(--primary-tint)':'transparent'),color:past?'var(--text-3)':(isS||isE?'#fff':'var(--text)'),opacity:past?0.4:1}}>{d.getDate()}</button>;
      })}
    </div>
    <div style={{display:'flex',gap:12,marginTop:14}}>
      <TimeSel val={startH} onSet={h=>onChange({...value,startH:h})} label={t('pickup')} />
      <TimeSel val={endH} onSet={h=>onChange({...value,endH:h})} label={t('ret')} />
    </div>
  </div>;
}

// ---------- Spec tile ----------
function SpecTile({ icon, label, value }) {
  return <div style={{display:'flex',flexDirection:'column',gap:5,padding:12,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:12}}>
    <Icon name={icon} size={18} color="var(--text-3)" />
    <div style={{fontSize:11,color:'var(--text-3)'}}>{label}</div>
    <div style={{fontSize:13.5,fontWeight:700}}>{value}</div>
  </div>;
}

// ---------- Review ----------
function ReviewItem({ r }) {
  const { L } = useI18n();
  return <div style={{padding:'12px 0',borderBottom:'1px solid var(--border)'}}>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
      <div style={{display:'flex',alignItems:'center',gap:9}}>
        <div style={{width:32,height:32,borderRadius:999,background:'var(--primary-tint)',color:'var(--primary)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:13}}>{L(r.name).charAt(0)}</div>
        <div><div style={{fontSize:13.5,fontWeight:600}}>{L(r.name)}</div><div style={{fontSize:11,color:'var(--text-3)'}}>{L(r.when)}</div></div>
      </div>
      <div style={{display:'flex',gap:1}}>{Array.from({length:5},(_,i)=><Icon key={i} name="star" size={12} color={i<r.rating?'#F59E0B':'var(--border-strong)'} fill />)}</div>
    </div>
    <p style={{fontSize:13,color:'var(--text-2)',lineHeight:1.6,margin:'8px 0 0'}}>{L(r.text)}</p>
  </div>;
}

// ---------- Bottom nav ----------
function BottomNav({ tab, onTab }) {
  const { t } = useI18n();
  const items=[{id:'explore',icon:'compass'},{id:'trips',icon:'calendar-check'},{id:'saved',icon:'heart'},{id:'account',icon:'user'}];
  return <div style={{display:'flex',borderTop:'1px solid var(--border)',background:'var(--surface)',flexShrink:0}}>
    {items.map(it=>{const on=tab===it.id; return <button key={it.id} onClick={()=>onTab(it.id)} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:4,padding:'9px 0 11px',background:'none',border:'none',cursor:'pointer',color:on?'var(--primary)':'var(--text-3)'}}><Icon name={it.icon} size={22} sw={on?2.1:1.7} fill={on&&it.id==='saved'} />{<span style={{fontSize:11,fontWeight:on?700:500}}>{t(it.id)}</span>}</button>;})}
  </div>;
}

// ---------- Back header ----------
function BackHeader({ title, onBack, right }) {
  const { dir } = useI18n();
  return <div style={{display:'flex',alignItems:'center',gap:10,padding:'11px 14px',borderBottom:'1px solid var(--border)',background:'var(--surface)',position:'sticky',top:0,zIndex:5,flexShrink:0}}>
    <button onClick={onBack} style={{width:38,height:38,borderRadius:10,background:'var(--bg)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}><Icon name="arrow-right" size={19} color="var(--text)" style={{transform:dir==='ltr'?'rotate(180deg)':'none'}} /></button>
    <div style={{flex:1,fontSize:16,fontWeight:700,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{title}</div>
    {right}
  </div>;
}

// ---------- Stepper ----------
function Stepper({ value, onChange, min=0, max=9 }) {
  const b={width:30,height:30,borderRadius:8,border:'1px solid var(--border-strong)',background:'var(--surface)',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'};
  return <div style={{display:'inline-flex',alignItems:'center',gap:10}}>
    <button onClick={()=>onChange(Math.max(min,value-1))} style={{...b,opacity:value<=min?0.4:1}}><Icon name="minus" size={15} color="var(--text)" /></button>
    <span style={{minWidth:18,textAlign:'center',fontWeight:700,fontSize:14}}>{value}</span>
    <button onClick={()=>onChange(Math.min(max,value+1))} style={{...b,opacity:value>=max?0.4:1}}><Icon name="plus" size={15} color="var(--text)" /></button>
  </div>;
}

Object.assign(window, { MONTHS, WD, fmtDay, fmtTime, dayDiff, durationHours, durLabel, PriceTag, SectionLabel, Fav, CarCard, AgencyCard, DateTimePicker, SpecTile, ReviewItem, BottomNav, BackHeader, Stepper });
