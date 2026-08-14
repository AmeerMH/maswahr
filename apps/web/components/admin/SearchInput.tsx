'use client';
/* ============================================================
   مشوار · كونسول الإدارة — SearchInput (حقل بحث بأيقونة).
   منقول من admin/ui.jsx. controlled — يمرّر القيمة والـ onChange.
   ============================================================ */
import type { ChangeEvent } from 'react';
import AdminIcon from './AdminIcon';

export const adminInputStyle = {
  width: '100%', padding: '10px 12px', borderRadius: 9, border: '1px solid var(--border-strong)',
  background: 'var(--surface)', color: 'var(--text)', fontSize: 14, fontFamily: 'inherit',
  outline: 'none', boxSizing: 'border-box' as const,
};

export type SearchInputProps = {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  width?: number | string;
};

export default function SearchInput({ value, onChange, placeholder, width = 260 }: SearchInputProps) {
  return (
    <div style={{ position: 'relative' }}>
      <AdminIcon name="search" size={16} color="var(--text-3)" style={{ position: 'absolute', insetInlineStart: 11, top: '50%', transform: 'translateY(-50%)' }} />
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="inp"
        style={{ ...adminInputStyle, width, padding: '8px 12px', paddingInlineStart: 34, fontSize: 13 }}
      />
    </div>
  );
}
