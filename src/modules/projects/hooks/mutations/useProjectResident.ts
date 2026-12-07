import { useAssignResident } from '@/modules/projects/hooks/mutations/useAssignResident';
import { useRemoveResident } from '@/modules/projects/hooks/mutations/useRemoveResident';
import type { AssignResidentPayload } from '@/modules/projects/schemas/assign-resident.schema';

export function useProjectResident(projectId: string) {
  const assignMutation = useAssignResident(projectId);
  const removeMutation = useRemoveResident(projectId);

  return {
    isSaving: assignMutation.isPending || removeMutation.isPending,
    assign: (payload: AssignResidentPayload, onAssigned: () => void) =>
      assignMutation.mutate(payload, { onSuccess: onAssigned }),
    remove: () => removeMutation.mutate(),
  };
}
