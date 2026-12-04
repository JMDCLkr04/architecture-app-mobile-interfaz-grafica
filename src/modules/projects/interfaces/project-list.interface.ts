import { z } from 'zod';

import type { Project } from '@/modules/projects/interfaces/project.interface';

export const projectListItemSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  location: z.string(),
  status: z.enum(['in_progress', 'completed']),
});

export type ProjectListItem = Pick<Project, 'id' | 'name' | 'location' | 'status'>;

export interface ProjectListSnapshot {
  projects: ProjectListItem[];
  lastSyncedAt: number;
}

export interface ProjectListRepository {
  read(userId: string): Promise<ProjectListSnapshot | null>;
  replace(
    userId: string,
    projects: ProjectListItem[],
    canWrite: () => boolean,
  ): Promise<ProjectListSnapshot | null>;
  remove(userId: string, canWrite: () => boolean): Promise<boolean>;
}
