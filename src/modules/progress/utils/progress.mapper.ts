import type { Coordinates } from '@/lib/location';
import type { CreateProgressPayload } from '@/modules/progress/interfaces/progress-payload.interface';
import type { ProgressFormInput, ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';
import { toLocalDateString, toRecordedAt } from '@/modules/progress/utils/progress-date';

export function createEmptyProgressForm(now: Date): ProgressFormInput {
  return { budgetItemId: '', quantity: '', recordedDate: toLocalDateString(now), notes: '' };
}

export function toCreateProgressPayload(
  form: ProgressFormValues,
  now: Date,
  coordinates?: Coordinates,
): CreateProgressPayload {
  return {
    budgetItemId: form.budgetItemId,
    quantity: form.quantity,
    recordedAt: toRecordedAt(form.recordedDate, now),
    notes: form.notes,
    ...coordinates,
  };
}
