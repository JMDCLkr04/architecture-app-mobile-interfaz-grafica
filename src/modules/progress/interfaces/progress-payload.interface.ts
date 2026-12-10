export interface CreateProgressPayload {
  // Lo genera el teléfono: el servidor no duplica el avance si llega dos veces.
  id: string;
  budgetItemId: string;
  quantity: number;
  recordedAt: string;
  notes?: string;
  latitude: number;
  longitude: number;
}

export type UpdateProgressPayload = Partial<Pick<CreateProgressPayload, 'quantity' | 'recordedAt' | 'notes'>> & {
  removedPhotoIds: string[];
};

export interface ProgressMutationResponse {
  message: string;
}

export interface ProgressCreatedResponse extends ProgressMutationResponse {
  progressId: string;
}
