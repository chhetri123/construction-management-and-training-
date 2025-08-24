import { constructionOfferService } from "@/service/constructionOffer.service";
import { ConstructionOfferData } from "@/types/construction-offer.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const OfferKeys = {
  all: ["constructionOffer"] as const,
  details: () => [...OfferKeys.all, "detail"] as const,
};

export const useGetConstructionOfferData = () => {
  return useQuery({
    queryKey: OfferKeys.details(),
    queryFn: () => constructionOfferService.getConstructionOfferData(),
  });
};

export const useUpdateConstructionOfferData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (formData: ConstructionOfferData) => {
      return constructionOfferService.updateOfferData(formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: OfferKeys.details() });
      toast.success("Offer page data updated successfully!");
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to update Offer page data. Please try again."
      );
    },
  });
};
