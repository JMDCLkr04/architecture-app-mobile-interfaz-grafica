import { useQuery } from '@tanstack/react-query';

import { selectUserId, useSessionStore } from '@/lib/session';
import { recordableItemsQueryOptions } from '@/modules/progress/hooks/queries/progress-query-options';
import type { RecordableItemsQuery } from '@/modules/progress/interfaces/recordable-item.interface';

export function useRecordableItems(projectId: string, query: RecordableItemsQuery = {}) {
  const userId = useSessionStore(selectUserId);

  return useQuery(recordableItemsQueryOptions(userId, projectId, query));
}
