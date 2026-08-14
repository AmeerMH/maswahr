'use client';
/* ============================================================
   Select — themed <select> with a custom chevron.
   options: { v: string; l: string }[]  (value / label).
   onChange passes the native change event so callers read
   e.target.value (matches the prototype's usage).
   Chevron docks to the inline-start so it works in RTL & LTR.
   ============================================================ */
import type { ChangeEvent } from 'react';
import { inputBase } from './styles';
import Icon from './Icon';

export type SelectOption = { v: string; l: string };

export type SelectProps = {
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  options: SelectOption[];
};

export default function Select({ value, onChange, options }: SelectProps) {
  return (
    <div style={{ position: 'relative' }}>
      <select
        value={value}
        onChange={onChange}
        className="inp"
        style={{ ...inputBase, appearance: 'none', cursor: 'pointer', paddingInlineStart: 36 }}
      >
        {options.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
      <Icon
        name="chevron-down"
        size={16}
        color="var(--text-3)"
        style={{ position: 'absolute', insetInlineStart: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
      />
    </div>
  );
}
