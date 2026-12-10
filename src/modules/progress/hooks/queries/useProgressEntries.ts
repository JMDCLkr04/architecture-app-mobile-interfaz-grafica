import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';

import { FIRST_PAGE, flattenPages, nextPageParam } from '@/lib/query/infinite-pages';
import { progressKeys } from '@/lib/query/keys/progress.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import { getProgressEntriesAction } from '@/modules/progress/actions/get-progress-entries.action';
import type { ProgressEntry, ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';

export function useProgressEntries<T = ProgressEntry[]>(
  projectId: string,
  filters: ProgressEntryFilters,
  select?: (entries: ProgressEntry[]) => T,
) {
  const userId = useSessionStore(selectUserId);

  return useInfiniteQuery({
    queryKey: progressKeys.entries(userId, projectId, filters),
    queryFn: ({ pageParam, signal }) => getProgressEntriesAction(projectId, filters, pageParam, signal),
    initialPageParam: FIRST_PAGE,
    getNextPageParam: nextPageParam,
    select: (data) => {
      const entries = flattenPages(data);
      return select ? select(entries) : (entries as T);
    },
    placeholderData: keepPreviousData,
    enabled: userId !== null && Boolean(projectId),
  });
}
