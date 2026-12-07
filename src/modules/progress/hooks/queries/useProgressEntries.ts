import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { loadProgressEntries } from '@/modules/progress/services/progress-api.dependencies';
import type { ProgressEntryFilters, ProgressEntryPage } from '@/modules/progress/interfaces/progress-entry.interface';

const FIRST_PAGE = 1;

const nextPage = ({ page, totalPages }: ProgressEntryPage): number | undefined =>
  page < totalPages ? page + 1 : undefined;

export function useProgressEntries(projectId: string, filters: ProgressEntryFilters) {
  const userId = useSessionStore((state) => state.userId);

  return useInfiniteQuery({
    queryKey: progressKeys.entries(userId, projectId, filters),
    queryFn: ({ pageParam, signal }) => loadProgressEntries(projectId, filters, pageParam, signal),
    initialPageParam: FIRST_PAGE,
    getNextPageParam: nextPage,
    select: (data) => data.pages.flatMap((page) => page.entries),
    placeholderData: keepPreviousData,
    enabled: userId !== null && Boolean(projectId),
  });
}
