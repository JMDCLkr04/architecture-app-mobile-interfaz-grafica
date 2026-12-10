import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useUserId } from '@/lib/session';
import { loadProgressEntry } from '@/modules/progress/services/progress-api.dependencies';
import { toProgressFormInput } from '@/modules/progress/utils/progress.mapper';
import type { ProgressEntry } from '@/modules/progress/interfaces/progress-entry.interface';

const toEditableEntry = (entry: ProgressEntry) => ({ entry, defaultValues: toProgressFormInput(entry) });

export function useProgressEntry(projectId: string, progressId: string) {
  const userId = useUserId();

  return useQuery({
    queryKey: progressKeys.entry(userId, projectId, progressId),
    queryFn: ({ signal }) => loadProgressEntry(projectId, progressId, signal),
    enabled: userId !== null && Boolean(projectId) && Boolean(progressId),
    select: toEditableEntry,
  });
}
