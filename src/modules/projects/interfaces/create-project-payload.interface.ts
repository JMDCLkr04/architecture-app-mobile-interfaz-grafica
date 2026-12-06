import type { z } from 'zod';

import type { createProjectSchema } from '@/modules/projects/schemas/create-project.schema';

export type CreateProjectPayload = z.output<typeof createProjectSchema>;
