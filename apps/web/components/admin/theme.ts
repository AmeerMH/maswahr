/* ============================================================
   مشوار · كونسول الإدارة — رموز السمة الخاصة بالكونسول.
   The admin uses a DARK sidebar over the light body. These ink/grad
   tokens live in the admin design (Admin Console.html) but are NOT in
   the shared globals.css (which we may not edit), so we keep them here
   as plain constants and apply them via inline styles.
   ============================================================ */

// لوحة الشريط الجانبي الداكن
export const INK = '#0F1320';     // sidebar background
export const INK_2 = '#1A1F2E';   // hover / surfaces on ink
export const INK_3 = '#272D3D';   // active row / dividers on ink

// تدرّج هوية الإدارة (avatar/logo) — بنفسجي إلى وردي
export const GRAD = 'linear-gradient(135deg,#8B5CF6,#EC4899)';

// ألوان إضافية يستخدمها التصميم وليست ضمن tokens الأساسية
export const VIOLET = '#7C3AED';
export const CYAN = '#0891B2';

// نص الشريط الجانبي (على خلفية داكنة)
export const NAV_TEXT = '#A9AEBD';
export const NAV_MUTED = '#8A8A99';
