'use client';
/* ============================================================
   Textarea — themed <textarea>. Same base style as Input, with
   a sensible min-height and vertical resize. Carries `inp`.
   ============================================================ */
import type { TextareaHTMLAttributes } from 'react';
import { inputBase } from './styles';

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function Textarea(props: TextareaProps) {
  return (
    <textarea
      {...props}
      className={'inp ' + (props.className ?? '')}
      style={{ ...inputBase, minHeight: 92, resize: 'vertical', lineHeight: 1.5, ...props.style }}
    />
  );
}
