type FormValue = string | number | string[] | undefined;

// Los campos van como texto y los arreglos repiten la clave, como los espera el backend.
export function toProgressFormData(fields: Record<string, FormValue>, photoUris: string[]): FormData {
  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
    if (value === undefined) return;
    const values = Array.isArray(value) ? value : [value];
    values.forEach((item) => formData.append(key, String(item)));
  });
  photoUris.forEach((uri, index) => {
    // React Native envía el archivo a partir de { uri, name, type }; el tipo de FormData no lo describe.
    formData.append('photos', { uri, name: `photo-${index + 1}.jpg`, type: 'image/jpeg' } as unknown as Blob);
  });
  return formData;
}
