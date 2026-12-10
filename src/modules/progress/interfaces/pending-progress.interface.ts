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
