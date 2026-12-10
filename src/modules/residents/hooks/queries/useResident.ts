import { useQuery } from '@tanstack/react-query';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { useUserId } from '@/lib/session';
import { loadResident } from '@/modules/residents/services/resident-api.dependencies';

export function useResident(residentId: string) {
  const userId = useUserId();

  return useQuery({
    queryKey: residentKeys.detail(userId, residentId),
    queryFn: ({ signal }) => loadResident(residentId, signal),
    enabled: userId !== null && Boolean(residentId),
  });
}
