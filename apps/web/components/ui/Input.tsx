'use client';
/* ============================================================
   Input — themed <input>. Spreads native props; carries the
   `inp` class so the focus ring in globals.css kicks in.
   ============================================================ */
import type { InputHTMLAttributes } from 'react';
import { inputBase } from './styles';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export default function Input(props: InputProps) {
  return <input {...props} className={'inp ' + (props.className ?? '')} style={{ ...inputBase, ...props.style }} />;
}
