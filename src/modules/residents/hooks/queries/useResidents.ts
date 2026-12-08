import { useQuery } from '@tanstack/react-query';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { useSessionStore } from '@/lib/session';
import { loadResidents } from '@/modules/residents/services/resident-api.dependencies';
import type { Resident } from '@/modules/residents/interfaces/resident.interface';

export function useResidents<T = Resident[]>(select?: (residents: Resident[]) => T) {
  const userId = useSessionStore((state) => state.userId);

  return useQuery({
    queryKey: residentKeys.list(userId),
    queryFn: ({ signal }) => loadResidents(signal),
    enabled: userId !== null,
    select,
  });
}
