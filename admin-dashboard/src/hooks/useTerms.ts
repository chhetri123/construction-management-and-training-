import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { termsService } from "@/service/terms.service";
import toast from "react-hot-toast";

export const usePostTerms = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: termsService.postTerms,
    onSuccess: () => {
      toast.success("Terms and conditions updated successfully!");
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to update terms and conditions"
      );
    },
  });
};

export const useGetTerms = () => {
  return useQuery({
    queryKey: ["terms"],
    queryFn: () => termsService.getTerms(),
  });
};
