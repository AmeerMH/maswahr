/* ============================================================
   Shared input base style — used by Input, Textarea, Select.
   The focus ring comes from the `.inp` class in globals.css,
   so every field that spreads this MUST also carry className="inp".
   ============================================================ */
import type { CSSProperties } from 'react';

export const inputBase: CSSProperties = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: 11,
  border: '1px solid var(--border-strong)',
  background: 'var(--surface)',
  color: 'var(--text)',
  fontSize: 14,
  fontFamily: 'inherit',
  outline: 'none',
  boxSizing: 'border-box',
};
