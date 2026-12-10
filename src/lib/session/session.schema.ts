import { z } from 'zod';

import { USER_ROLES } from '@/lib/session/roles';

export const sessionSchema = z.object({
  token: z.string().min(1),
  userId: z.string().min(1),
  roles: z.array(z.enum(USER_ROLES)).min(1),
  fullName: z.string(),
  email: z.string(),
});

export type Session = z.infer<typeof sessionSchema>;
