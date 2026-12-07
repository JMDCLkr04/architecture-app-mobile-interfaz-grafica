import type { InfiniteData } from '@tanstack/react-query';

import type { ProgressEntry, ProgressEntryPage } from '@/modules/progress/interfaces/progress-entry.interface';

type CachedEntryLists = [unknown, InfiniteData<ProgressEntryPage> | undefined][];

export function findProgressEntry(lists: CachedEntryLists, progressId: string): ProgressEntry | undefined {
  return lists
    .flatMap(([, data]) => data?.pages ?? [])
    .flatMap((page) => page.entries)
    .find((entry) => entry.id === progressId);
}
