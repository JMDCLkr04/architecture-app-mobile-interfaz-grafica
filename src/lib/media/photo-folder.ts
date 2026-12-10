import { Directory, File, Paths } from 'expo-file-system';

const ROOT_FOLDER = 'pending-photos';

// La caché la puede limpiar el sistema: las fotos que esperan envío se copian a documentos.
export async function copyToPhotoFolder(folderName: string, uris: string[]): Promise<string[]> {
  const folder = new Directory(Paths.document, ROOT_FOLDER, folderName);
  folder.create({ intermediates: true, idempotent: true });

  return Promise.all(
    uris.map(async (uri, index) => {
      const target = new File(folder, `photo-${index + 1}.jpg`);
      await new File(uri).copy(target, { overwrite: true });
      return target.uri;
    }),
  );
}

export function deletePhotoFolder(folderName: string): void {
  const folder = new Directory(Paths.document, ROOT_FOLDER, folderName);
  if (folder.exists) folder.delete();
}
