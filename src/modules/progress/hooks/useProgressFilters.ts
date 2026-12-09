import { useState } from 'react';

import type { ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';

export function useProgressFilters() {
  const [filters, setFilters] = useState<ProgressEntryFilters>({});
  return { filters, setFilters };
}
