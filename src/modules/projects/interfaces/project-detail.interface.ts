import type { z } from 'zod';

import type { projectDetailSchema } from '@/modules/projects/schemas/project-detail.schema';

export type ProjectDetail = z.infer<typeof projectDetailSchema>;
