import type { z } from 'zod';

import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';
import type { projectListItemSchema, projectSyncBatchSchema } from '@/modules/projects/schemas/project-list.schema';

export type ProjectListItem = z.infer<typeof projectListItemSchema>;
export type ProjectSyncBatch = z.infer<typeof projectSyncBatchSchema>;

export interface ProjectListSnapshot {
  projects: ProjectListItem[];
  lastSyncedAt: number;
}

export interface ProjectListReader {
  read(userId: string, status?: ProjectStatus): Promise<ProjectListSnapshot | null>;
}

export interface ProjectListRepository extends ProjectListReader {
  readCheckpoint(userId: string): Promise<string | null>;
  applyChanges(
    userId: string,
    checkpoint: string | null,
    batch: ProjectSyncBatch,
    canWrite: () => boolean,
  ): Promise<boolean>;
  remove(userId: string, canWrite?: () => boolean): Promise<boolean>;
}
