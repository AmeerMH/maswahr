/* ============================================================
   مشوار · Customer — Car detail, Booking, Trips, Saved, Account
   ============================================================ */
const { useState: us2, useMemo: um2 } = React;

// ---------- Car detail ----------
function CarScreen({ car, dt, setDt, onBack, onBook, openAgency, fav, toggleFav }) {
  const { t, L, lang, dir } = useI18n();
  const co = CO[car.co];
  const [calOpen, setCalOpen] = us2(false);
  const hours = durationHours(dt.start, dt.startH, dt.end, dt.endH);
  const calc = hours>0 ? computePrice(car.rates, hours) : null;
  const low = lowestRate(car.rates);
  const carReviews = REVIEWS.filter(r=>r.car===car.id);
  return <div style={{display:'flex',flexDirection:'column',height:'100%'}}>
    <BackHeader title={L(car.name)} onBack={onBack} right={<div style={{display:'flex',gap:8}}><button onClick={()=>toggleFav(car.id)} style={ibtn}><Icon name="heart" size={18} color={fav?'#E5484D':'var(--text)'} fill={fav} /></button><button style={ibtn}><Icon name="share" size={17} color="var(--text)" /></button></div>} />
    <div style={{flex:1,overflow:'auto'}}>
      <div style={{padding:16}}><CarImage car={car} height={205} radius={16} big interactive /></div>
      <div style={{padding:'0 16px'}}>
        <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:12}}>
          <div>
            <div style={{display:'flex',alignItems:'center',gap:8}}><h2 style={{fontSize:21,fontWeight:800,margin:0}}>{L(car.name)}</h2><span style={{fontSize:13,color:'var(--text-3)'}}>{car.year}</span></div>
            <div style={{fontSize:12,color:'var(--text-3)',marginTop:3}}>{car.en} · {car.trips} {lang==='ar'?'رحلة':'trips'}</div>
          </div>
          {car.avail?<span style={{display:'inline-flex',alignItems:'center',gap:5,padding:'5px 10px',borderRadius:999,background:'var(--green-tint)',color:'var(--green)',fontSize:12,fontWeight:600,whiteSpace:'nowrap'}}><span style={{width:6,height:6,borderRadius:99,background:'var(--green)'}} />{t('availableNow')}</span>:<span style={{padding:'5px 10px',borderRadius:999,background:'var(--bg)',color:'var(--text-3)',fontSize:12,fontWeight:600}}>{t('booked')}</span>}
        </div>
        {/* agency row */}
        <button onClick={()=>openAgency(co.id)} style={{display:'flex',alignItems:'center',gap:10,width:'100%',textAlign:'start',marginTop:14,padding:12,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:12,cursor:'pointer'}}>
          <CoAvatar co={co} size={38} radius={10} />
          <div style={{flex:1}}><div style={{display:'flex',alignItems:'center',gap:5,fontSize:13.5,fontWeight:700}}>{L(co.name)}{co.verified&&<Icon name="badge-check" size={14} color="var(--primary)" />}</div><div style={{marginTop:2}}><Stars value={co.rating} size={11} count={co.reviews} /></div></div>
          <span style={{fontSize:12,color:'var(--primary)',fontWeight:600}}>{t('viewAgency')}</span>
        </button>
        {/* specs */}
        <div style={{marginTop:18}}><SectionLabel>{t('specs')}</SectionLabel></div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:9}}>
          <SpecTile icon="gear" label={t('transmission')} value={car.gear==='auto'?t('auto'):t('manual')} />
          <SpecTile icon="users" label={t('seats')} value={car.seats} />
          <SpecTile icon={car.fuel==='electric'?'zap':'fuel'} label={t('fuel')} value={t(car.fuel)} />
          <SpecTile icon="calendar" label={t('year')} value={car.year} />
          <SpecTile icon="gauge" label={t('kmLimit')} value={car.mile.unlimited?t('unlimited'):`${car.mile.day} ${t('kmDay')}`} />
          <SpecTile icon="car-front" label={t('category')} value={L(CATS.find(c=>c.id===car.cat))} />
        </div>
        {/* features */}
        <div style={{marginTop:18}}><SectionLabel>{t('features')}</SectionLabel></div>
        <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
          {car.feats.map(f=><span key={f} style={{display:'inline-flex',alignItems:'center',gap:6,padding:'7px 12px',borderRadius:10,background:'var(--surface)',border:'1px solid var(--border)',fontSize:12.5,fontWeight:600,color:'var(--text-2)'}}><Icon name={f==='ac'?'snowflake':f} size={14} color="var(--text-3)" />{L(FEAT_L[f])}</span>)}
        </div>
        {/* requirements */}
        <div style={{marginTop:18}}><SectionLabel>{t('requirements')}</SectionLabel></div>
        <div style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:12,padding:'4px 14px'}}>
          {['age21','validLicense','idProof','depositReq'].map((k,i)=><div key={k} style={{display:'flex',alignItems:'center',gap:10,padding:'11px 0',borderBottom:i<3?'1px solid var(--border)':'none'}}><Icon name="check-circle" size={17} color="var(--green)" /><span style={{fontSize:13.5,color:'var(--text-2)'}}>{t(k)}</span></div>)}
        </div>
        {/* dates */}
        <div style={{marginTop:18}}><SectionLabel>{t('pickReturn')}</SectionLabel></div>
        <button onClick={()=>setCalOpen(o=>!o)} style={{width:'100%',display:'flex',alignItems:'center',gap:12,padding:'13px 14px',background:'var(--surface)',border:calOpen?'1px solid var(--primary)':'1px solid var(--border-strong)',borderRadius:12,cursor:'pointer'}}>
          <Icon name="calendar" size={18} color="var(--primary)" />
          <div style={{flex:1,textAlign:'start'}}>{dt.start&&dt.end?<span style={{fontSize:13.5,fontWeight:600}}>{fmtDay(dt.start,lang)} {fmtTime(dt.startH)} → {fmtDay(dt.end,lang)} {fmtTime(dt.endH)}</span>:<span style={{fontSize:13.5,color:'var(--text-3)'}}>{t('selectDates')}</span>}</div>
          <Icon name="chevron-down" size={17} color="var(--text-3)" style={{transform:calOpen?'rotate(180deg)':'none',transition:'.2s'}} />
        </button>
        {calOpen&&<div style={{marginTop:12,padding:14,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:14}}><DateTimePicker value={dt} onChange={setDt} /></div>}
        {calc&&<div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginTop:12,padding:'12px 14px',background:'var(--primary-tint)',border:'1px solid #D5E1FB',borderRadius:12}}>
          <span style={{fontSize:13,color:'var(--text-2)'}}>{durLabel(hours,lang)}</span>
          <PriceTag price={calc.total} cur={co.cur} size={20} />
        </div>}
        {/* reviews */}
        {carReviews.length>0&&<><div style={{marginTop:18}}><SectionLabel>{t('reviews')}</SectionLabel></div><div>{carReviews.map((r,i)=><ReviewItem key={i} r={r} />)}</div></>}
        <div style={{height:14}} />
      </div>
    </div>
    {/* sticky */}
    <div style={{display:'flex',alignItems:'center',gap:14,padding:'12px 16px',borderTop:'1px solid var(--border)',background:'var(--surface)',flexShrink:0}}>
      <div><div style={{fontSize:11,color:'var(--text-3)'}}>{calc?t('total'):t('from')}</div><PriceTag price={calc?calc.total:low.price} cur={co.cur} unit={calc?null:low.unit} size={20} /></div>
      <Button size="lg" style={{flex:1}} disabled={!car.avail} onClick={()=>{ if(!calc){setCalOpen(true);} else onBook(); }}>{calc?t('book'):t('selectDates')}</Button>
    </div>
  </div>;
}
const ibtn={width:38,height:38,borderRadius:10,background:'var(--bg)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'};

