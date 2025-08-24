import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { contactUsService } from "@/service/contactus.service";

export const usePostContactUs = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: contactUsService.postContactUs,
    onSuccess: () => {
      toast.success("Contact Us updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["contactUs"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update Contact Us");
    },
  });
};

export const useGetContactUs = () => {
  return useQuery({
    queryKey: ["contactUs"],
    queryFn: contactUsService.getContactUs
  });
};  