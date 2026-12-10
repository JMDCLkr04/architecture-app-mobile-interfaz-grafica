import { useQuery } from '@tanstack/react-query';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { useUserId } from '@/lib/session';
import { loadAvailableResidents } from '@/modules/residents/services/resident-api.dependencies';

export function useAvailableResidents() {
  const userId = useUserId();

  return useQuery({
    queryKey: residentKeys.available(userId),
    queryFn: ({ signal }) => loadAvailableResidents(signal),
    enabled: userId !== null,
  });
}
