import api from "./api";
import {
  ConstructionHomeData,
  ConstructionHomeDataResponse,
} from "@/types/construction-home.types";

export const constructionHomeService = {
  async getConstructionHomeData(): Promise<ConstructionHomeData> {
    const response = await api.get<ConstructionHomeDataResponse>(
      "/admin/construction/home"
    );
    return response.data.data;
  },

  async uploadFile(file: File, fieldName: string): Promise<string> {
    const formData = new FormData();
    formData.append(fieldName, file);
    const response = await api.post(
      "/admin/construction/home/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
      return response.data.data;
  },

  async updateHomeData(
    data: ConstructionHomeData
  ): Promise<ConstructionHomeData> {
    if (data.image instanceof File) {
      const formData = new FormData();
      formData.append("constructionHome_image", data.image);
      const response = await api.post(
        "/admin/construction/home/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      data.image = response.data.data.image;
    }
    const response = await api.post<ConstructionHomeDataResponse>(
      "/admin/construction/home/",
      data
    );

    return response.data.data;
  },

};
