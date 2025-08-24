import { aboutServices } from "@/service/about.service";
import { AboutData } from "@/types/about.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const aboutKeys = {
  all: ["about"] as const,
  details: () => [...aboutKeys.all, "detail"] as const,
};

export const useGetAboutData = () => {
  return useQuery({
    queryKey: aboutKeys.details(),
    queryFn: () => aboutServices.getAboutData(),
  });
};

export const useUpdateAboutData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (formData: AboutData) => {
      return aboutServices.updateAboutData(formData);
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
