import type { z } from 'zod';

import { isConnectionError } from '@/lib/api/error';
import type { SnapshotRepository } from '@/lib/offline/snapshot.repository';
import type { Session } from '@/lib/session';

interface OfflineCopyDependencies {
  snapshots: SnapshotRepository;
  getSession: () => Session | null;
  isSameSession: (session: Session, signal?: AbortSignal) => boolean;
}

export interface OfflineCopyRequest<T> {
  key: string;
  schema: z.ZodType<T>;
  download: () => Promise<T>;
  signal?: AbortSignal;
}

// Pide los datos al servidor y guarda una copia; sin conexión responde con la última copia guardada.
export function createLoadWithOfflineCopy({ snapshots, getSession, isSameSession }: OfflineCopyDependencies) {
  return async function loadWithOfflineCopy<T>({ key, schema, download, signal }: OfflineCopyRequest<T>): Promise<T> {
    const session = getSession();
    if (!session) return download();

    try {
      const data = await download();
      // Si la copia no se puede guardar, los datos igual se muestran: solo se pierde el modo sin conexión.
      if (isSameSession(session, signal)) await snapshots.save(session.userId, key, data).catch(() => undefined);
      return data;
    } catch (error) {
      if (!isConnectionError(error)) throw error;
      const copy = schema.safeParse(await snapshots.read(session.userId, key));
      if (!copy.success) throw error;
      return copy.data;
    }
  };
}
