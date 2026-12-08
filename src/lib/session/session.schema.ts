import { z } from 'zod';

import { toUserRoles } from '@/lib/session/roles';
import type { Session } from '@/lib/session/session.interface';

// Una sesión guardada antes de conocer roles y perfil obliga a iniciar sesión de nuevo.
const rolesSchema = z.unknown().transform((value, context) => {
  const roles = toUserRoles(value);
  if (roles) return roles;

  context.addIssue({ code: 'custom', message: 'La sesión guardada no tiene roles válidos.' });
  return z.NEVER;
});

export const storedSessionSchema = z.object({
  token: z.string().min(1),
  userId: z.string().min(1),
  roles: rolesSchema,
  fullName: z.string(),
  email: z.string(),
});

export function parseStoredSession(value: string | null): Session | null {
  if (!value) return null;

  try {
    const parsed = storedSessionSchema.safeParse(JSON.parse(value));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
