import { z } from 'zod';

import { projectListItemSchema } from '@/modules/projects/schemas/project-list.schema';

export const assignedProjectsResponseSchema = z.object({ data: z.array(projectListItemSchema) });
