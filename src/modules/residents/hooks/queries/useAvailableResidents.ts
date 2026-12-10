import { useQuery } from '@tanstack/react-query';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { useSessionStore } from '@/lib/session';
import { loadAvailableResidents } from '@/modules/residents/services/resident-api.dependencies';

export function useAvailableResidents() {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: residentKeys.available(userId),
    queryFn: ({ signal }) => loadAvailableResidents(signal),
    enabled: userId !== null,
  });
}