// ---------- Booking ----------
function BookingScreen({ car, dt, onBack, onConfirm }) {
  const { t, L, lang } = useI18n();
  const co = CO[car.co];
  const hours = durationHours(dt.start, dt.startH, dt.end, dt.endH);
  const days = Math.max(1, Math.ceil(hours/24));
  const rental = (computePrice(car.rates, hours)||{total:0}).total;
  const [step, setStep] = us2('details');
  const [receive, setReceive] = us2('branch');
  const [qty, setQty] = us2({});
  const [name, setName] = us2(''); const [phone, setPhone] = us2('');
  const [docs, setDocs] = us2({ license:false, id:false });
  const [pay, setPay] = us2('card');

  const dayRate = (car.rates.day?.price)||rental;
  const deliveryFee = receive==='delivery' ? Math.round(dayRate*0.4) : 0;
  const extrasTotal = EXTRAS.reduce((s,e)=> s + (qty[e.id]||0)*e.price*(e.per==='day'?days:1), 0);
  const subtotal = rental + extrasTotal + deliveryFee;
  const serviceFee = Math.round(subtotal*((window.__TW&&window.__TW.serviceFee!=null)?window.__TW.serviceFee:SERVICE_FEE_RATE));
  const total = subtotal + serviceFee;
  const depositDue = Math.round(total*DEPOSIT_RATE);
  const cur = co.cur;
  const validDetails = name.trim() && phone.trim().length>=8 && docs.license;

  function confirm(){ onConfirm({ id:'MSH-'+Math.floor(10000+Math.random()*89999), car, co, dt, hours, days, receive, qty, name, phone, rental, extrasTotal, deliveryFee, serviceFee, total, depositDue, securityHold:car.deposit, pay, status: pay==='card'?'confirmed':'pending', created:Date.now() }); }

  const Line=({k,v,muted,strong})=>(<div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'6px 0'}}><span style={{fontSize:strong?15:13,color:muted?'var(--text-3)':'var(--text-2)',fontWeight:strong?700:400}}>{k}</span><span style={{fontSize:strong?16:13.5,fontWeight:strong?800:600,color:muted?'var(--green)':'var(--text)'}}>{v}</span></div>);

  return <div style={{display:'flex',flexDirection:'column',height:'100%'}}>
    <BackHeader title={t('bookingSummary')} onBack={()=> step==='pay'?setStep('details'):onBack()} />
    <div style={{flex:1,overflow:'auto',padding:16}}>
      {/* car summary */}
      <div style={{display:'flex',gap:12,padding:12,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:14}}>
        <div style={{width:92,flexShrink:0}}><CarImage car={car} height={62} radius={10} /></div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:14.5,fontWeight:700}}>{L(car.name)} <span style={{fontSize:12,color:'var(--text-3)'}}>{car.year}</span></div>
          <div style={{fontSize:12,color:'var(--text-3)',margin:'4px 0 7px'}}>{L(co.name)}</div>
          <div style={{fontSize:11.5,color:'var(--text-2)',fontWeight:600}}>{fmtDay(dt.start,lang)} {fmtTime(dt.startH)} → {fmtDay(dt.end,lang)} {fmtTime(dt.endH)} · {durLabel(hours,lang)}</div>
        </div>
      </div>

      {step==='details'?<>
        {/* receive */}
        <div style={{marginTop:18}}><SectionLabel>{t('howReceive')}</SectionLabel></div>
        <div style={{display:'flex',gap:9}}>
          <PickOpt active={receive==='branch'} onClick={()=>setReceive('branch')} icon="map-pin" title={t('fromBranch')} sub={t('free')} />
          <PickOpt active={receive==='delivery'} onClick={()=>setReceive('delivery')} icon="navigation" title={t('delivery')} sub={`+${deliveryFee||Math.round(dayRate*0.4)} ${curLabel(cur,lang)}`} />
        </div>
        {/* extras */}
        <div style={{marginTop:18}}><SectionLabel>{t('extras')}</SectionLabel></div>
        <div style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:14,padding:'4px 14px'}}>
          {EXTRAS.map((e,i)=><div key={e.id} style={{display:'flex',alignItems:'center',gap:12,padding:'12px 0',borderBottom:i<EXTRAS.length-1?'1px solid var(--border)':'none'}}>
            <div style={{width:34,height:34,borderRadius:9,background:'var(--bg)',display:'flex',alignItems:'center',justifyContent:'center'}}><Icon name={e.icon} size={17} color="var(--text-2)" /></div>
            <div style={{flex:1}}><div style={{fontSize:13.5,fontWeight:600}}>{L(e)}</div><div style={{fontSize:11.5,color:'var(--text-3)'}}>{e.price} {curLabel(cur,lang)} {e.per==='day'?t('perDay2'):t('perTrip')}</div></div>
            <Stepper value={qty[e.id]||0} onChange={v=>setQty(p=>({...p,[e.id]:v}))} max={e.id==='driver'||e.id==='insurance'?1:3} />
          </div>)}
        </div>
        {/* driver KYC */}
        <div style={{marginTop:18}}><SectionLabel>{t('driverInfo')}</SectionLabel></div>
        <FieldC label={t('fullName')} v={name} set={setName} ph={lang==='ar'?'مثال: محمد العلي':'e.g. Mohammad Ali'} />
        <FieldC label={t('phone')} v={phone} set={setPhone} ph="07 0000 0000" mono />
        <div style={{display:'flex',gap:10,marginTop:4}}>
          <DocUpload label={t('license')} on={docs.license} onClick={()=>setDocs(p=>({...p,license:!p.license}))} req />
          <DocUpload label={t('idCard')} on={docs.id} onClick={()=>setDocs(p=>({...p,id:!p.id}))} />
        </div>
        <div style={{height:12}} />
      </>:<>
        {/* payment method */}
        <div style={{marginTop:18}}><SectionLabel>{t('payMethod')}</SectionLabel></div>
        <div style={{display:'flex',flexDirection:'column',gap:9}}>
          <PayOpt active={pay==='card'} onClick={()=>setPay('card')} icon="credit-card" title={t('card')} sub={lang==='ar'?'ادفع العربون الآن بأمان':'Pay the deposit securely now'} />
          <PayOpt active={pay==='cash'} onClick={()=>setPay('cash')} icon="phone" title={t('cash')} sub={lang==='ar'?'يؤكّد المعرض الطلب أولًا':'Agency confirms your request first'} />
        </div>
        {pay==='card'&&<div style={{marginTop:12,padding:14,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:14,display:'flex',flexDirection:'column',gap:10}}>
          <div style={{position:'relative'}}><input placeholder="0000 0000 0000 0000" style={{...inputS,paddingInlineStart:42}} dir="ltr" /><Icon name="credit-card" size={17} color="var(--text-3)" style={{position:'absolute',insetInlineStart:13,top:'50%',transform:'translateY(-50%)'}} /></div>
          <div style={{display:'flex',gap:10}}><input placeholder="MM/YY" style={{...inputS}} dir="ltr" /><input placeholder="CVV" style={{...inputS}} dir="ltr" /></div>
          <div style={{display:'flex',alignItems:'center',gap:6,fontSize:11.5,color:'var(--text-3)'}}><Icon name="lock" size={13} />{lang==='ar'?'دفع آمن ومشفّر':'Secure encrypted payment'}</div>
        </div>}
        {/* price breakdown */}
        <div style={{marginTop:18}}><SectionLabel>{t('priceDetails')}</SectionLabel></div>
        <div style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:14,padding:14}}>
          <Line k={`${t('rental')} · ${durLabel(hours,lang)}`} v={`${rental} ${curLabel(cur,lang)}`} />
          {extrasTotal>0&&<Line k={t('extras')} v={`${extrasTotal} ${curLabel(cur,lang)}`} />}
          {deliveryFee>0&&<Line k={t('deliveryFee')} v={`${deliveryFee} ${curLabel(cur,lang)}`} />}
          <Line k={t('insurance')} v={t('included')} muted />
          <Line k={t('serviceFee')} v={`${serviceFee} ${curLabel(cur,lang)}`} />
          <div style={{height:1,background:'var(--border)',margin:'8px 0'}} />
          <Line k={t('total')} v={`${total} ${curLabel(cur,lang)}`} strong />
          <div style={{height:1,background:'var(--border)',margin:'8px 0'}} />
          <Line k={`${t('deposit')} (${t('dueNow')})`} v={`${depositDue} ${curLabel(cur,lang)}`} />
          <Line k={t('restOnPickup')} v={`${total-depositDue} ${curLabel(cur,lang)}`} muted />
          <div style={{display:'flex',alignItems:'center',gap:6,marginTop:10,fontSize:11.5,color:'var(--text-3)'}}><Icon name="shield-check" size={14} color="var(--green)" />{t('refundable')}: {car.deposit} {curLabel(cur,lang)}</div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:6,justifyContent:'center',marginTop:12,fontSize:12,color:'var(--text-3)'}}><Icon name="check-circle" size={14} color="var(--green)" />{t('freeCancel')}</div>
        <div style={{height:12}} />
      </>}
    </div>
    {/* footer */}
    <div style={{padding:'12px 16px',borderTop:'1px solid var(--border)',background:'var(--surface)',flexShrink:0}}>
      {step==='details'?<>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:10}}><span style={{fontSize:13,color:'var(--text-3)'}}>{t('total')}</span><PriceTag price={total} cur={cur} size={20} /></div>
        <Button size="lg" full disabled={!validDetails} onClick={()=>setStep('pay')}>{t('continue')}</Button>
      </>:<>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:10}}><span style={{fontSize:13,color:'var(--text-3)'}}>{t('dueNow')}</span><PriceTag price={pay==='card'?depositDue:0} cur={cur} size={20} /></div>
        <Button size="lg" full icon={pay==='card'?'lock':'whatsapp'} onClick={confirm}>{pay==='card'?t('payDeposit'):t('book')}</Button>
      </>}
    </div>
  </div>;
}
function PickOpt({ active, onClick, icon, title, sub }) {
  return <button onClick={onClick} style={{flex:1,textAlign:'start',padding:14,borderRadius:12,cursor:'pointer',background:active?'var(--primary-tint)':'var(--surface)',border:active?'1px solid var(--primary)':'1px solid var(--border)'}}>
    <Icon name={icon} size={19} color={active?'var(--primary)':'var(--text-3)'} />
    <div style={{fontSize:14,fontWeight:700,marginTop:9}}>{title}</div><div style={{fontSize:11.5,color:'var(--text-3)',marginTop:3}}>{sub}</div>
  </button>;
}
function PayOpt({ active, onClick, icon, title, sub }) {
  return <button onClick={onClick} style={{display:'flex',alignItems:'center',gap:12,width:'100%',textAlign:'start',padding:14,borderRadius:12,cursor:'pointer',background:active?'var(--primary-tint)':'var(--surface)',border:active?'1px solid var(--primary)':'1px solid var(--border)'}}>
    <div style={{width:38,height:38,borderRadius:10,background:'var(--surface)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center'}}><Icon name={icon} size={18} color={active?'var(--primary)':'var(--text-2)'} fill={icon==='whatsapp'} /></div>
    <div style={{flex:1}}><div style={{fontSize:14,fontWeight:700}}>{title}</div><div style={{fontSize:11.5,color:'var(--text-3)',marginTop:2}}>{sub}</div></div>
    <div style={{width:20,height:20,borderRadius:999,border:active?'6px solid var(--primary)':'2px solid var(--border-strong)'}} />
  </button>;
}
function FieldC({ label, v, set, ph, mono }) {
  return <div style={{marginBottom:11}}><label style={{fontSize:12.5,fontWeight:600,color:'var(--text-2)',display:'block',marginBottom:6}}>{label}</label><input value={v} onChange={e=>set(e.target.value)} placeholder={ph} dir={mono?'ltr':undefined} style={{...inputS,fontFamily:mono?'ui-monospace,monospace':'inherit'}} /></div>;
}
function DocUpload({ label, on, onClick, req }) {
  const { t } = useI18n();
  return <button onClick={onClick} style={{flex:1,padding:'14px 12px',borderRadius:12,cursor:'pointer',textAlign:'center',border:on?'1px solid var(--green)':'1.5px dashed var(--border-strong)',background:on?'var(--green-tint)':'var(--bg)'}}>
    <Icon name={on?'check-circle':'upload'} size={20} color={on?'var(--green)':'var(--text-3)'} style={{margin:'0 auto'}} />
    <div style={{fontSize:12.5,fontWeight:600,marginTop:7,color:on?'var(--green)':'var(--text)'}}>{on?t('uploaded'):label}{req&&!on&&<span style={{color:'var(--red)'}}> *</span>}</div>
    {!on&&<div style={{fontSize:10.5,color:'var(--text-3)',marginTop:2}}>{t('uploadDoc')}</div>}
  </button>;
}

