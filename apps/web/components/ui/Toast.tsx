'use client';
/* ============================================================
   Toast — tiny transient confirmation, bottom-center.
   Wrap a surface in <ToastProvider> once; call show(msg) from
   useToast() anywhere inside it (e.g. "تم حفظ السيارة").
   Auto-dismisses; multiple toasts stack upward.
   ============================================================ */
import { createContext, useCallback, useContext, useRef, useState } from 'react';
import type { ReactNode } from 'react';

type ToastItem = { id: number; message: string };
type ToastCtx = { show: (message: string) => void };

const Ctx = createContext<ToastCtx>({ show: () => {} });

/** useToast() -> { show } : call show(message) to flash a confirmation. */
export function useToast(): ToastCtx {
  return useContext(Ctx);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const seq = useRef(0);

  const show = useCallback((message: string) => {
    const id = ++seq.current;
    setItems((cur) => [...cur, { id, message }]);
    // remove after the visible window
    setTimeout(() => setItems((cur) => cur.filter((t) => t.id !== id)), 2400);
  }, []);

  return (
    <Ctx.Provider value={{ show }}>
      {children}
      {/* fixed stack, centered along the bottom */}
      <div style={{
        position: 'fixed', insetInlineStart: 0, insetInlineEnd: 0, bottom: 24, zIndex: 200,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, pointerEvents: 'none',
      }}>
        {items.map((t) => (
          <div key={t.id} style={{
            pointerEvents: 'auto', maxWidth: 'calc(100% - 32px)',
            background: 'var(--text)', color: '#fff', fontSize: 13.5, fontWeight: 600,
            padding: '10px 16px', borderRadius: 999, boxShadow: 'var(--shadow-lg)',
            animation: 'fadeIn .2s ease',
          }}>
            {t.message}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
