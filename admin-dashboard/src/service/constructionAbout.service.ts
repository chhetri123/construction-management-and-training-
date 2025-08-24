import { ConstructionAboutData, ConstructionAboutDataResponse } from "@/types/construction-about.types";
import api from "./api";

export const constructionAboutService = {
  async getConstructionAboutData(): Promise<ConstructionAboutData> {
    const response = await api.get<ConstructionAboutDataResponse>("/admin/construction/about");
    return response.data.data;
  },

  async uploadFile(file: File,): Promise<string> {
    const formData = new FormData();
    formData.append("constructionAbout_image", file);
    const response = await api.post("/admin/construction/about/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  async updateAboutData(data: ConstructionAboutData): Promise<ConstructionAboutData> {
    const response = await api.post<ConstructionAboutData>("/admin/construction/about", data);
    return response.data;
  },


};
