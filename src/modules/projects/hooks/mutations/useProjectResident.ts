import { useAssignResident } from '@/modules/projects/hooks/mutations/useAssignResident';
import { useRemoveResident } from '@/modules/projects/hooks/mutations/useRemoveResident';

export function useProjectResident(projectId: string) {
  const assignMutation = useAssignResident(projectId);
  const removeMutation = useRemoveResident(projectId);

  return {
    isSaving: assignMutation.isPending || removeMutation.isPending,
    assign: (residentId: string) => assignMutation.mutate({ residentId }),
    remove: () => removeMutation.mutate(),
  };
}
