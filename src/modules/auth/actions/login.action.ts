import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { loginResponseSchema } from '@/modules/auth/schemas/login.schema';
import type { LoginResponse } from '@/modules/auth/schemas/login.schema';

export interface LoginPayload {
  email: string;
  password: string;
}

export async function loginAction(payload: LoginPayload): Promise<LoginResponse> {
  const response = await api.post<unknown>('/auth/login', payload);
  return parseResponse(
    loginResponseSchema,
    response.data,
    'El servidor devolvió una respuesta inválida al iniciar sesión.',
  ).data;
}
