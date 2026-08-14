/* ============================================================
   مشوار · Customer app — UI kit (light, bilingual)
   ============================================================ */
const LangContext = React.createContext({ lang: 'ar' });
function useI18n() {
  const { lang } = React.useContext(LangContext);
  return {
    lang,
    t: (k) => (STR[k] ? STR[k][lang] : k),
    L: (o) => (o ? (o[lang] != null ? o[lang] : (o.ar || o.en)) : ''),
    dir: lang === 'ar' ? 'rtl' : 'ltr',
  };
}
function curLabel(cur, lang) { return cur === 'ILS' ? '₪' : (lang === 'en' ? 'JOD' : 'د.أ'); }

// ---------- Icons ----------
const PI = {
  'car-front':<><path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.6 5H8.4a2 2 0 0 0-1.9 1.3L5 10 3 8"/><path d="M7 14h.01"/><path d="M17 14h.01"/><rect width="18" height="8" x="3" y="10" rx="2"/><path d="M5 18v2"/><path d="M19 18v2"/></>,
  'search':<><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></>,
  'sliders':<><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></>,
  'sort':<><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/></>,
  'map-pin':<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
  'navigation':<polygon points="3 11 22 2 13 21 11 13 3 11"/>,
  'badge-check':<><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></>,
  'users':<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
  'user':<><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
  'fuel':<><line x1="3" x2="15" y1="22" y2="22"/><line x1="4" x2="14" y1="9" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2 2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/></>,
  'gear':<><path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/></>,
  'zap':<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>,
  'snowflake':<><line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></>,
  'bluetooth':<path d="m7 7 10 10-5 5V2l5 5L7 17"/>,
  'camera':<><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></>,
  'cruise':<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
  'usb':<><circle cx="10" cy="7" r="1"/><circle cx="4" cy="20" r="1"/><path d="M4.7 19.3 19 5"/><path d="m21 3-3 1 2 2 1-3z"/><path d="M9.26 7.68 5 12l2 5"/><path d="m10 14 5 2 3.5-3.5"/><path d="m18 12 1-1 1 1-1 1z"/></>,
  'sunroof':<><rect width="18" height="14" x="3" y="6" rx="2"/><path d="M3 12h18"/></>,
  'applecarplay':<><rect width="18" height="14" x="3" y="5" rx="2"/><path d="M7 19h10"/></>,
  'keyless':<><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></>,
  'baby':<><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M17 6.3A9 9 0 0 1 20.8 12 2 2 0 0 1 21 14a9 9 0 0 1-18 0 2 2 0 0 1 .2-2A9 9 0 0 1 7 6.3"/></>,
  'wifi':<><path d="M5 13a10 10 0 0 1 14 0"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.82a15 15 0 0 1 20 0"/><line x1="12" x2="12.01" y1="20" y2="20"/></>,
  'shield':<><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></>,
  'shield-check':<><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></>,
  'calendar':<><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></>,
  'clock':<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
  'phone':<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/>,
  'message':<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>,
  'heart':<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.49 4.04 3 5.5l7 7Z"/>,
  'chevron-left':<path d="m15 18-6-6 6-6"/>, 'chevron-right':<path d="m9 18 6-6-6-6"/>, 'chevron-down':<path d="m6 9 6 6 6-6"/>,
  'arrow-right':<><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>, 'arrow-left':<><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></>,
  'x':<><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>, 'plus':<><path d="M5 12h14"/><path d="M12 5v14"/></>, 'minus':<path d="M5 12h14"/>,
  'check':<path d="M20 6 9 17l-5-5"/>, 'check-circle':<><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></>,
  'globe':<><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></>,
  'credit-card':<><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></>,
  'upload':<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></>,
  'gift':<><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8"/><path d="M16.5 8a2.5 2.5 0 0 0 0-5C13 3 12 8 12 8"/></>,
  'info':<><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></>,
  'share':<><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></>,
  'lock':<><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>,
  'gauge':<><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></>,
  'logout':<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></>,
  'compass':<><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></>,
  'calendar-check':<><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></>,
  'settings':<><circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></>,
  'send':<><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></>,
  'pencil':<><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.874a2 2 0 0 1 .506-.852z"/></>,
  'file-text':<><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></>,
  'message-square':<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>,
  'alert-circle':<><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></>,
  'refresh':<><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></>,
  'mail':<><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></>,
  'apple':<><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/></>,
  'log-in':<><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></>,
  'key':<><path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/></>,
  'x-circle':<><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></>,
};
const PI_FILL = {
  'star':<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
  'heart':<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.49 4.04 3 5.5l7 7Z"/>,
  'whatsapp':<path d="M17.6 6.32A8.07 8.07 0 0 0 12 4a8 8 0 0 0-6.9 12l-1.1 4 4.12-1.08A8 8 0 1 0 17.6 6.32zM12 18.5a6.45 6.45 0 0 1-3.3-.9l-.24-.14-2.45.64.66-2.39-.16-.25A6.5 6.5 0 1 1 12 18.5zm3.6-4.87c-.2-.1-1.17-.58-1.35-.64s-.31-.1-.44.1-.5.63-.62.76-.23.15-.43.05a5.3 5.3 0 0 1-1.56-.96 5.85 5.85 0 0 1-1.08-1.35c-.11-.2 0-.3.09-.4l.3-.35a1.36 1.36 0 0 0 .2-.33.37.37 0 0 0 0-.35c0-.1-.44-1.06-.6-1.45s-.32-.33-.44-.33h-.38a.72.72 0 0 0-.52.24 2.2 2.2 0 0 0-.68 1.63 3.83 3.83 0 0 0 .8 2.03 8.74 8.74 0 0 0 3.35 2.96c.47.2.83.32 1.11.41.47.15.9.13 1.23.08.38-.06 1.17-.48 1.33-.94s.17-.86.12-.94-.18-.13-.38-.23z"/>,
};
function Icon({ name, size = 20, color = 'currentColor', sw = 1.7, fill, style }) {
  if (fill && PI_FILL[name]) return <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ flexShrink: 0, ...style }}>{PI_FILL[name]}</svg>;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>{PI[name] || PI_FILL[name] || null}</svg>;
}

