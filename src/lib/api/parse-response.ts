import type { z } from 'zod';

import { ApiError } from '@/lib/api/error';

// Valida la respuesta del servidor antes de que llegue a la app; si no cumple el contrato, falla con un mensaje claro.
export function parseResponse<T>(schema: z.ZodType<T>, body: unknown, errorMessage: string): T {
  const parsed = schema.safeParse(body);
  if (!parsed.success) throw new ApiError(errorMessage);
  return parsed.data;
}
