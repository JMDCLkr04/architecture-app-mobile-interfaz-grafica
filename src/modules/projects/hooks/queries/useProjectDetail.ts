import { ApiError } from "@/lib/api/error"
import { projectKeys } from "@/lib/query/keys/projects.keys"
import { useQuery } from "@tanstack/react-query"
import { getProjectAction } from "../../actions/get-project.action"
import { ProjectDetail } from "../../interfaces/project-detail.interface"

export const useProjectDetail = (id: string) => 
    useQuery<ProjectDetail, ApiError>({
        queryKey: projectKeys.detail(id),
        queryFn: () => getProjectAction(id),
        enabled: !!id
    })
