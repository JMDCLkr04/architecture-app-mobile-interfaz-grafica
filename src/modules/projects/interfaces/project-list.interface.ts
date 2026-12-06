import { z } from 'zod';

import type { Project, ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export const projectListItemSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  location: z.string(),
  status: z.enum(['in_progress', 'completed']),
});

export type ProjectListItem = Pick<Project, 'id' | 'name' | 'location' | 'status'>;

export interface ProjectSyncBatch {
  projects: (ProjectListItem & { isActive: boolean; createdAt: string })[];
  nextSince: string;
  mode: 'full' | 'delta';
}

export interface ProjectListSnapshot {
  projects: ProjectListItem[];
  lastSyncedAt: number;
}

export interface ProjectListReader {
  read(userId: string, status?: ProjectStatus): Promise<ProjectListSnapshot | null>;
}

export interface ProjectListRepository extends ProjectListReader {
  readSyncSince(userId: string): Promise<string | null>;
  applyChanges(
    userId: string,
    since: string | null,
    batch: ProjectSyncBatch,
    canWrite: () => boolean,
  ): Promise<number | null>;
  remove(userId: string, canWrite: () => boolean): Promise<boolean>;
}
