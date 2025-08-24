import { News, NewsResponse } from "@/types/news.types";
import api from "./api";

export const newsServices={
    async postNews(news: News):Promise<void>{
        const formData= new FormData();
        if(news.image instanceof File){
            formData.append("news_image",news.image)
            const res= await api.post("/admin/news/upload",  formData, { headers: { "Content-Type": "multipart/form-data"} }
            )

            news.image= res.data.data
        }
        const finalData={...news, image: news.image};
        const response= await api.post("/admin/news", finalData)  
    return response.data  },

    async getNews(
    page: number = 1,
    limit: number = 10
  ): Promise<NewsResponse> {
    const response = await api.get(
      `/admin/news?page=${page}&limit=${limit}`
    );
    return response.data;
  },

    async getNewsById(id: string): Promise<News> {
    const response = await api.get(`/admin/news/${id}`);
    return response.data.data;
  },

  async deleteNews(id: string): Promise<void> {
    const response = await api.delete(`/admin/news/${id}`);
    return response.data;
  },
 async updateNews(id: string, news: News): Promise<void> {
    const formData = new FormData();
    if (news.image instanceof File) {
      formData.append("news_image", news.image);
      const response = await api.post("/admin/news/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      news.image = response.data.data;
    }
    const finalData = {
      ...news,
      image: news.image,
    };
    const response = await api.put(`/admin/news/${id}`, finalData);
    return response.data;
  },
}