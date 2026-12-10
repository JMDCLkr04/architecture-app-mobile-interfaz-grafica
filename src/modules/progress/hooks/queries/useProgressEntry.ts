import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { getProgressEntryAction } from '@/modules/progress/actions/get-progress-entry.action';
import { toProgressFormInput } from '@/modules/progress/utils/progress.mapper';
import type { ProgressEntry } from '@/modules/progress/interfaces/progress-entry.interface';

const toEditableEntry = (entry: ProgressEntry) => ({ entry, defaultValues: toProgressFormInput(entry) });

export function useProgressEntry(projectId: string, progressId: string) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: progressKeys.entry(userId, projectId, progressId),
    queryFn: ({ signal }) => getProgressEntryAction(projectId, progressId, signal),
    enabled: userId !== null && Boolean(projectId) && Boolean(progressId),
    select: toEditableEntry,
  });
}
