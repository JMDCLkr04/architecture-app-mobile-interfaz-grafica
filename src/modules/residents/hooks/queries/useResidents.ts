import { useQuery } from '@tanstack/react-query';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { useSessionStore } from '@/lib/session';
import { loadResidents } from '@/modules/residents/services/resident-api.dependencies';

export function useResidents() {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: residentKeys.list(userId),
    queryFn: ({ signal }) => loadResidents(signal),
    enabled: userId !== null,
  });
}
