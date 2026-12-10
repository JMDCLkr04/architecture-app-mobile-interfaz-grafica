import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import type { InfiniteData } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { getProgressEntriesAction } from '@/modules/progress/actions/get-progress-entries.action';
import { toProgressEntryQuery } from '@/modules/progress/utils/progress-entry-query';
import type {
  ProgressEntry,
  ProgressEntryFilters,
  ProgressEntryPage,
} from '@/modules/progress/interfaces/progress-entry.interface';

const FIRST_PAGE = 1;

const nextPage = ({ page, totalPages }: ProgressEntryPage): number | undefined =>
  page < totalPages ? page + 1 : undefined;

const flattenEntries = (data: InfiniteData<ProgressEntryPage>): ProgressEntry[] =>
  data.pages.flatMap((page) => page.entries);

export function useProgressEntries<T = ProgressEntry[]>(
  projectId: string,
  filters: ProgressEntryFilters,
  select?: (entries: ProgressEntry[]) => T,
) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useInfiniteQuery({
    queryKey: progressKeys.entries(userId, projectId, filters),
    queryFn: ({ pageParam, signal }) => getProgressEntriesAction(projectId, toProgressEntryQuery(filters, pageParam), signal),
    initialPageParam: FIRST_PAGE,
    getNextPageParam: nextPage,
    select: (data) => {
      const entries = flattenEntries(data);
      return select ? select(entries) : (entries as T);
    },
    placeholderData: keepPreviousData,
    enabled: userId !== null && Boolean(projectId),
  });
}
