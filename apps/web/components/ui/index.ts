/* ============================================================
   @/components/ui — shared UI kit barrel.
   One import site for every surface: customer, owner, admin, agency.
   ============================================================ */
export { default as Icon } from './Icon';
export type { IconProps, IconName } from './Icon';

export { default as Button } from './Button';
export type { ButtonProps } from './Button';

export { default as Chip } from './Chip';
export type { ChipProps } from './Chip';

export { default as Stars } from './Stars';
export type { StarsProps } from './Stars';

export { default as StatusBadge } from './StatusBadge';
export type { StatusBadgeProps, FleetStatus } from './StatusBadge';

export { default as Field } from './Field';
export type { FieldProps } from './Field';

export { default as Input } from './Input';
export type { InputProps } from './Input';

export { default as Textarea } from './Textarea';
export type { TextareaProps } from './Textarea';

export { default as Select } from './Select';
export type { SelectProps, SelectOption } from './Select';

export { default as Segmented } from './Segmented';
export type { SegmentedProps, SegmentedOption } from './Segmented';

export { default as Sheet } from './Sheet';
export type { SheetProps } from './Sheet';

export { default as Drawer } from './Drawer';
export type { DrawerProps } from './Drawer';

export { default as CoAvatar } from './CoAvatar';
export type { CoAvatarProps } from './CoAvatar';

export { default as CarImage } from './CarImage';
export type { CarImageProps } from './CarImage';

export { ToastProvider, useToast } from './Toast';

// shared style token (input base) for surfaces that compose custom fields
export { inputBase } from './styles';
