'use client';
/* ============================================================
   مشوار · كونسول الإدارة — Tabs (شريط مجزّأ مع أعداد اختيارية).
   منقول من admin/ui.jsx. يُستخدم في فلاتر المعارض/الحجوزات/النزاعات.
   ============================================================ */

export type TabItem = { id: string; l: string };

export type TabsProps = {
  tabs: TabItem[];
  value: string;
  onChange: (id: string) => void;
  counts?: Record<string, number>;
};

export default function Tabs({ tabs, value, onChange, counts }: TabsProps) {
  return (
    <div style={{ display: 'inline-flex', background: 'var(--bg)', borderRadius: 9, padding: 3, gap: 2 }}>
      {tabs.map((t) => {
        const on = value === t.id;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 13px', borderRadius: 7,
              border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600,
              background: on ? 'var(--surface)' : 'transparent', color: on ? 'var(--text)' : 'var(--text-2)',
              boxShadow: on ? 'var(--shadow-sm)' : 'none',
            }}
          >
            {t.l}
            {counts && counts[t.id] != null && (
              <span style={{ fontSize: 11.5, fontWeight: 700, color: on ? 'var(--primary)' : 'var(--text-3)' }}>{counts[t.id]}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
