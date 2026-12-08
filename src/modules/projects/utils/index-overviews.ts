import type { ProjectOverview, ProjectOverviewIndex } from '@/modules/projects/interfaces/project-overview.interface';

export const indexOverviewsById = (overviews: ProjectOverview[]): ProjectOverviewIndex =>
  Object.fromEntries(overviews.map((overview) => [overview.projectId, overview]));
