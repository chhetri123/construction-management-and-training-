import { newsServices } from "@/service/news.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const usePostNews=()=>{
    const queryClient= useQueryClient();
    return useMutation({
        mutationFn: newsServices.postNews,
        onSuccess:()=>{
                  toast.success("News created successfully!");
      queryClient.invalidateQueries({ queryKey: ["news"] });
        },
        onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to create news"
      );
    },
    })
}


export const useGetNews = (page: number = 1, limit: number = 10) => {
  return useQuery({
    queryKey: ["news", page, limit],
    queryFn: () => newsServices.getNews(page, limit),
  });
};

export const useGetNewsById = (id: string) => {
  return useQuery({
    queryKey: ["news", id],
    queryFn: () => newsServices.getNewsById(id),
    enabled: !!id,
  });
};



export const useDeleteNews = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => newsServices.deleteNews(id),
    onSuccess: () => {
      toast.success("News deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["news"] });
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to delete testimonial"
      );
    },
  });
};

export const useUpdateNews = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (news: { id: string; data: any }) => {
      const response = await newsServices.updateNews(
        news.id,
        news.data
      );
      return response;
    },
    onSuccess: () => {
      toast.success("News updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["news"] });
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