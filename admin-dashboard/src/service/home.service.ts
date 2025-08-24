import { HomeData, HomeDataResponse } from "@/types/home.types";
import api from "./api";

export const homeService = {
  async getHomeData(): Promise<HomeData> {
    const response = await api.get<HomeDataResponse>("/admin/homepage");
    return response.data.data;
  },

  async uploadFiles(
    formData: FormData
  ): Promise<{ bannerImage?: string; clients?: string; aboutImage?: string }> {
    const response = await api.post("/admin/homepage/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  async uploadSingleFile(file: File, fieldName: string): Promise<string> {
    const formData = new FormData();
    formData.append(fieldName, file);
    const response = await api.post("/admin/homepage/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data.data[fieldName];
  },

  async updateHomeData(data: HomeData): Promise<HomeData> {
    const response = await api.post<HomeData>("/admin/homepage", data);
    return response.data;
  },
};
