import { DATE_PRESETS } from '@/modules/progress/constants/progress-filters.constants';
import type { DatePreset } from '@/modules/progress/constants/progress-filters.constants';
import type { ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';
import { addDays, toLocalDateString } from '@/modules/progress/utils/progress-date';

export interface ProgressFilterSelection {
  datePreset: DatePreset;
  categoryId?: string;
  budgetItemId?: string;
  recordedById?: string;
}

export const EMPTY_FILTER_SELECTION: ProgressFilterSelection = { datePreset: 'all' };

export function toProgressEntryFilters(
  { datePreset, ...filters }: ProgressFilterSelection,
  now: Date,
): ProgressEntryFilters {
  const daysBack = DATE_PRESETS.find((preset) => preset.value === datePreset)?.daysBack ?? null;
  if (daysBack === null) return filters;

  return { ...filters, from: toLocalDateString(addDays(now, -daysBack)), to: toLocalDateString(now) };
}

export function toDatePreset(value?: string): DatePreset {
  return DATE_PRESETS.find((preset) => preset.value === value)?.value ?? 'all';
}
