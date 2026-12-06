import type { z } from 'zod';

import type { projectStatusSchema } from '@/modules/projects/schemas/project-list.schema';

export type ProjectStatus = z.infer<typeof projectStatusSchema>;
