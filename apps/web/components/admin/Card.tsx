/* ============================================================
   مشوار · كونسول الإدارة — Card (بطاقة بعنوان اختياري).
   منقولة من admin/ui.jsx. رأس بعنوان/وصف + شريط إجراء، ثم المحتوى.
   ============================================================ */
import type { CSSProperties, ReactNode } from 'react';

export type CardProps = {
  title?: ReactNode;
  desc?: ReactNode;
  action?: ReactNode;     // عنصر على يسار الرأس (زر/رابط)
  children?: ReactNode;
  pad?: number;           // حشوة المحتوى
  style?: CSSProperties;
};

export default function Card({ title, desc, action, children, pad = 20, style }: CardProps) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden', ...style }}>
      {title && (
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, padding: '15px 20px', borderBottom: '1px solid var(--border)' }}>
          <div>
            <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>{title}</h3>
            {desc && <div style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 3 }}>{desc}</div>}
          </div>
          {action}
        </div>
      )}
      <div style={{ padding: pad }}>{children}</div>
    </div>
  );
}
