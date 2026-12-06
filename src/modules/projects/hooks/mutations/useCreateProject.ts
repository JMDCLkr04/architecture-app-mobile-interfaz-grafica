import { ApiError } from '@/lib/api/error';
import { ApiResponse } from '@/lib/api/interfaces/api-response.interface';
import { projectKeys } from '@/lib/query/keys/projects.keys';
import { getSession } from '@/lib/session';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import { createProjectAction } from '../../actions/create-project.action';
import { CreateProjectForm } from '../../schemas/create-project.schema';

export const useCreateProject = () => {
  const queryClient = useQueryClient();

  return useMutation<ApiResponse<{ id: string }>, ApiError, CreateProjectForm, string | null>({
    mutationFn: createProjectAction,
    onMutate: () => getSession()?.userId ?? null,
    onSuccess: (res, _form, userId) => {
      if (userId) {
        void queryClient.invalidateQueries({ queryKey: projectKeys.refresh(userId), exact: true });
      }
      Toast.show({type: 'success', text1: res.message})
    },
  });
};
