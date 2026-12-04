import { z } from 'zod';

import { projectListItemSchema } from '@/modules/projects/interfaces/project-list.interface';
import type { ProjectListSnapshot } from '@/modules/projects/interfaces/project-list.interface';

const rowSchema = z.union([
  projectListItemSchema.extend({ refreshed_at: z.number().int().nonnegative() }),
  z.object({
    refreshed_at: z.number().int().nonnegative(),
    id: z.null(),
    name: z.null(),
    location: z.null(),
    status: z.null(),
  }),
]);

export function mapProjectListRows(rows: unknown[]): ProjectListSnapshot | null {
  const parsed = z.array(rowSchema).safeParse(rows);
  if (!parsed.success) throw new Error('No se pudieron leer los proyectos guardados.');

  const [first] = parsed.data;
  if (!first) return null;

  return {
    projects: parsed.data.flatMap(({ refreshed_at, ...project }) =>
      project.id === null ? [] : [project],
    ),
    lastSyncedAt: first.refreshed_at,
  };
}
