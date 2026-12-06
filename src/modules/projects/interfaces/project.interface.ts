import type { z } from 'zod';

import type { projectStatusSchema } from '@/modules/projects/schemas/project-list.schema';

export type ProjectStatus = z.infer<typeof projectStatusSchema>;

export interface Project {
  id: string;
  name: string;
  location: string;
  client: string;
  startDate: string;
  durationDays: number;
  estimatedEndDate: string;
  totalBudget: number;
  status: ProjectStatus;
  createdAt: string;
}
