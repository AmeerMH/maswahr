/* ============================================================
   مشوار · Customer app — surface layout.
   Wraps the whole /app surface in the bilingual LangProvider (AR default,
   flips document dir/lang) and the shared ToastProvider, then renders the
   centered phone frame. Server component; the providers/shell are client.
   ============================================================ */
import type { ReactNode } from 'react';
import { ToastProvider } from '@/components/ui';
import { LangProvider } from '@/components/customer/LangProvider';
import { CustomerShell } from '@/components/customer/CustomerShell';

// Desktop gets a floating, rounded phone bezel; mobile fills the screen.
// Scoped here (globals.css is foundation and must not change). Injected via
// dangerouslySetInnerHTML so React does not reconcile the raw CSS text
// (which would otherwise cause a server/client text-mismatch on entities).
const FRAME_CSS = [
  '@media (min-width: 480px){',
  ':root{--frame-pad:22px;--frame-h:880px;}',
  '.phone-frame{border-radius:30px;border:1px solid var(--border-strong);box-shadow:0 30px 80px rgba(16,24,40,0.22);}',
  '}',
  '.phone-frame *::-webkit-scrollbar{width:0;height:0;}',
].join('');

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: FRAME_CSS }} />
      <LangProvider initial="ar">
        <ToastProvider>
          <CustomerShell>{children}</CustomerShell>
        </ToastProvider>
      </LangProvider>
    </>
  );
}
