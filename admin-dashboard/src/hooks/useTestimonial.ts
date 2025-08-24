import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { testimonialServices } from "@/service/testimonial.service";
import toast from "react-hot-toast";

export const usePostTestimonials = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: testimonialServices.postTestimonials,
    onSuccess: () => {
      toast.success("Testimonial created successfully!");
      queryClient.invalidateQueries({ queryKey: ["testimonials"] });
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to create testimonial"
      );
    },
  });
};

export const useGetTestimonials = (page: number = 1, limit: number = 10) => {
  return useQuery({
    queryKey: ["testimonials", page, limit],
    queryFn: () => testimonialServices.getTestimonials(page, limit),
  });
};

export const useGetTestimonialById = (id: string) => {
  return useQuery({
    queryKey: ["testimonial", id],
    queryFn: () => testimonialServices.getTestimonialById(id),
    enabled: !!id,
  });
};

export const useDeleteTestimonial = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => testimonialServices.deleteTestimonial(id),
    onSuccess: () => {
      toast.success("Testimonial deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["testimonials"] });
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to delete testimonial"
      );
    },
  });
};

export const useUpdateTestimonials = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (testimonial: { id: string; data: any }) => {
      const response = await testimonialServices.updateTestimonial(
        testimonial.id,
        testimonial.data
      );
      return response;
    },
    onSuccess: () => {
      toast.success("Testimonial updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["testimonials"] });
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
