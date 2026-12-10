import type { z } from 'zod';

import type { projectListItemSchema } from '@/modules/projects/schemas/project-list.schema';

export type ProjectListItem = z.infer<typeof projectListItemSchema>;
