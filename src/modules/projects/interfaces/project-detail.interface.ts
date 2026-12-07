import type { z } from 'zod';

import type { projectDetailSchema, projectResidentSchema } from '@/modules/projects/schemas/project-detail.schema';

export type ProjectDetail = z.infer<typeof projectDetailSchema>;
export type ProjectResident = z.infer<typeof projectResidentSchema>;
