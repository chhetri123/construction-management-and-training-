import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { constructionHomeService } from "@/service/constructionhome.service";
import { ConstructionHomeData } from "@/types/construction-home.types";

export const constructionHomeKeys = {
  all: ["constructionhome"] as const,
  details: () => [...constructionHomeKeys.all, "detail"] as const,
};

export const useGetConstructionHome = () => {
  return useQuery({
    queryKey: ["constructionhome"],
    queryFn: () => constructionHomeService.getConstructionHomeData(),
  });
};


export const useUpdateConstructionHome = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (formData:ConstructionHomeData) => {
return constructionHomeService.updateHomeData(formData)
    
    },
    onSuccess: () => {
      toast.success("Home Page updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["constructionhome"] });
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong";
      toast.error(message);
    },
  });
};
