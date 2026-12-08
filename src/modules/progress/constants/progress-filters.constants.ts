export type DatePreset = 'all' | 'today' | 'week' | 'month';

// Días hacia atrás que cubre cada filtro de fecha; null no limita.
export const DATE_PRESETS: { value: DatePreset; label: string; daysBack: number | null }[] = [
  { value: 'all', label: 'Todas las fechas', daysBack: null },
  { value: 'today', label: 'Hoy', daysBack: 0 },
  { value: 'week', label: 'Últimos 7 días', daysBack: 6 },
  { value: 'month', label: 'Últimos 30 días', daysBack: 29 },
];
