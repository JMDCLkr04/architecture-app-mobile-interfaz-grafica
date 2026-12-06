import { z } from 'zod';

export const projectStatusSchema = z.enum(['in_progress', 'completed']);
export const projectSyncCheckpointSchema = z.iso.datetime({ precision: 3 });

export const projectListItemSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  location: z.string(),
  status: projectStatusSchema,
});

export const projectSyncBatchSchema = z.object({
  projects: z.array(projectListItemSchema.extend({
    isActive: z.boolean(),
    createdAt: z.iso.datetime(),
  })),
  nextSince: projectSyncCheckpointSchema,
  mode: z.enum(['full', 'delta']),
});

export const projectSyncResponseSchema = z.object({ data: projectSyncBatchSchema });
