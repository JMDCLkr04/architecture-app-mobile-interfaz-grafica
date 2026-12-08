import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { residentKeys } from '@/lib/query/keys/residents.keys';
import { assignResident } from '@/modules/projects/services/project-api.dependencies';
import type { AssignResidentPayload } from '@/modules/projects/schemas/assign-resident.schema';

export function useAssignResident(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AssignResidentPayload) => assignResident(projectId, payload),
    onSuccess: ({ message }) => {
      void queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true });
      void queryClient.invalidateQueries({ queryKey: residentKeys.all });
      Toast.show({ type: 'success', text1: message });
    },
  });
}