// ---------- Button ----------
function Button({ variant='primary', children, onClick, icon, iconRight, size='md', full, style, disabled }) {
  const sz = { sm:{p:'8px 13px',f:13,i:16}, md:{p:'11px 16px',f:14.5,i:18}, lg:{p:'14px 18px',f:15.5,i:19} }[size];
  const v = {
    primary:{background:'var(--primary)',color:'#fff',border:'1px solid var(--primary)'},
    secondary:{background:'var(--surface)',color:'var(--text)',border:'1px solid var(--border-strong)'},
    ghost:{background:'transparent',color:'var(--text-2)',border:'1px solid transparent'},
    whatsapp:{background:'#25D366',color:'#06351A',border:'1px solid #25D366'},
    dark:{background:'var(--text)',color:'#fff',border:'1px solid var(--text)'},
  }[variant];
  return <button onClick={onClick} disabled={disabled} className={'cbtn cbtn-'+variant} style={{display:'inline-flex',alignItems:'center',justifyContent:'center',gap:8,cursor:disabled?'default':'pointer',padding:sz.p,fontSize:sz.f,fontWeight:600,borderRadius:11,fontFamily:'inherit',width:full?'100%':undefined,opacity:disabled?0.5:1,whiteSpace:'nowrap',transition:'all .14s ease',...v,...style}}>
    {icon&&<Icon name={icon} size={sz.i} fill={icon==='whatsapp'} />}{children}{iconRight&&<Icon name={iconRight} size={sz.i} />}
  </button>;
}

// ---------- Chip ----------
function Chip({ active, children, onClick, icon }) {
  return <button onClick={onClick} style={{display:'inline-flex',alignItems:'center',gap:6,whiteSpace:'nowrap',padding:'8px 14px',borderRadius:999,cursor:'pointer',fontFamily:'inherit',fontSize:13,fontWeight:600,border:active?'1px solid var(--primary)':'1px solid var(--border-strong)',background:active?'var(--primary)':'var(--surface)',color:active?'#fff':'var(--text-2)',transition:'all .14s ease'}}>
    {icon&&<Icon name={icon} size={15} />}{children}
  </button>;
}

// ---------- Stars ----------
function Stars({ value, size=13, count }) {
  return <span style={{display:'inline-flex',alignItems:'center',gap:4}}>
    <Icon name="star" size={size} color="#F59E0B" fill />
    <b style={{fontSize:size,fontWeight:700,color:'var(--text)'}}>{value.toFixed(1)}</b>
    {count!=null&&<span style={{fontSize:size-1,color:'var(--text-3)'}}>({count})</span>}
  </span>;
}

// ---------- Agency avatar ----------
function CoAvatar({ co, size=46, radius=12 }) {
  const { L } = useI18n();
  const initial = (L(co.name)||'?').replace(/^(ال|Al-?|شركة)\s*/i,'').charAt(0);
  return <div style={{width:size,height:size,borderRadius:radius,flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:size*0.42,color:'#fff',background:`linear-gradient(140deg,${co.tint},${co.tint}cc)`}}>{initial}</div>;
}