// ---------- Confirm ----------
function ConfirmScreen({ booking, onHome, onTrips, onChat }) {
  const { t, L, lang } = useI18n();
  const { car, co, cur } = { car:booking.car, co:booking.co, cur:booking.co.cur };
  return <div style={{display:'flex',flexDirection:'column',height:'100%'}}>
    <div style={{flex:1,overflow:'auto',padding:'40px 20px 20px',display:'flex',flexDirection:'column',alignItems:'center',textAlign:'center'}}>
      <div style={{width:78,height:78,borderRadius:999,background:'var(--green)',display:'flex',alignItems:'center',justifyContent:'center'}}><Icon name="check" size={40} color="#fff" sw={2.6} /></div>
      <h2 style={{fontSize:23,fontWeight:800,marginTop:20}}>{t('done')}</h2>
      <p style={{fontSize:14,color:'var(--text-2)',lineHeight:1.6,marginTop:8,maxWidth:300}}>{t('doneMsg')}</p>
      <div style={{marginTop:14,padding:'8px 16px',background:'var(--bg)',border:'1px solid var(--border)',borderRadius:999,fontSize:14,fontWeight:700,fontFamily:'ui-monospace,monospace',letterSpacing:'0.04em'}}>{booking.id}</div>
      <div style={{width:'100%',marginTop:24,padding:16,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:16,textAlign:'start'}}>
        <div style={{display:'flex',gap:12}}>
          <div style={{width:88,flexShrink:0}}><CarImage car={car} height={58} radius={10} /></div>
          <div style={{flex:1}}><div style={{fontSize:14,fontWeight:700}}>{L(car.name)} {car.year}</div><div style={{fontSize:12,color:'var(--text-2)',fontWeight:600,marginTop:6}}>{fmtDay(booking.dt.start,lang)} → {fmtDay(booking.dt.end,lang)}</div><div style={{fontSize:11.5,color:'var(--text-3)',marginTop:3}}>{L(co.name)}</div></div>
        </div>
        <div style={{height:1,background:'var(--border)',margin:'12px 0'}} />
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}><span style={{fontSize:13,color:'var(--text-3)'}}>{booking.pay==='card'?t('dueNow'):t('total')}</span><PriceTag price={booking.pay==='card'?booking.depositDue:booking.total} cur={cur} size={20} /></div>
      </div>
    </div>
    <div style={{padding:'12px 16px',borderTop:'1px solid var(--border)',display:'flex',flexDirection:'column',gap:9,background:'var(--surface)',flexShrink:0}}>
      <Button variant="whatsapp" icon="whatsapp" full onClick={onChat}>{t('chat')}</Button>
      <div style={{display:'flex',gap:9}}><Button variant="secondary" style={{flex:1}} onClick={onTrips}>{t('viewTrips')}</Button><Button variant="ghost" style={{flex:1}} onClick={onHome}>{t('backHome')}</Button></div>
    </div>
  </div>;
}

