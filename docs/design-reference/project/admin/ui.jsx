/* ============================================================
   مشوار · كونسول الإدارة — UI primitives
   ============================================================ */
const AI = {
  'grid': <><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/></>,
  'store': <><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/></>,
  'shield-check': <><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></>,
  'badge-check': <><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></>,
  'scale': <><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></>,
  'wallet': <><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></>,
  'users': <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
  'settings': <><circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></>,
  'car': <><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></>,
  'receipt': <><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></>,
  'bell': <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>,
  'search': <><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></>,
  'check': <path d="M20 6 9 17l-5-5"/>,
  'check-circle': <><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></>,
  'x': <><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>,
  'x-circle': <><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></>,
  'chevron-down': <path d="m6 9 6 6 6-6"/>, 'chevron-left': <path d="m15 18-6-6 6-6"/>, 'chevron-right': <path d="m9 18 6-6-6-6"/>,
  'arrow-up': <><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></>, 'arrow-down': <><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></>,
  'arrow-left': <><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></>, 'arrow-right': <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
  'trending-up': <><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></>,
  'map-pin': <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
  'clock': <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
  'eye': <><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></>,
  'ban': <><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></>,
  'dots': <><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></>,
  'download': <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></>,
  'filter': <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>,
  'plus': <><path d="M5 12h14"/><path d="M12 5v14"/></>,
  'percent': <><line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></>,
  'flag': <><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></>,
  'message-square': <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>,
  'external': <><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></>,
  'star': <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
  'phone': <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>,
  'mail': <><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></>,
  'file-text': <><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></>,
  'id-card': <><rect width="18" height="14" x="3" y="5" rx="2"/><path d="M7 15h4"/><circle cx="16" cy="10" r="2"/><path d="M13.5 15a2.5 2.5 0 0 1 5 0"/><path d="M7 9h2"/></>,
  'alert-triangle': <><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></>,
  'banknote': <><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></>,
  'logout': <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></>,
  'building': <><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></>,
  'sparkles': <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .962 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.962 0z"/>,
  'gauge': <><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></>,
  'pause': <><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></>,
  'refresh': <><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></>,
};
function Icon({ name, size = 18, color = 'currentColor', sw = 1.7, fill, style }) {
  if (name === 'star') return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? color : 'none'} stroke={color} strokeWidth={fill ? 0 : sw} style={{ flexShrink: 0, ...style }}>{AI.star}</svg>;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>{AI[name] || null}</svg>;
}

// ---------- Button ----------
function Button({ variant = 'primary', children, onClick, icon, iconRight, size = 'md', style, disabled, full }) {
  const sizes = { sm: { p: '7px 12px', fs: 13, ic: 15 }, md: { p: '9px 15px', fs: 14, ic: 17 }, lg: { p: '12px 20px', fs: 15, ic: 18 } };
  const s = sizes[size];
  const variants = {
    primary: { background: 'var(--primary)', color: '#fff', border: '1px solid var(--primary)' },
    secondary: { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border-strong)' },
    ghost: { background: 'transparent', color: 'var(--text-2)', border: '1px solid transparent' },
    danger: { background: 'var(--surface)', color: 'var(--red)', border: '1px solid var(--red-border)' },
    green: { background: 'var(--green)', color: '#fff', border: '1px solid var(--green)' },
  };
  return (
    <button onClick={onClick} disabled={disabled} className={'btn btn-' + variant} style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7, cursor: disabled ? 'default' : 'pointer',
      padding: s.p, fontSize: s.fs, fontWeight: 600, borderRadius: 9, fontFamily: 'inherit', width: full ? '100%' : undefined,
      opacity: disabled ? 0.5 : 1, whiteSpace: 'nowrap', transition: 'all .14s ease', ...variants[variant], ...style,
    }}>
      {icon && <Icon name={icon} size={s.ic} />}{children}{iconRight && <Icon name={iconRight} size={s.ic} />}
    </button>
  );
}

