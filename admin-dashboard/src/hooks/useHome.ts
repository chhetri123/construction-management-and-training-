import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { homeService } from "@/service/home.service";
import toast from "react-hot-toast";
import { Banner } from "@/types/home.types";

export const homeKeys = {
  all: ["home"] as const,
  details: () => [...homeKeys.all, "detail"] as const,
};

export const useHomeData = () => {
  return useQuery({
    queryKey: homeKeys.details(),
    queryFn: () => homeService.getHomeData(),
  });
};

export const useUpdateHomeData = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      const homeData = {
        about: {
          aboutTitle: formData.get("aboutTitle") as string,
          aboutDescription: formData.get("aboutDescription") as string,
          aboutImage: formData.get("aboutImage") as string,
        },
        banner: [] as Banner[],
        clients: [] as string[],
      };

      // Extract banner data
      let bannerIndex = 0;
      while (formData.get(`bannerTitles[${bannerIndex}]`)) {
        homeData.banner.push({
          bannerTitle: formData.get(`bannerTitles[${bannerIndex}]`) as string,
          bannerDescription: formData.get(
            `bannerDescriptions[${bannerIndex}]`
          ) as string,
          bannerImage: formData.get(`bannerImages[${bannerIndex}]`) as string,
          bannerSubtitle: formData.get(
            `bannerSubtitle[${bannerIndex}]`
          ) as string,
        });
        bannerIndex++;
      }

      // Extract clients data
      let clientIndex = 0;
      while (formData.get(`clients[${clientIndex}]`)) {
        homeData.clients.push(
          formData.get(`clients[${clientIndex}]`) as string
        );
        clientIndex++;
      }

      return homeService.updateHomeData(homeData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: homeKeys.details() });
      toast.success("Home page data updated successfully!");
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to update home page data"
      );
    },
  });
};
