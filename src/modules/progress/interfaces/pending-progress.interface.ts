import type { CreateProgressPayload } from '@/modules/progress/interfaces/progress-payload.interface';

// pending: espera conexión. failed: el servidor lo rechazó y el usuario debe descartarlo.
export type PendingProgressStatus = 'pending' | 'failed';

export interface PendingProgress {
  id: string;
  projectId: string;
  itemLabel: string;
  payload: CreateProgressPayload;
  photoUris: string[];
  status: PendingProgressStatus;
  errorMessage: string | null;
  createdAt: number;
}

export type NewPendingProgress = Pick<PendingProgress, 'id' | 'projectId' | 'itemLabel' | 'payload' | 'photoUris'>;

export interface PendingProgressReader {
  listByProject: (userId: string, projectId: string) => Promise<PendingProgress[]>;
  countByOwner: (userId: string) => Promise<number>;
}

export interface ProgressOutbox extends PendingProgressReader {
  add: (userId: string, entry: NewPendingProgress) => Promise<void>;
  listPending: (userId: string) => Promise<PendingProgress[]>;
  markFailed: (id: string, errorMessage: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
}
