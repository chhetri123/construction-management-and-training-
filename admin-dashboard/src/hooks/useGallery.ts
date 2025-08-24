import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { galleryService } from "@/service/gallery.service";
import { GalleryForm, GalleryDeleteRequest } from "@/types/gallery.types";
import toast from "react-hot-toast";

export const galleryKeys = {
  all: ["gallery"] as const,
  details: () => [...galleryKeys.all, "detail"] as const,
};

export const useGetGalleryData = () => {
  return useQuery({
    queryKey: galleryKeys.details(),
    queryFn: () => galleryService.getGalleryData(),
  });
};

export const useUpdateGalleryData = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (galleryData: GalleryForm) =>
      galleryService.updateGalleryData(galleryData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: galleryKeys.details() });
      toast.success("Gallery updated successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update gallery");
    },
  });
};

export const useDeleteGalleryImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (deleteRequest: GalleryDeleteRequest) =>
      galleryService.deleteImage(deleteRequest),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: galleryKeys.details() });
      toast.success("Image deleted successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to delete image");
    },
  });
};
