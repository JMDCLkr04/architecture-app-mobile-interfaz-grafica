import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { loginResponseSchema } from '@/modules/auth/schemas/login.schema';
import type { LoginResponse } from '@/modules/auth/schemas/login.schema';

export interface LoginPayload {
  email: string;
  password: string;
}

export async function loginAction(payload: LoginPayload): Promise<LoginResponse> {
  const response = await api.post<unknown>('/auth/login', payload);
  const parsed = loginResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al iniciar sesión.');

  return parsed.data.data;
}
