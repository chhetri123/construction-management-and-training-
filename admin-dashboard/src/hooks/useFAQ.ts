import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { faqService } from "@/service/faq.service";
import toast from "react-hot-toast";

export const usePostFAQ = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: faqService.postFAQ,
    onSuccess: () => {
      toast.success("FAQ updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["faq"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update FAQ");
    },
  });
};

export const useGetFAQ = () => {
  return useQuery({
    queryKey: ["faq"],
    queryFn: () => faqService.getFAQ(),
  });
};
