import { useState } from 'react';

import { useSessionStore } from '@/lib/session';
import { EMPTY_FILTER_SELECTION, toProgressEntryFilters } from '@/modules/progress/utils/progress-filters';
import type { ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';
import type { ProgressFilterSelection } from '@/modules/progress/utils/progress-filters';

export function useProgressFilters() {
  const userId = useSessionStore((state) => state.userId);
  const [selection, setSelection] = useState<ProgressFilterSelection>(EMPTY_FILTER_SELECTION);
  const [filters, setFilters] = useState<ProgressEntryFilters>({});

  const select = (next: ProgressFilterSelection) => {
    setSelection(next);
    setFilters(toProgressEntryFilters(next, new Date()));
  };

  return {
    selection,
    filters,
    select,
    authors: userId ? [{ value: userId, label: 'Mis avances' }] : [],
  };
}
