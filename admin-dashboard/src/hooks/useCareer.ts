import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { careerService } from "../service/career.service";
import { Career, CareerQueryParams } from "@/types/career.types";
import toast from "react-hot-toast";

export const usePostCareer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: careerService.postCareer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["careers"] });
      toast.success("Career page data updated successfully!");
    },
  });
};

export const useUpdateCareer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Career) => {
      const response = await careerService.updateCareer(
        data._id as string,
        data
      );
      return response;
    },
    onSuccess: () => {
      toast.success("Career page data updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["careers"] });
    },
  });
};

export const useGetCareers = (params?: CareerQueryParams) => {
  return useQuery({
    queryKey: ["careers", params],
    queryFn: () => careerService.getCareers(params),
  });
};

export const useCareerById = (id: string) => {
  return useQuery({
    queryKey: ["career", id],
    queryFn: () => careerService.getCareerById(id),
    enabled: !!id,
  });
};

export const useDeleteCareer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await careerService.deleteCareer(id);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["careers"] });
      toast.success("Career deleted successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response.data.message || "Failed to delete career");
    },
  });
};
