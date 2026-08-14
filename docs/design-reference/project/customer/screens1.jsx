/* ============================================================
   مشوار · Customer — Explore, Filters, Agency
   ============================================================ */
const { useState: uS, useMemo: uM } = React;

const COUNTRIES = [{ v:'jordan' }, { v:'palestine' }];

// ---------- Location + top bar ----------
function TopBar({ country, city, onLocation, lang, setLang }) {
  const { t, L } = useI18n();
  const cityObj = [...CITIES.jordan,...CITIES.palestine].find(c=>c.id===city);
  return <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 16px 8px'}}>
    <button onClick={onLocation} style={{display:'flex',alignItems:'center',gap:7,background:'none',border:'none',cursor:'pointer',textAlign:'start',padding:0}}>
      <div style={{width:34,height:34,borderRadius:10,background:'var(--primary-tint)',display:'flex',alignItems:'center',justifyContent:'center'}}><Icon name="map-pin" size={18} color="var(--primary)" /></div>
      <div>
        <div style={{fontSize:10.5,color:'var(--text-3)',fontWeight:600}}>{t('city')}</div>
        <div style={{fontSize:13.5,fontWeight:700,display:'flex',alignItems:'center',gap:3}}>{cityObj?L(cityObj):t(country)} <Icon name="chevron-down" size={14} color="var(--text-2)" /></div>
      </div>
    </button>
    <div style={{display:'flex',alignItems:'center',gap:8}}>
      <button onClick={()=>setLang(lang==='ar'?'en':'ar')} style={{height:36,padding:'0 12px',borderRadius:999,border:'1px solid var(--border-strong)',background:'var(--surface)',cursor:'pointer',display:'flex',alignItems:'center',gap:6,fontWeight:700,fontSize:13,fontFamily:'inherit',color:'var(--text)'}}><Icon name="globe" size={16} color="var(--text-2)" />{lang==='ar'?'EN':'عربي'}</button>
    </div>
  </div>;
}

// ---------- Location sheet ----------
function LocationSheet({ open, onClose, country, city, onPick }) {
  const { t, L } = useI18n();
  const [c, setC] = uS(country);
  React.useEffect(()=>{ if(open) setC(country); },[open]);
  const cities = CITIES[c] || [];
  return <Sheet open={open} onClose={onClose} title={t('selectLocation')}>
    <div style={{fontSize:12.5,fontWeight:600,color:'var(--text-3)',marginBottom:9}}>{t('country')}</div>
    <div style={{display:'flex',gap:10,marginBottom:18}}>
      {COUNTRIES.map(o=>(<button key={o.v} onClick={()=>setC(o.v)} style={{flex:1,padding:'13px',borderRadius:12,cursor:'pointer',fontFamily:'inherit',fontSize:14,fontWeight:700,border:c===o.v?'1px solid var(--primary)':'1px solid var(--border-strong)',background:c===o.v?'var(--primary-tint)':'var(--surface)',color:c===o.v?'var(--primary)':'var(--text)'}}>{t(o.v)}</button>))}
    </div>
    <div style={{fontSize:12.5,fontWeight:600,color:'var(--text-3)',marginBottom:9}}>{t('city')}</div>
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:9}}>
      {cities.map(ci=>(<button key={ci.id} onClick={()=>onPick(c,ci.id)} style={{padding:'13px',borderRadius:12,cursor:'pointer',fontFamily:'inherit',fontSize:14,fontWeight:600,textAlign:'start',border:city===ci.id?'1px solid var(--primary)':'1px solid var(--border)',background:city===ci.id?'var(--primary-tint)':'var(--surface)',color:'var(--text)',display:'flex',alignItems:'center',gap:8}}><Icon name="map-pin" size={15} color="var(--text-3)" />{L(ci)}</button>))}
    </div>
  </Sheet>;
}

