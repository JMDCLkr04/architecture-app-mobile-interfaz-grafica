import { useQuery } from '@tanstack/react-query';

import { useSessionStore } from '@/lib/session';
import { recordableItemsQueryOptions } from '@/modules/progress/hooks/queries/progress-query-options';
import type { RecordableItemsQuery } from '@/modules/progress/interfaces/recordable-item.interface';

export function useRecordableItems(projectId: string, query: RecordableItemsQuery = {}) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery(recordableItemsQueryOptions(userId, projectId, query));
}
