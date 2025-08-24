import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { policiesService } from "@/service/policies.service";
import toast from "react-hot-toast";

export const usePostPolicies = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: policiesService.postPolicies,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["policies"] });
      toast.success("Policies updated successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update policies");
    },
  });
};

export const useGetPolicies = () => {
  return useQuery({
    queryKey: ["policies"],
    queryFn: () => policiesService.getPolicies(),
  });
};
