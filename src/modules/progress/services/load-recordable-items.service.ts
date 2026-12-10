import { isConnectionError } from '@/lib/api/error';
import type { Session } from '@/lib/session';
import type {
  RecordableItem,
  RecordableItemsCache,
  RecordableItemsQuery,
} from '@/modules/progress/interfaces/recordable-item.interface';

interface LoadRecordableItemsDependencies {
  download: (projectId: string, query: RecordableItemsQuery, signal?: AbortSignal) => Promise<RecordableItem[]>;
  cache: RecordableItemsCache;
  getSession: () => Session | null;
  isSameSession: (session: Session, signal?: AbortSignal) => boolean;
}

// Solo se guarda la lista completa de la obra: es la que usa el formulario de un avance nuevo.
const isFullList = (query: RecordableItemsQuery) => !query.budgetItemId && !query.excludeProgressId;

// Pide los rubros al servidor y guarda una copia; sin conexión responde con la última copia.
export function createLoadRecordableItems({ download, cache, getSession, isSameSession }: LoadRecordableItemsDependencies) {
  return async (projectId: string, query: RecordableItemsQuery, signal?: AbortSignal): Promise<RecordableItem[]> => {
    const session = getSession();
    if (!session || !isFullList(query)) return download(projectId, query, signal);

    try {
      const items = await download(projectId, query, signal);
      // Si la copia no se puede guardar, la lista igual se muestra: solo se pierde el modo sin conexión.
      if (isSameSession(session, signal)) await cache.save(session.userId, projectId, items).catch(() => undefined);
      return items;
    } catch (error) {
      if (!isConnectionError(error)) throw error;
      const cached = await cache.read(session.userId, projectId);
      if (!cached) throw error;
      return cached;
    }
  };
}