// ---------- Trips ----------
const TSTAT={ pending:{k:'st_pending',c:'#B45309',bg:'var(--amber-tint)'}, confirmed:{k:'st_confirmed',c:'var(--primary)',bg:'var(--primary-tint)'}, active:{k:'st_active',c:'var(--green)',bg:'var(--green-tint)'}, done:{k:'st_done',c:'var(--text-3)',bg:'var(--bg)'}, cancelled:{k:'st_cancelled',c:'var(--red)',bg:'var(--red-tint)'} };
function TripsScreen({ bookings, onExplore, openBooking }) {
  const { t, L, lang } = useI18n();
  const [tab, setTab] = us2('upcoming');
  const filt = bookings.filter(b=> tab==='upcoming'?['pending','confirmed'].includes(b.status): tab==='active'?b.status==='active': ['done','cancelled'].includes(b.status));
  return <div style={{display:'flex',flexDirection:'column',height:'100%'}}>
    <div style={{padding:'16px 16px 12px',flexShrink:0}}><h1 style={{fontSize:22,fontWeight:800,margin:'0 0 14px'}}>{t('trips')}</h1>
      <Segmented options={[{v:'upcoming',l:t('upcoming')},{v:'active',l:t('active')},{v:'past',l:t('past')}]} value={tab} onChange={setTab} />
    </div>
    <div style={{flex:1,overflow:'auto',padding:'4px 16px 16px'}}>
      {filt.length?<div style={{display:'flex',flexDirection:'column',gap:12}}>{filt.map((b,i)=>{const s=TSTAT[b.status];return <div key={i} onClick={()=>openBooking(b)} style={{padding:14,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:14,cursor:'pointer'}}>
        <div style={{display:'flex',gap:12}}>
          <div style={{width:92,flexShrink:0}}><CarImage car={b.car} height={62} radius={10} /></div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}}><span style={{fontSize:14,fontWeight:700}}>{L(b.car.name)}</span><span style={{padding:'3px 9px',borderRadius:999,fontSize:10.5,fontWeight:700,color:s.c,background:s.bg}}>{t(s.k)}</span></div>
            <div style={{fontSize:12,color:'var(--text-3)',margin:'5px 0'}}>{L(b.co.name)}</div>
            <div style={{fontSize:12,color:'var(--text-2)',fontWeight:600}}>{fmtDay(b.dt.start,lang)} → {fmtDay(b.dt.end,lang)}</div>
          </div>
        </div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginTop:12,paddingTop:12,borderTop:'1px solid var(--border)'}}><span style={{fontFamily:'ui-monospace,monospace',fontSize:12,color:'var(--text-3)'}}>{b.id}</span><PriceTag price={b.total} cur={b.co.cur} size={16} /></div>
      </div>;})}</div>:<EmptyState icon="calendar-check" text={t('noTrips')} action={t('startExplore')} onAction={onExplore} />}
    </div>
  </div>;
}

