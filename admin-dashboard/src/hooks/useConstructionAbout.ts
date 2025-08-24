import { constructionAboutService } from "@/service/constructionAbout.service";
import { ConstructionAboutData } from "@/types/construction-about.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const aboutKeys = {
  all: ["constuctionAbout"] as const,
  details: () => [...aboutKeys.all, "detail"] as const,
};

export const useGetConstructionAboutData = () => {
  return useQuery({
    queryKey: aboutKeys.details(),
    queryFn: () => constructionAboutService.getConstructionAboutData(),
  });
};

export const useUpdateConstructionAboutData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (formData: ConstructionAboutData) => {
      return constructionAboutService.updateAboutData(formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: aboutKeys.details() });
      toast.success("About page data updated successfully!");
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to update about page data. Please try again."
      );
    },
  });
};
