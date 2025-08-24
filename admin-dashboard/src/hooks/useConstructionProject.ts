import { constructionProjectService } from "@/service/constructionProject.service";
import { ConstructionProjectData } from "@/types/construction-project.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const ProjectKeys = {
  all: ["constructionProject"] as const,
  details: () => [...ProjectKeys.all, "detail"] as const,
};

export const useGetConstructionProjectData = () => {
  return useQuery({
    queryKey: ProjectKeys.details(),
    queryFn: () => constructionProjectService.getConstructionProjectData(),
  });
};

export const useUpdateConstructionProjectData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (formData: ConstructionProjectData) => {
      return constructionProjectService.updateProjectData(formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ProjectKeys.details() });
      toast.success("Project page data updated successfully!");
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to update Project page data. Please try again."
      );
    },
  });
};