// ---------- Filters sheet ----------
const DEFAULT_FILTERS = { cats:[], gear:'any', fuel:'any', seats:0, pmax:0, sort:'rec' };
function FiltersSheet({ open, onClose, filters, setFilters, cur }) {
  const { t, lang } = useI18n();
  const [f, setF] = uS(filters);
  React.useEffect(()=>{ if(open) setF(filters); },[open]);
  const toggleCat=(id)=>setF(p=>({...p,cats:p.cats.includes(id)?p.cats.filter(x=>x!==id):[...p.cats,id]}));
  const gears=[{v:'any',l:t('any')},{v:'auto',l:t('auto')},{v:'manual',l:t('manual')}];
  const fuels=[{v:'any',l:t('any')},{v:'petrol',l:t('petrol')},{v:'hybrid',l:t('hybrid')},{v:'electric',l:t('electric')},{v:'diesel',l:t('diesel')}];
  const Row=({label,children})=>(<div style={{marginBottom:18}}><div style={{fontSize:13.5,fontWeight:700,marginBottom:10}}>{label}</div>{children}</div>);
  return <Sheet open={open} onClose={onClose} title={t('filters')}
    footer={<div style={{display:'flex',gap:10}}><Button variant="secondary" onClick={()=>setF(DEFAULT_FILTERS)} style={{flex:1}}>{t('reset')}</Button><Button onClick={()=>{setFilters(f);onClose();}} style={{flex:2}}>{t('apply')}</Button></div>}>
    <Row label={t('category')}><div style={{display:'flex',flexWrap:'wrap',gap:8}}>{CATS.map(c=><Chip key={c.id} active={f.cats.includes(c.id)} onClick={()=>toggleCat(c.id)}>{lang==='ar'?c.ar:c.en}</Chip>)}</div></Row>
    <Row label={`${t('priceRange')}${f.pmax?` · ${t('from')} ${curLabel(cur,lang)} 0 – ${f.pmax}`:''}`}>
      <input type="range" min="0" max="400" step="10" value={f.pmax||400} onChange={e=>setF(p=>({...p,pmax:+e.target.value===400?0:+e.target.value}))} style={{width:'100%',accentColor:'var(--primary)'}} />
      <div style={{display:'flex',justifyContent:'space-between',fontSize:11.5,color:'var(--text-3)'}}><span>0</span><span>{f.pmax?f.pmax:'400+'}</span></div>
    </Row>
    <Row label={t('transmission')}><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{gears.map(g=><Chip key={g.v} active={f.gear===g.v} onClick={()=>setF(p=>({...p,gear:g.v}))}>{g.l}</Chip>)}</div></Row>
    <Row label={t('fuel')}><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{fuels.map(g=><Chip key={g.v} active={f.fuel===g.v} onClick={()=>setF(p=>({...p,fuel:g.v}))}>{g.l}</Chip>)}</div></Row>
    <Row label={t('seats')}><div style={{display:'flex',gap:8}}>{[0,2,4,5,7].map(s=><Chip key={s} active={f.seats===s} onClick={()=>setF(p=>({...p,seats:s}))}>{s===0?t('any'):`${s}+`}</Chip>)}</div></Row>
  </Sheet>;
}
function SortSheet({ open, onClose, sort, setSort }) {
  const { t } = useI18n();
  const opts=[['rec','sortRec'],['priceLow','sortPriceLow'],['priceHigh','sortPriceHigh'],['rating','sortRating']];
  return <Sheet open={open} onClose={onClose} title={t('sort')}>
    {opts.map(([v,k])=>(<button key={v} onClick={()=>{setSort(v);onClose();}} style={{display:'flex',alignItems:'center',justifyContent:'space-between',width:'100%',padding:'14px 4px',background:'none',border:'none',borderBottom:'1px solid var(--border)',cursor:'pointer',fontFamily:'inherit',fontSize:14,color:'var(--text)',fontWeight:sort===v?700:500}}>{t(k)}{sort===v&&<Icon name="check" size={18} color="var(--primary)" />}</button>))}
  </Sheet>;
}

// ---------- apply filters ----------
function applyFilters(cars, filters, query, lang) {
  let r = cars.filter(c=>{
    if(filters.cats.length&&!filters.cats.includes(c.cat)) return false;
    if(filters.gear!=='any'&&c.gear!==filters.gear) return false;
    if(filters.fuel!=='any'&&c.fuel!==filters.fuel) return false;
    if(filters.seats&&c.seats<filters.seats) return false;
    if(filters.pmax){ const lr=lowestRate(c.rates); if(lr&&lr.unit==='perDay'&&lr.price>filters.pmax) return false; }
    if(query){ const q=query.trim().toLowerCase(); const co=CO[c.co]; if(!((c.name.ar+c.name.en).toLowerCase().includes(q)||c.en.toLowerCase().includes(q)||(co.name.ar+co.name.en).toLowerCase().includes(q))) return false; }
    return true;
  });
  const lr=(c)=>{const x=lowestRate(c.rates);return x?x.price:0;};
  if(filters.sort==='priceLow') r=[...r].sort((a,b)=>lr(a)-lr(b));
  else if(filters.sort==='priceHigh') r=[...r].sort((a,b)=>lr(b)-lr(a));
  else if(filters.sort==='rating') r=[...r].sort((a,b)=>b.rating-a.rating);
  return r;
}

