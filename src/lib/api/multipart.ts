// Peticiones que suben archivos (fotos, Excel) como FormData.
export const MULTIPART_HEADERS = { 'Content-Type': 'multipart/form-data' } as const;

// React Native sube un archivo a partir de { uri, name, type } en lugar de un Blob; el tipo de FormData no lo describe.
export function toUploadFile(uri: string, name: string, type: string): Blob {
  return { uri, name, type } as unknown as Blob;
}
