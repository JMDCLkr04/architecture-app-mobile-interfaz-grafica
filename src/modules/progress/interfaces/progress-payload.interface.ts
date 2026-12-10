export interface CreateProgressPayload {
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