// ---------- Car image placeholder ----------
const CAT_TINT = { economy:'#0E9F9F', family:'#2457D6', suv:'#15803D', luxury:'#7C3AED', van:'#D97706', ev:'#0891B2' };
function CarImage({ car, height=130, radius=14, big, interactive }) {
  const t = CAT_TINT[car.cat] || '#2457D6';
  const tw = (typeof window!=='undefined' && window.__TW) || {};
  const photo = tw.carImages !== 'أيقونة';
  if (photo) {
    const POOL = {economy:['1494976388531-d1058494cdd8','1560958089-b8a1929cea89'],family:['1570125909232-eb263c188f7e','1494976388531-d1058494cdd8'],suv:['1519641471654-76ce0107ad1b','1606664515524-ed2f786a0bd6'],luxury:['1503376780353-7e6692767b70','1605559424843-9e4c228bf1c2','1552519507-da3b142c6e3d'],van:['1519641471654-76ce0107ad1b','1570125909232-eb263c188f7e'],ev:['1617704548623-340376564e68','1560958089-b8a1929cea89']};
    const pool = POOL[car.cat] || POOL.family;
    const seedN = parseInt(String(car.id).replace(/\D/g,'')||'1',10);
    const src = car.photo || `https://images.unsplash.com/photo-${pool[seedN % pool.length]}?w=640&q=60&auto=format&fit=crop`;
    return <div style={{position:'relative',height,borderRadius:radius,overflow:'hidden',border:'1px solid var(--border)',background:`linear-gradient(160deg,${t}12,${t}06)`}}>
      <img src={src} alt={car.en} loading="lazy" style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}} />
      {interactive&&<span style={{position:'absolute',bottom:8,insetInlineEnd:10,padding:'3px 8px',borderRadius:999,background:'rgba(255,255,255,0.9)',fontSize:10,fontWeight:600,color:'var(--text-2)'}}>{car.en}</span>}
    </div>;
  }
  return <div style={{position:'relative',height,borderRadius:radius,overflow:'hidden',background:`linear-gradient(160deg,${t}14,${t}06)`,border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center'}}>
    <div style={{position:'absolute',inset:0,opacity:0.5,backgroundImage:`radial-gradient(${t}22 1px,transparent 1px)`,backgroundSize:'14px 14px',maskImage:'radial-gradient(circle at 50% 50%,#000,transparent 78%)'}} />
    <Icon name="car-front" size={big?92:50} color={t} sw={1.3} style={{opacity:0.85,position:'relative'}} />
    <span style={{position:'absolute',bottom:8,insetInlineEnd:10,fontSize:9.5,fontWeight:600,color:t,opacity:0.7,letterSpacing:'0.02em'}}>{car.en}</span>
  </div>;
}

// ---------- Bottom sheet ----------
function Sheet({ open, onClose, title, children, footer, height='auto' }) {
  if (!open) return null;
  return <div style={{position:'absolute',inset:0,zIndex:60,display:'flex',flexDirection:'column',justifyContent:'flex-end'}}>
    <div onClick={onClose} style={{position:'absolute',inset:0,background:'rgba(16,22,30,0.42)'}} />
    <div style={{position:'relative',background:'var(--surface)',borderTopLeftRadius:22,borderTopRightRadius:22,maxHeight:'90%',display:'flex',flexDirection:'column',animation:'sheetUp .26s cubic-bezier(.2,.8,.2,1)'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'16px 18px 12px',borderBottom:'1px solid var(--border)'}}>
        <h3 style={{fontSize:17,fontWeight:700,margin:0}}>{title}</h3>
        <button onClick={onClose} style={{width:32,height:32,borderRadius:9,border:'none',background:'var(--bg)',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}><Icon name="x" size={18} color="var(--text-2)" /></button>
      </div>
      <div style={{overflow:'auto',padding:18,flex:1}}>{children}</div>
      {footer&&<div style={{padding:'14px 18px',borderTop:'1px solid var(--border)'}}>{footer}</div>}
    </div>
  </div>;
}

// ---------- Segmented ----------
function Segmented({ options, value, onChange, size='md' }) {
  return <div style={{display:'inline-flex',background:'var(--bg)',borderRadius:999,padding:3,gap:2}}>
    {options.map(o=>(<button key={o.v} onClick={()=>onChange(o.v)} style={{padding:size==='sm'?'5px 12px':'7px 15px',borderRadius:999,border:'none',cursor:'pointer',fontFamily:'inherit',fontSize:size==='sm'?12.5:13.5,fontWeight:600,background:value===o.v?'var(--surface)':'transparent',color:value===o.v?'var(--text)':'var(--text-3)',boxShadow:value===o.v?'0 1px 2px rgba(16,24,40,.08)':'none',transition:'all .14s ease'}}>{o.l}</button>))}
  </div>;
}

const inputS = { width:'100%',padding:'12px 14px',borderRadius:11,border:'1px solid var(--border-strong)',background:'var(--surface)',color:'var(--text)',fontSize:14,fontFamily:'inherit',outline:'none',boxSizing:'border-box' };

Object.assign(window, { LangContext, useI18n, curLabel, Icon, Button, Chip, Stars, CoAvatar, CarImage, CAT_TINT, Sheet, Segmented, inputS });
