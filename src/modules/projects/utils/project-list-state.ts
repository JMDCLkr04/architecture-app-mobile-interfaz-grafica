import type { ProjectListItem, ProjectListSnapshot } from '@/modules/projects/interfaces/project-list.interface';
import type { ProjectListSync } from '@/modules/projects/services/refresh-projects.service';

interface LocalRead {
  data: ProjectListSnapshot | null | undefined;
  error: Error | null;
  isLoading: boolean;
  isFetching: boolean;
}

interface RemoteSync {
  data: ProjectListSync | null | undefined;
  error: Error | null;
  isFetching: boolean;
  isPaused: boolean;
}

export interface ProjectListState {
  data: ProjectListItem[] | undefined;
  isLoading: boolean;
  isRefreshing: boolean;
  isRefreshPaused: boolean;
  readError: Error | null;
  syncError: Error | null;
  lastSyncedAt: number | null;
}

// Une la copia de SQLite con el estado de la sincronización en lo que la pantalla necesita mostrar.
export function resolveProjectListState(local: LocalRead, remote: RemoteSync): ProjectListState {
  if (remote.data?.status === 'revoked') return revokedState(remote.data.error, remote.isPaused);

  const snapshot = local.data ?? null;
  return {
    data: snapshot?.projects,
    isLoading: local.isLoading || (snapshot === null && local.error === null && remote.isFetching),
    isRefreshing: snapshot !== null && (local.isFetching || remote.isFetching),
    isRefreshPaused: remote.isPaused,
    readError: local.error,
    syncError: remote.error,
    lastSyncedAt: snapshot?.lastSyncedAt ?? null,
  };
}

// Sin acceso no se muestra la copia local aunque la lectura aún no se haya vaciado.
function revokedState(error: Error, isRefreshPaused: boolean): ProjectListState {
  return {
    data: undefined,
    isLoading: false,
    isRefreshing: false,
    isRefreshPaused,
    readError: null,
    syncError: error,
    lastSyncedAt: null,
  };
}
