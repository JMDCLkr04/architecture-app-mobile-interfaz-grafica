import type { z } from 'zod';

import type { projectOverviewSchema } from '@/modules/projects/schemas/project-overview.schema';

export type ProjectOverview = z.infer<typeof projectOverviewSchema>;

export type ProjectOverviewIndex = Record<string, ProjectOverview>;
