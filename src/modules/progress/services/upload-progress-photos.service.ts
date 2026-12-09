import type { LocalPhoto } from '@/lib/media/local-photo.interface';
import type { ProgressMutationResponse } from '@/modules/progress/interfaces/progress-payload.interface';

interface UploadProgressPhotosDependencies {
  compress: (photo: LocalPhoto) => Promise<string>;
  upload: (projectId: string, progressId: string, fileUris: string[]) => Promise<ProgressMutationResponse>;
}

export function createUploadProgressPhotos({ compress, upload }: UploadProgressPhotosDependencies) {
  return async (projectId: string, progressId: string, photos: LocalPhoto[]): Promise<ProgressMutationResponse> => {
    const fileUris = await Promise.all(photos.map(compress));
    return upload(projectId, progressId, fileUris);
  };
}
