import { useInfiniteQuery } from '@tanstack/react-query';

import { FIRST_PAGE, flattenPages, nextPageParam } from '@/lib/query/infinite-pages';
import { residentKeys } from '@/lib/query/keys/residents.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import { getResidentActivityAction } from '@/modules/residents/actions/get-resident-activity.action';

export function useResidentActivity(residentId: string) {
  const userId = useSessionStore(selectUserId);

  return useInfiniteQuery({
    queryKey: residentKeys.activity(userId, residentId),
    queryFn: ({ pageParam, signal }) => getResidentActivityAction(residentId, pageParam, signal),
    initialPageParam: FIRST_PAGE,
    getNextPageParam: nextPageParam,
    select: flattenPages,
    enabled: userId !== null && Boolean(residentId),
  });
}
