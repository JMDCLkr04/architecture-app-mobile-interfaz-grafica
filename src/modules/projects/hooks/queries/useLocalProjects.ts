import { useQuery } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import type { ProjectListReader } from '@/modules/projects/interfaces/project-list.interface';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export function useLocalProjects(
  reader: ProjectListReader,
  userId: string | null,
  status?: ProjectStatus,
) {
  return useQuery({
    queryKey: projectKeys.local(userId, status),
    queryFn: () => userId ? reader.read(userId, status) : null,
    enabled: userId !== null,
    networkMode: 'always',
    staleTime: Infinity,
    retry: false,
  });
}
