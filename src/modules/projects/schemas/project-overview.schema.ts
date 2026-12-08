import { z } from 'zod';

export const projectOverviewSchema = z.object({
  projectId: z.string().min(1),
  progressPercent: z.number(),
  resident: z.object({ id: z.string().min(1), fullName: z.string() }).nullable(),
  lastProgressAt: z.iso.datetime().nullable(),
});

export const projectOverviewListResponseSchema = z.object({ data: z.array(projectOverviewSchema) });
