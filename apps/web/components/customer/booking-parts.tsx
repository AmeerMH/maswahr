'use client';
/* ============================================================
   مشوار · Customer — booking flow building blocks.
   Receive option, payment option, a labeled field, the document
   upload tile, and a price-breakdown line. Kept tiny and reusable.
   ============================================================ */
import { useRef, useState } from 'react';
import { Icon } from '@/components/ui';
import { inputBase } from '@/components/ui';
import { useI18n } from './LangProvider';

// receive: branch vs delivery
export function PickOpt({ active, onClick, icon, title, sub }: { active: boolean; onClick: () => void; icon: string; title: string; sub: string }) {
  return (
    <button onClick={onClick} style={{ flex: 1, textAlign: 'start', padding: 14, borderRadius: 12, cursor: 'pointer', background: active ? 'var(--primary-tint)' : 'var(--surface)', border: active ? '1px solid var(--primary)' : '1px solid var(--border)' }}>
      <Icon name={icon} size={19} color={active ? 'var(--primary)' : 'var(--text-3)'} />
      <div style={{ fontSize: 14, fontWeight: 700, marginTop: 9 }}>{title}</div>
      <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 3 }}>{sub}</div>
    </button>
  );
}

// payment method radio row
export function PayOpt({ active, onClick, icon, title, sub }: { active: boolean; onClick: () => void; icon: string; title: string; sub: string }) {
  return (
    <button onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'start', padding: 14, borderRadius: 12, cursor: 'pointer', background: active ? 'var(--primary-tint)' : 'var(--surface)', border: active ? '1px solid var(--primary)' : '1px solid var(--border)' }}>
      <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={18} color={active ? 'var(--primary)' : 'var(--text-2)'} fill={icon === 'whatsapp'} /></div>
      <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 700 }}>{title}</div><div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{sub}</div></div>
      <div style={{ width: 20, height: 20, borderRadius: 999, border: active ? '6px solid var(--primary)' : '2px solid var(--border-strong)' }} />
    </button>
  );
}

// labeled text field (driver KYC)
export function FieldC({ label, value, onChange, placeholder, mono }: { label: string; value: string; onChange: (v: string) => void; placeholder: string; mono?: boolean }) {
  return (
    <div style={{ marginBottom: 11 }}>
      <label style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-2)', display: 'block', marginBottom: 6 }}>{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} dir={mono ? 'ltr' : undefined} className="inp" style={{ ...inputBase, fontFamily: mono ? 'ui-monospace,monospace' : 'inherit' }} />
    </div>
  );
}

// license / ID photo upload tile (file picker; "uploaded" once a file is chosen)
export function DocUpload({ label, on, onPick, required }: { label: string; on: boolean; onPick: () => void; required?: boolean }) {
  const { t } = useI18n();
  const ref = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');
  return (
    <button onClick={() => ref.current?.click()} style={{ flex: 1, padding: '14px 12px', borderRadius: 12, cursor: 'pointer', textAlign: 'center', border: on ? '1px solid var(--green)' : '1.5px dashed var(--border-strong)', background: on ? 'var(--green-tint)' : 'var(--bg)' }}>
      <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => { if (e.target.files?.length) { setName(e.target.files[0].name); onPick(); } }} />
      <Icon name={on ? 'check-circle' : 'upload'} size={20} color={on ? 'var(--green)' : 'var(--text-3)'} style={{ margin: '0 auto' }} />
      <div style={{ fontSize: 12.5, fontWeight: 600, marginTop: 7, color: on ? 'var(--green)' : 'var(--text)' }}>{on ? t('uploaded') : label}{required && !on && <span style={{ color: 'var(--red)' }}> *</span>}</div>
      <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{on ? name : t('uploadDoc')}</div>
    </button>
  );
}

// one price-breakdown row
export function Line({ k, v, muted, strong }: { k: string; v: string; muted?: boolean; strong?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0' }}>
      <span style={{ fontSize: strong ? 15 : 13, color: muted ? 'var(--text-3)' : 'var(--text-2)', fontWeight: strong ? 700 : 400 }}>{k}</span>
      <span style={{ fontSize: strong ? 16 : 13.5, fontWeight: strong ? 800 : 600, color: muted ? 'var(--green)' : 'var(--text)' }}>{v}</span>
    </div>
  );
}
