import { AboutData, AboutDataResponse } from "@/types/about.types";
import api from "./api";

export const aboutServices = {
  async getAboutData(): Promise<AboutData> {
    const response = await api.get<AboutDataResponse>("/admin/about");
    return response.data.data;
  },

  async uploadSingleFile(file: File, fieldName: string): Promise<string> {
    const formData = new FormData();
    formData.append(fieldName, file);
    const response = await api.post("/admin/about/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data.data[fieldName];
  },

  async updateAboutData(data: AboutData): Promise<AboutData> {
    const response = await api.post<AboutDataResponse>("/admin/about", data);
    return response.data.data;
  },
};