// ---------- Explore ----------
function ExploreScreen({ country, city, onLocation, lang, setLang, filters, setFilters, openCar, openAgency, fav, toggleFav }) {
  const { t, L } = useI18n();
  const [query, setQuery] = uS('');
  const [mode, setMode] = uS('cars');
  const [quickCat, setQuickCat] = uS(null);
  const [fOpen, setFOpen] = uS(false);
  const [sOpen, setSOpen] = uS(false);

  const baseCars = uM(()=>CARS.filter(c=>CO[c.co].country===country),[country]);
  const eff = uM(()=>({...filters, cats: quickCat?[quickCat]:filters.cats}),[filters,quickCat]);
  const cars = applyFilters(baseCars, eff, query, lang);
  const agencies = COMPANIES.filter(c=>c.country===country && (!query || (L(c.name)).toLowerCase().includes(query.trim().toLowerCase())));
  const featured = uM(()=>baseCars.filter(c=>c.avail&&c.rating>=4.8).slice(0,6),[baseCars]);
  const activeFilterCount = filters.cats.length + (filters.gear!=='any'?1:0)+(filters.fuel!=='any'?1:0)+(filters.seats?1:0)+(filters.pmax?1:0);

  return <div style={{paddingBottom:18}}>
    <TopBar country={country} city={city} onLocation={onLocation} lang={lang} setLang={setLang} />
    <div style={{padding:'4px 16px 12px'}}>
      <h2 style={{fontSize:23,fontWeight:800,lineHeight:1.25,letterSpacing:'-0.01em'}}>{lang==='ar'?'استأجر سيارتك من أقرب معرض موثّق':'Rent from the nearest trusted agency'}</h2>
    </div>
    {/* search */}
    <div style={{padding:'0 16px 12px',display:'flex',gap:9}}>
      <div style={{flex:1,display:'flex',alignItems:'center',gap:9,padding:'11px 13px',background:'var(--surface)',border:'1px solid var(--border-strong)',borderRadius:12}}>
        <Icon name="search" size={18} color="var(--text-3)" />
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('search_ph')} style={{flex:1,border:'none',outline:'none',background:'none',fontFamily:'inherit',fontSize:14,color:'var(--text)'}} />
      </div>
      <button onClick={()=>setFOpen(true)} style={{position:'relative',width:46,borderRadius:12,border:'1px solid var(--border-strong)',background:'var(--surface)',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>
        <Icon name="sliders" size={19} color="var(--text)" />
        {activeFilterCount>0&&<span style={{position:'absolute',top:-6,insetInlineEnd:-6,minWidth:18,height:18,borderRadius:999,background:'var(--primary)',color:'#fff',fontSize:10.5,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center',border:'2px solid var(--bg)'}}>{activeFilterCount}</span>}
      </button>
    </div>
    {/* mode toggle */}
    <div style={{padding:'0 16px 12px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
      <Segmented options={[{v:'cars',l:t('cars')},{v:'agencies',l:t('agencies')}]} value={mode} onChange={setMode} />
      {mode==='cars'&&<button onClick={()=>setSOpen(true)} style={{display:'flex',alignItems:'center',gap:6,background:'none',border:'none',cursor:'pointer',color:'var(--text-2)',fontFamily:'inherit',fontSize:13,fontWeight:600}}><Icon name="sort" size={16} />{t('sort')}</button>}
    </div>

    {mode==='cars'?<>
      {/* category quick chips */}
      <div style={{display:'flex',gap:8,overflowX:'auto',padding:'0 16px 4px',scrollbarWidth:'none'}}>
        <Chip active={!quickCat} onClick={()=>setQuickCat(null)}>{t('any')}</Chip>
        {CATS.map(c=><Chip key={c.id} active={quickCat===c.id} onClick={()=>setQuickCat(quickCat===c.id?null:c.id)}>{lang==='ar'?c.ar:c.en}</Chip>)}
      </div>
      {/* featured rail */}
      {!query&&!quickCat&&activeFilterCount===0&&<>
        <div style={{padding:'18px 16px 0'}}><SectionLabel>{t('topRated')}</SectionLabel></div>
        <div style={{display:'flex',gap:12,overflowX:'auto',padding:'0 16px 4px',scrollbarWidth:'none'}}>
          {featured.map(c=><div key={c.id} style={{width:200,flexShrink:0}}><CarCard car={c} onClick={openCar} fav={fav.includes(c.id)} onFav={()=>toggleFav(c.id)} /></div>)}
        </div>
      </>}
      {/* all cars grid */}
      <div style={{padding:'18px 16px 0'}}><SectionLabel>{t('allCars')} <span style={{fontSize:13,color:'var(--text-3)',fontWeight:500}}>· {cars.length}</span></SectionLabel></div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,padding:'0 16px'}}>
        {cars.map(c=><CarCard key={c.id} car={c} onClick={openCar} fav={fav.includes(c.id)} onFav={()=>toggleFav(c.id)} />)}
      </div>
      {cars.length===0&&<div style={{textAlign:'center',padding:'40px',color:'var(--text-3)',fontSize:14}}>{lang==='ar'?'لا نتائج مطابقة':'No matching results'}</div>}
    </>:<>
      <div style={{padding:'8px 16px 0',display:'flex',flexDirection:'column',gap:12}}>
        {agencies.map(co=><AgencyCard key={co.id} co={co} onClick={openAgency} />)}
      </div>
    </>}

    <FiltersSheet open={fOpen} onClose={()=>setFOpen(false)} filters={filters} setFilters={setFilters} cur={country==='jordan'?'JOD':'ILS'} />
    <SortSheet open={sOpen} onClose={()=>setSOpen(false)} sort={filters.sort} setSort={s=>setFilters(p=>({...p,sort:s}))} />
  </div>;
}

// ---------- Agency page ----------
function AgencyScreen({ coId, onBack, openCar, fav, toggleFav }) {
  const { t, L, lang } = useI18n();
  const co = CO[coId];
  const fleet = CARS.filter(c=>c.co===coId);
  const [cat, setCat] = uS('all');
  const cats = uM(()=>['all',...new Set(fleet.map(c=>c.cat))],[coId]);
  const shown = cat==='all'?fleet:fleet.filter(c=>c.cat===cat);
  const cityObj=[...CITIES.jordan,...CITIES.palestine].find(c=>c.id===co.city);
  const reviews = REVIEWS.filter(r=>fleet.some(c=>c.id===r.car)).slice(0,3);
  return <div>
    <BackHeader title={L(co.name)} onBack={onBack} right={<button style={{width:38,height:38,borderRadius:10,background:'var(--bg)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}><Icon name="share" size={17} color="var(--text)" /></button>} />
    <div style={{padding:'18px 16px',borderBottom:'1px solid var(--border)'}}>
      <div style={{display:'flex',alignItems:'center',gap:14}}>
        <CoAvatar co={co} size={64} radius={16} />
        <div style={{flex:1}}>
          <div style={{display:'flex',alignItems:'center',gap:6}}><h3 style={{fontSize:19,fontWeight:800,margin:0}}>{L(co.name)}</h3>{co.verified&&<Icon name="badge-check" size={17} color="var(--primary)" />}</div>
          <div style={{fontSize:12.5,color:'var(--text-3)',marginTop:4,display:'flex',alignItems:'center',gap:4}}><Icon name="map-pin" size={13} color="var(--text-3)" />{L(cityObj)} · {t(co.country)}</div>
        </div>
      </div>
      <p style={{fontSize:13,color:'var(--text-2)',lineHeight:1.6,margin:'14px 0'}}>{L(co.about)}</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:9,marginBottom:14}}>
        <MiniStat icon="star" v={co.rating.toFixed(1)} l={`${co.reviews} ${t('review')}`} />
        <MiniStat icon="car-front" v={fleet.length} l={t('cars')} />
        <MiniStat icon="clock" v={`${co.response}`} l={`${t('responseTime')} ${t('min')}`} />
      </div>
      <div style={{display:'flex',gap:9}}>
        <Button variant="whatsapp" icon="whatsapp" full>{lang==='ar'?'واتساب':'WhatsApp'}</Button>
        <Button variant="secondary" icon="phone" style={{flex:1}}>{lang==='ar'?'اتصال':'Call'}</Button>
      </div>
    </div>
    <div style={{padding:'14px 16px 4px'}}><SectionLabel>{t('fleet')}</SectionLabel></div>
    <div style={{display:'flex',gap:8,overflowX:'auto',padding:'0 16px 4px',scrollbarWidth:'none'}}>
      {cats.map(c=><Chip key={c} active={cat===c} onClick={()=>setCat(c)}>{c==='all'?t('any'):L(CATS.find(x=>x.id===c))}</Chip>)}
    </div>
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,padding:'14px 16px'}}>
      {shown.map(c=><CarCard key={c.id} car={c} onClick={openCar} fav={fav.includes(c.id)} onFav={()=>toggleFav(c.id)} />)}
    </div>
    {reviews.length>0&&<div style={{padding:'4px 16px 24px'}}>
      <SectionLabel>{t('reviews')}</SectionLabel>
      <div>{reviews.map((r,i)=><ReviewItem key={i} r={r} />)}</div>
    </div>}
  </div>;
}
function MiniStat({ icon, v, l }) {
  return <div style={{padding:'11px 8px',background:'var(--surface)',border:'1px solid var(--border)',borderRadius:12,textAlign:'center'}}>
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:4,fontWeight:800,fontSize:18}}>{icon==='star'&&<Icon name="star" size={15} color="#F59E0B" fill />}{v}</div>
    <div style={{fontSize:10.5,color:'var(--text-3)',marginTop:3}}>{l}</div>
  </div>;
}

Object.assign(window, { COUNTRIES, DEFAULT_FILTERS, LocationSheet, FiltersSheet, applyFilters, ExploreScreen, AgencyScreen });
