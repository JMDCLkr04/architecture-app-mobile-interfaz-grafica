import { z } from 'zod';

export const loginResponseSchema = z.object({
  data: z.object({
    token: z.string().min(1),
    user: z.object({
      id: z.string().min(1),
      email: z.string(),
      fullName: z.string(),
      roles: z.array(z.string()),
    }),
  }),
});

export type LoginResponse = z.infer<typeof loginResponseSchema>['data'];
