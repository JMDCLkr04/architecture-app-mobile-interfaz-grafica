import { compressPhoto } from '@/lib/media/compress-photo';
import { updateProgressAction } from '@/modules/progress/actions/update-progress.action';
import type { PhotoChanges } from '@/modules/progress/interfaces/photo-changes.interface';
import type { ProgressEntry } from '@/modules/progress/interfaces/progress-entry.interface';
import type { ProgressMutationResponse } from '@/modules/progress/interfaces/progress-payload.interface';
import type { ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';
import { toUpdateProgressPayload } from '@/modules/progress/utils/progress.mapper';

export async function updateProgress(
  projectId: string,
  entry: ProgressEntry,
  form: ProgressFormValues,
  photoChanges: PhotoChanges,
): Promise<ProgressMutationResponse> {
  const photoUris = await Promise.all(photoChanges.newPhotos.map(compressPhoto));
  const payload = toUpdateProgressPayload(form, entry, photoChanges, new Date());
  return updateProgressAction(projectId, entry.id, payload, photoUris);
}
