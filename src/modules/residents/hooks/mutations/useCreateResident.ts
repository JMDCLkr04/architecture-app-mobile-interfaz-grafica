import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { createResidentAction } from '@/modules/residents/actions/create-resident.action';
import type { CreateResidentPayload } from '@/modules/residents/schemas/create-resident.schema';

export function useCreateResident() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateResidentPayload) => createResidentAction(payload),
    onSuccess: ({ message }) => {
      void queryClient.invalidateQueries({ queryKey: residentKeys.all });
      Toast.show({ type: 'success', text1: message });
    },
  });
}
