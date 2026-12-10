import type { InfiniteData } from '@tanstack/react-query';

import type { Page } from '@/lib/api/pagination';

export const FIRST_PAGE = 1;

export function nextPageParam({ page, totalPages }: Page<unknown>): number | undefined {
  return page < totalPages ? page + 1 : undefined;
}

// Las páginas descargadas se muestran como una sola lista.
export function flattenPages<T>(data: InfiniteData<Page<T>>): T[] {
  return data.pages.flatMap((page) => page.items);
}
