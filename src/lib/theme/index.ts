export const colors = {
  primary: '#2563eb',
  onPrimary: '#ffffff',
  surface: '#ffffff',
  danger: '#dc2626',
  muted: '#64748b',
  border: '#ddd',
  track: '#e2e8f0',
  success: '#16a34a',
  warningBackground: '#fef3c7',
  warningText: '#92400e',
  errorBackground: '#fee2e2',
  errorText: '#991b1b',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 32,
  xxxl: 48,
  screenTop: 60,
} as const;

export const radius = {
  sm: 6,
  md: 8,
} as const;

export const fontSize = {
  caption: 12,
  body: 14,
  bodyLg: 15,
  label: 13,
  section: 18,
  title: 22,
} as const;

export const hitSlop = { top: 8, bottom: 8, left: 8, right: 8 } as const;
