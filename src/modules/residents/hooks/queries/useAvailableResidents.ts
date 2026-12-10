import { useQuery } from '@tanstack/react-query';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { useSessionStore } from '@/lib/session';
import { getAvailableResidentsAction } from '@/modules/residents/actions/get-available-residents.action';

export function useAvailableResidents() {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: residentKeys.available(userId),
    queryFn: ({ signal }) => getAvailableResidentsAction(signal),
    enabled: userId !== null,
  });
}
