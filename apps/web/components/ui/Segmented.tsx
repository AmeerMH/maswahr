'use client';
/* ============================================================
   Segmented — pill-style toggle group (iOS-like).
   options: { v, l }[] · the active segment lifts on a white chip.
   size 'sm' is the compact variant.
   ============================================================ */

export type SegmentedOption = { v: string; l: string };

export type SegmentedProps = {
  options: SegmentedOption[];
  value: string;
  onChange: (v: string) => void;
  size?: 'sm' | 'md';
};

export default function Segmented({ options, value, onChange, size = 'md' }: SegmentedProps) {
  const sm = size === 'sm';
  return (
    <div style={{ display: 'inline-flex', background: 'var(--bg)', borderRadius: 999, padding: 3, gap: 2 }}>
      {options.map((o) => {
        const on = value === o.v;
        return (
          <button
            key={o.v}
            onClick={() => onChange(o.v)}
            style={{
              padding: sm ? '5px 12px' : '7px 15px', borderRadius: 999, border: 'none', cursor: 'pointer',
              fontFamily: 'inherit', fontSize: sm ? 12.5 : 13.5, fontWeight: 600,
              background: on ? 'var(--surface)' : 'transparent',
              color: on ? 'var(--text)' : 'var(--text-3)',
              boxShadow: on ? '0 1px 2px rgba(16,24,40,.08)' : 'none',
              transition: 'all .14s ease',
            }}
          >
            {o.l}
          </button>
        );
      })}
    </div>
  );
}
