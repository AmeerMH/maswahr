/* ============================================================
   مشوار · كونسول الإدارة — barrel لعناصر الواجهة الخاصة بالكونسول.
   مجموعة بدائيّة مستقلة (منقولة من admin/ui.jsx) لأن التصميم له طقمه
   الخاص، والـ UI kit المشترك يفتقر لأيقونات/نغمات الإدارة.
   ============================================================ */
export { default as AdminIcon } from './AdminIcon';
export type { AdminIconName, AdminIconProps } from './AdminIcon';

export { default as AdminButton } from './AdminButton';
export type { AdminButtonProps } from './AdminButton';

export { default as Pill } from './Pill';
export type { PillProps, PillTone } from './Pill';

export { default as Card } from './Card';
export type { CardProps } from './Card';

export { default as Kpi } from './Kpi';
export type { KpiProps } from './Kpi';

export { default as Tabs } from './Tabs';
export type { TabsProps, TabItem } from './Tabs';

export { default as SearchInput, adminInputStyle } from './SearchInput';
export type { SearchInputProps } from './SearchInput';

export { CoMark, Avatar } from './Marks';

export * from './theme';
