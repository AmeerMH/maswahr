/* ============================================================
   مشوار · كونسول الإدارة — CoMark (شعار معرض) و Avatar (صورة عميل).
   منقولة من admin/ui.jsx. CoMark = مربّع متدرّج بحرف أوّل من اسم المعرض،
   Avatar = دائرة بلون ثابت بحرف أوّل من اسم العميل.
   ============================================================ */

/** شعار معرض: مربّع بزوايا، تدرّج من الـ tint، حرف أوّل من الاسم (مع تنظيف بادئات شائعة). */
export function CoMark({ name, tint, size = 40, radius = 10 }: { name: string; tint: string; size?: number; radius?: number }) {
  const initial = (name || '?').replace(/^(ال|شركة|معرض|سيارات)\s*/, '').charAt(0);
  return (
    <div style={{
      width: size, height: size, borderRadius: radius, flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: 700, fontSize: size * 0.42, color: '#fff',
      background: `linear-gradient(140deg,${tint},${tint}cc)`,
    }}>
      {initial}
    </div>
  );
}

/** صورة عميل: دائرة بلون ثابت وحرف أوّل. */
export function Avatar({ name, tint, size = 38 }: { name: string; tint: string; size?: number }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: 999, flexShrink: 0, background: tint, color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: size * 0.42,
    }}>
      {(name || '?').charAt(0)}
    </div>
  );
}
