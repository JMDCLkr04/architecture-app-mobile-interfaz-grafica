import { ApiError } from "@/lib/api/error";
import { ApiResponse } from "@/lib/api/interfaces/api-response.interface";
import { progressKeys } from "@/lib/query/keys/progress.keys";
import { projectKeys } from "@/lib/query/keys/projects.keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { deleteBudgetAction } from "../../actions/delete-budget.action";

export const useDeleteBudget = (projectId: string) => {
    const queryClient = useQueryClient();

    return useMutation<ApiResponse<null>, ApiError, void>({
        mutationFn: () => deleteBudgetAction(projectId),
        onSuccess: (res) => {
            void queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true });
            void queryClient.invalidateQueries({ queryKey: progressKeys.all });
            Toast.show({type: 'success', text1: res.message})
        }
    });
};
