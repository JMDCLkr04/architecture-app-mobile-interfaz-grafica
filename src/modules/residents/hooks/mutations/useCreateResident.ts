import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { residentKeys } from '@/lib/query/keys/residents.keys';
import { saveResident } from '@/modules/residents/services/resident-api.dependencies';
import type { CreateResidentPayload } from '@/modules/residents/schemas/create-resident.schema';

export function useCreateResident() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateResidentPayload) => saveResident(payload),
    onSuccess: ({ message }) => {
      void queryClient.invalidateQueries({ queryKey: residentKeys.all });
      Toast.show({ type: 'success', text1: message });
    },
  });
}
