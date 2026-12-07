import { useState } from 'react';

import { createEmptyProgressForm } from '@/modules/progress/utils/progress.mapper';

export function useNewProgressForm() {
  const [defaultValues] = useState(() => createEmptyProgressForm(new Date()));

  return defaultValues;
}
