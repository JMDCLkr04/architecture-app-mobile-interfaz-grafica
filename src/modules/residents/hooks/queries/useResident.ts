import { useCallback } from 'react';

import { useResidents } from '@/modules/residents/hooks/queries/useResidents';
import type { Resident } from '@/modules/residents/interfaces/resident.interface';

export function useResident(residentId: string) {
  const findResident = useCallback(
    (residents: Resident[]) => residents.find((resident) => resident.id === residentId) ?? null,
    [residentId],
  );

  return useResidents(findResident);
}