// ---------- Pill / badge ----------
function Pill({ tone = 'neutral', children, dot, icon }) {
  const tones = {
    neutral: { c: 'var(--text-2)', bg: 'var(--bg)' }, blue: { c: 'var(--primary)', bg: 'var(--primary-tint)' },
    green: { c: 'var(--green)', bg: 'var(--green-tint)' }, amber: { c: 'var(--amber)', bg: 'var(--amber-tint)' },
    red: { c: 'var(--red)', bg: 'var(--red-tint)' }, violet: { c: 'var(--violet)', bg: 'var(--violet-tint)' }, cyan: { c: 'var(--cyan)', bg: 'var(--cyan-tint)' },
  };
  const t = tones[tone];
  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600, color: t.c, background: t.bg, whiteSpace: 'nowrap' }}>
    {dot && <span style={{ width: 6, height: 6, borderRadius: 99, background: t.c }} />}{icon && <Icon name={icon} size={12} color={t.c} />}{children}
  </span>;
}

// ---------- KPI ----------
function Kpi({ icon, tint, label, value, cur, delta, deltaDir, sub }) {
  const up = deltaDir === 'up';
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <span style={{ fontSize: 13, color: 'var(--text-2)', fontWeight: 500 }}>{label}</span>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: tint + '14', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={18} color={tint} /></div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{ fontSize: 27, fontWeight: 700, letterSpacing: '-0.01em' }}>{value}</span>
        {cur && <span style={{ fontSize: 13, color: 'var(--text-3)', fontWeight: 600 }}>{cur}</span>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 9 }}>
        {delta != null && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 12, fontWeight: 700, color: up ? 'var(--green)' : 'var(--red)', background: up ? 'var(--green-tint)' : 'var(--red-tint)', padding: '2px 7px', borderRadius: 999 }}><Icon name={up ? 'arrow-up' : 'arrow-down'} size={12} sw={2.4} />{delta}</span>}
        <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{sub}</span>
      </div>
    </div>
  );
}

// ---------- Logo mark ----------
function CoMark({ name, tint, size = 40, radius = 10 }) {
  const initial = (name || '?').replace(/^(ال|شركة|معرض|سيارات)\s*/, '').charAt(0);
  return <div style={{ width: size, height: size, borderRadius: radius, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: size * 0.42, color: '#fff', background: `linear-gradient(140deg,${tint},${tint}cc)` }}>{initial}</div>;
}
function Avatar({ name, tint, size = 38 }) {
  return <div style={{ width: size, height: size, borderRadius: 999, flexShrink: 0, background: tint, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: size * 0.42 }}>{(name || '?').charAt(0)}</div>;
}

// ---------- Card ----------
function Card({ title, desc, action, children, pad = 20, style }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden', ...style }}>
      {title && <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, padding: '15px 20px', borderBottom: '1px solid var(--border)' }}>
        <div><h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>{title}</h3>{desc && <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 3 }}>{desc}</div>}</div>{action}
      </div>}
      <div style={{ padding: pad }}>{children}</div>
    </div>
  );
}

// ---------- Tabs (segmented) ----------
function Tabs({ tabs, value, onChange, counts }) {
  return (
    <div style={{ display: 'inline-flex', background: 'var(--bg)', borderRadius: 9, padding: 3, gap: 2 }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)} style={{
          display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 13px', borderRadius: 7, border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600,
          background: value === t.id ? 'var(--surface)' : 'transparent', color: value === t.id ? 'var(--text)' : 'var(--text-2)', boxShadow: value === t.id ? 'var(--shadow-sm)' : 'none',
        }}>{t.l}{counts && counts[t.id] != null && <span style={{ fontSize: 11.5, fontWeight: 700, color: value === t.id ? 'var(--primary)' : 'var(--text-3)' }}>{counts[t.id]}</span>}</button>
      ))}
    </div>
  );
}

const inputStyle = { width: '100%', padding: '10px 12px', borderRadius: 9, border: '1px solid var(--border-strong)', background: 'var(--surface)', color: 'var(--text)', fontSize: 14, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' };
function SearchInput({ value, onChange, placeholder, width = 260 }) {
  return <div style={{ position: 'relative' }}>
    <Icon name="search" size={16} color="var(--text-3)" style={{ position: 'absolute', insetInlineStart: 11, top: '50%', transform: 'translateY(-50%)' }} />
    <input value={value} onChange={onChange} placeholder={placeholder} className="inp" style={{ ...inputStyle, width, padding: '8px 12px', paddingInlineStart: 34, fontSize: 13 }} />
  </div>;
}

Object.assign(window, { Icon, Button, Pill, Kpi, CoMark, Avatar, Card, Tabs, SearchInput, inputStyle });
