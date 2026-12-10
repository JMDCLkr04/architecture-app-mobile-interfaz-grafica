import { useInfiniteQuery } from '@tanstack/react-query';
import type { InfiniteData } from '@tanstack/react-query';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { useSessionStore } from '@/lib/session';
import { getResidentActivityAction } from '@/modules/residents/actions/get-resident-activity.action';
import type { ResidentActivity, ResidentActivityPage } from '@/modules/residents/interfaces/resident.interface';

const FIRST_PAGE = 1;

const nextPage = ({ page, totalPages }: ResidentActivityPage): number | undefined =>
  page < totalPages ? page + 1 : undefined;

const flattenActivities = (data: InfiniteData<ResidentActivityPage>): ResidentActivity[] =>
  data.pages.flatMap((page) => page.activities);

export function useResidentActivity(residentId: string) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useInfiniteQuery({
    queryKey: residentKeys.activity(userId, residentId),
    queryFn: ({ pageParam, signal }) => getResidentActivityAction(residentId, pageParam, signal),
    initialPageParam: FIRST_PAGE,
    getNextPageParam: nextPage,
    select: flattenActivities,
    enabled: userId !== null && Boolean(residentId),
  });
}
