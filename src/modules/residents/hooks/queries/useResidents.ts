import { useQuery } from '@tanstack/react-query';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { useUserId } from '@/lib/session';
import { loadResidents } from '@/modules/residents/services/resident-api.dependencies';

export function useResidents() {
  const userId = useUserId();

  return useQuery({
    queryKey: residentKeys.list(userId),
    queryFn: ({ signal }) => loadResidents(signal),
    enabled: userId !== null,
  });
}
