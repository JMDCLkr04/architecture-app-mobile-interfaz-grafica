import { z } from 'zod';

export const pageMetadataSchema = z.object({
  page: z.number().int(),
  totalPages: z.number().int(),
});

export interface Page<T> {
  items: T[];
  page: number;
  totalPages: number;
}

// Convierte la respuesta paginada del backend ({ data, metadata }) en una página de la app.
export function toPage<T>({ data, metadata }: { data: T[]; metadata: z.infer<typeof pageMetadataSchema> }): Page<T> {
  return { items: data, page: metadata.page, totalPages: metadata.totalPages };
}
