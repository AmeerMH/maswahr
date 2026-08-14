'use client';
/* ============================================================
   Field — labeled form row wrapper.
   `full` spans a full grid column (1 / -1) inside grid forms.
   `required` shows a red asterisk; `hint` is small helper text.
   ============================================================ */
import type { ReactNode } from 'react';

export type FieldProps = {
  label: ReactNode;
  hint?: ReactNode;
  required?: boolean;
  full?: boolean;
  children?: ReactNode;
};

export default function Field({ label, hint, required, full, children }: FieldProps) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 7, gridColumn: full ? '1 / -1' : undefined }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
        {label}
        {required && <span style={{ color: 'var(--red)' }}> *</span>}
      </span>
      {children}
      {hint && <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{hint}</span>}
    </label>
  );
}
