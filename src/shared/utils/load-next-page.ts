interface PagedQuery {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => Promise<unknown>;
}

// Al llegar al final de una lista pide la página siguiente, sin repetir una petición en curso.
export function loadNextPage({ hasNextPage, isFetchingNextPage, fetchNextPage }: PagedQuery): void {
  if (hasNextPage && !isFetchingNextPage) void fetchNextPage();
}
