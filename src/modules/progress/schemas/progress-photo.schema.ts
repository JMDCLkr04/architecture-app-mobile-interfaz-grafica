import { z } from 'zod';

export const progressPhotoSchema = z.object({ id: z.string().min(1), url: z.string().min(1) });

