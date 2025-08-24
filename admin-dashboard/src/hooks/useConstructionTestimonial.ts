import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { constructionTestimonialServices } from "@/service/constructionTestimonial.service";

export const usePostConstructionTestimonials = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: constructionTestimonialServices.postConstructionTestimonials,
    onSuccess: () => {
      toast.success("Testimonial created successfully!");
      queryClient.invalidateQueries({ queryKey: ["constructiontestimonials"] });
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to create testimonial"
      );
    },
  });
};

export const useGetConstructionTestimonials = (page: number = 1, limit: number = 10) => {
  return useQuery({
    queryKey: ["constructiontestimonials", page, limit],
    queryFn: () => constructionTestimonialServices.getConstructionTestimonials(page, limit),
  });
};

export const useGetConstructionTestimonialById = (id: string) => {
  return useQuery({
    queryKey: ["constructiontestimonials", id],
    queryFn: () => constructionTestimonialServices.getConstructionTestimonialById(id),
    enabled: !!id,
  });
};

export const useDeleteConstructionTestimonial = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => constructionTestimonialServices.deleteTestimonial(id),
    onSuccess: () => {
      toast.success("Testimonial deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["constructiontestimonials"] });
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to delete testimonial"
      );
    },
  });
};

export const useUpdateConstructionTestimonials = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (testimonial: { id: string; data: any }) => {
      const response = await constructionTestimonialServices.updateConstructionTestimonial(
        testimonial.id,
        testimonial.data
      );
      return response;
    },
    onSuccess: () => {
      toast.success("Testimonial updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["constructiontestimonials"] });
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
