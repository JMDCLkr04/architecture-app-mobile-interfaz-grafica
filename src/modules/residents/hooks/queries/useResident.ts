import { useQuery } from '@tanstack/react-query';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { useSessionStore } from '@/lib/session';
import { getResidentAction } from '@/modules/residents/actions/get-resident.action';

export function useResident(residentId: string) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: residentKeys.detail(userId, residentId),
    queryFn: ({ signal }) => getResidentAction(residentId, signal),
    enabled: userId !== null && Boolean(residentId),
  });
}
