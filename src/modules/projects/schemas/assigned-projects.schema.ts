import { z } from 'zod';

import { projectListItemSchema } from '@/modules/projects/schemas/project-list.schema';

export const assignedProjectListSchema = z.array(projectListItemSchema);

export const assignedProjectsResponseSchema = z.object({ data: assignedProjectListSchema });