// ---------- Saved ----------
function SavedScreen({ fav, onExplore, openCar, toggleFav }) {
  const { t } = useI18n();
  const cars = CARS.filter(c=>fav.includes(c.id));
  return <div style={{display:'flex',flexDirection:'column',height:'100%'}}>
    <div style={{padding:'16px',flexShrink:0}}><h1 style={{fontSize:22,fontWeight:800,margin:0}}>{t('saved')}</h1></div>
    <div style={{flex:1,overflow:'auto',padding:'0 16px 16px'}}>
      {cars.length?<div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>{cars.map(c=><CarCard key={c.id} car={c} onClick={openCar} fav onFav={()=>toggleFav(c.id)} />)}</div>:<EmptyState icon="heart" text={t('noSaved')} action={t('startExplore')} onAction={onExplore} />}
    </div>
  </div>;
}

// ---------- Account ----------
function AccountScreen({ lang, setLang, user, onLogin, onLogout }) {
  const { t } = useI18n();
  const rows=[['documents','upload'],['paymentMethods','credit-card'],['rewards','gift'],['help','info']];
  return <div style={{display:'flex',flexDirection:'column',height:'100%'}}>
    <div style={{flex:1,overflow:'auto',padding:16}}>
      <h1 style={{fontSize:22,fontWeight:800,margin:'0 0 18px'}}>{t('account')}</h1>
      {user?<div style={{display:'flex',alignItems:'center',gap:14,marginBottom:18}}>
        <div style={{width:56,height:56,borderRadius:999,background:'var(--primary)',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:22}}>{user.name.charAt(0)}</div>
        <div style={{flex:1}}><div style={{fontSize:17,fontWeight:700}}>{user.name}</div><div style={{fontSize:13,color:'var(--text-3)',direction:'ltr',textAlign:'start'}}>{user.phone}</div></div>
        <span style={{display:'inline-flex',alignItems:'center',gap:4,fontSize:11.5,fontWeight:700,color:'var(--green)',background:'var(--green-tint)',padding:'4px 10px',borderRadius:999}}><Icon name="badge-check" size={13} color="var(--green)" />{lang==='ar'?'موثّق':'Verified'}</span>
      </div>:<div style={{display:'flex',alignItems:'center',gap:14,marginBottom:18,padding:14,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:16}}>
        <div style={{width:50,height:50,borderRadius:999,background:'var(--bg)',color:'var(--text-3)',display:'flex',alignItems:'center',justifyContent:'center'}}><Icon name="user" size={24} color="var(--text-3)" /></div>
        <div style={{flex:1}}><div style={{fontSize:15,fontWeight:700}}>{lang==='ar'?'زائر':'Guest'}</div><div style={{fontSize:12.5,color:'var(--text-3)'}}>{lang==='ar'?'سجّل الدخول لحفظ حجوزاتك':'Sign in to save your trips'}</div></div>
        <Button size="sm" icon="log-in" onClick={onLogin}>{lang==='ar'?'دخول':'Sign in'}</Button>
      </div>}
      {/* rewards card */}
      <div style={{padding:16,borderRadius:16,background:'linear-gradient(135deg,var(--primary),#1C49B8)',color:'#fff',marginBottom:18}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}><div style={{display:'flex',alignItems:'center',gap:8}}><Icon name="gift" size={18} color="#fff" /><span style={{fontSize:13,fontWeight:600,opacity:.9}}>{t('rewards')}</span></div><span style={{fontSize:20,fontWeight:800}}>240</span></div>
        <div style={{fontSize:12,opacity:.85,marginTop:6}}>{lang==='ar'?'اجمع نقاطًا مع كل حجز واستبدلها بخصومات':'Earn points on every booking and redeem for discounts'}</div>
      </div>
      {/* language + currency */}
      <div style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:14,overflow:'hidden',marginBottom:14}}>
        <div style={{display:'flex',alignItems:'center',gap:12,padding:14,borderBottom:'1px solid var(--border)'}}>
          <Icon name="globe" size={19} color="var(--text-3)" /><span style={{flex:1,fontSize:14,fontWeight:600}}>{t('language')}</span>
          <Segmented size="sm" options={[{v:'ar',l:'عربي'},{v:'en',l:'EN'}]} value={lang} onChange={setLang} />
        </div>
        <div style={{display:'flex',alignItems:'center',gap:12,padding:14}}>
          <Icon name="credit-card" size={19} color="var(--text-3)" /><span style={{flex:1,fontSize:14,fontWeight:600}}>{t('currency')}</span>
          <span style={{fontSize:13,color:'var(--text-3)',fontWeight:600}}>{lang==='ar'?'حسب المعرض':'By agency'}</span>
        </div>
      </div>
      <div style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:14,overflow:'hidden'}}>
        {rows.map(([k,ic],i)=><button key={k} style={{display:'flex',alignItems:'center',gap:12,width:'100%',textAlign:'start',padding:14,background:'none',border:'none',borderBottom:i<rows.length-1?'1px solid var(--border)':'none',cursor:'pointer',color:'var(--text)'}}><Icon name={ic} size={19} color="var(--text-3)" /><span style={{flex:1,fontSize:14}}>{t(k)}</span><Icon name="chevron-left" size={18} color="var(--text-3)" style={{transform:useI18n().dir==='ltr'?'rotate(180deg)':'none'}} /></button>)}
      </div>
      <div style={{textAlign:'center',marginTop:20,fontSize:11.5,color:'var(--text-3)'}}>{t('appName')} · v1.0</div>
      {user&&<button onClick={onLogout} style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,width:'100%',marginTop:14,padding:13,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:14,cursor:'pointer',color:'var(--red)',fontFamily:'inherit',fontSize:14,fontWeight:600}}><Icon name="logout" size={18} color="var(--red)" />{t('logout')}</button>}
    </div>
  </div>;
}
function EmptyState({ icon, text, action, onAction }) {
  return <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:14,padding:'70px 20px',textAlign:'center'}}>
    <div style={{width:56,height:56,borderRadius:16,background:'var(--surface)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center'}}><Icon name={icon} size={26} color="var(--text-3)" /></div>
    <div style={{fontSize:14,color:'var(--text-3)'}}>{text}</div>
    <Button variant="secondary" onClick={onAction}>{action}</Button>
  </div>;
}

Object.assign(window, { CarScreen, BookingScreen, ConfirmScreen, TripsScreen, SavedScreen, AccountScreen });
