import { useQuery } from '@tanstack/react-query';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import { getAvailableResidentsAction } from '@/modules/residents/actions/get-available-residents.action';

export function useAvailableResidents() {
  const userId = useSessionStore(selectUserId);

  return useQuery({
    queryKey: residentKeys.available(userId),
    queryFn: ({ signal }) => getAvailableResidentsAction(signal),
    enabled: userId !== null,
  });
}
