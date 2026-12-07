import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { findProgressEntry } from '@/modules/progress/utils/find-progress-entry';
import { toProgressFormInput } from '@/modules/progress/utils/progress.mapper';
import type { ProgressEntryPage } from '@/modules/progress/interfaces/progress-entry.interface';
import type { InfiniteData } from '@tanstack/react-query';

// El backend no expone un avance individual: se toma del historial ya cargado.
export function useProgressEntry(projectId: string, progressId: string) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.userId);
  const [entry] = useState(() => findProgressEntry(
    queryClient.getQueriesData<InfiniteData<ProgressEntryPage>>({
      queryKey: progressKeys.entryLists(userId, projectId),
    }),
    progressId,
  ));
  const [defaultValues] = useState(() => entry && toProgressFormInput(entry));

  return { entry, defaultValues };
}
