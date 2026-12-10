import type { LocalPhoto } from '@/lib/media/local-photo.interface';
import type { PhotoChanges } from '@/modules/progress/interfaces/photo-changes.interface';
import type { ProgressEntry } from '@/modules/progress/interfaces/progress-entry.interface';
import type {
  ProgressMutationResponse,
  UpdateProgressPayload,
} from '@/modules/progress/interfaces/progress-payload.interface';
import type { ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';
import { toUpdateProgressPayload } from '@/modules/progress/utils/progress.mapper';

interface UpdateProgressDependencies {
  saveChanges: (
    projectId: string,
    progressId: string,
    payload: UpdateProgressPayload,
    photoUris: string[],
  ) => Promise<ProgressMutationResponse>;
  compress: (photo: LocalPhoto) => Promise<string>;
}

export function createUpdateProgress({ saveChanges, compress }: UpdateProgressDependencies) {
  return async (
    projectId: string,
    entry: ProgressEntry,
    form: ProgressFormValues,
    photoChanges: PhotoChanges,
  ): Promise<ProgressMutationResponse> => {
    const photoUris = await Promise.all(photoChanges.newPhotos.map(compress));
    const payload = toUpdateProgressPayload(form, entry, photoChanges, new Date());
    return saveChanges(projectId, entry.id, payload, photoUris);
  };
}
