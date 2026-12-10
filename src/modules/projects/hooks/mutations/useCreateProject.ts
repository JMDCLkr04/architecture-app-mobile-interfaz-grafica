import { mutationOptions, useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { isSameSession, useSessionStore } from '@/lib/session';
import { createProjectAction } from '@/modules/projects/actions/create-project.action';
import type { QueryClient } from '@tanstack/react-query';
import type { Session } from '@/lib/session';

export function useCreateProject() {
  return useMutation(projectCreationOptions(useQueryClient()));
}

export function projectCreationOptions(queryClient: QueryClient) {
  return mutationOptions({
    mutationFn: createProjectAction,
    // La sesión al enviar viaja como contexto para no refrescar la lista de otro usuario al terminar.
    onMutate: () => useSessionStore.getState().session,
    onSuccess: (res, _payload, session) => {
      if (session && isSameSession(session)) void restartProjectRefresh(queryClient, session);
      Toast.show({ type: 'success', text1: res.message });
    },
  });
}

async function restartProjectRefresh(queryClient: QueryClient, session: Session): Promise<void> {
  const filters = { queryKey: projectKeys.refresh(session.userId), exact: true };
  await queryClient.cancelQueries(filters);
  if (isSameSession(session)) await queryClient.invalidateQueries(filters);
}
