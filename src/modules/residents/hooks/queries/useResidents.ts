import { useQuery } from '@tanstack/react-query';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import { getResidentsAction } from '@/modules/residents/actions/get-residents.action';

export function useResidents() {
  const userId = useSessionStore(selectUserId);

  return useQuery({
    queryKey: residentKeys.list(userId),
    queryFn: ({ signal }) => getResidentsAction(signal),
    enabled: userId !== null,
  });
}
