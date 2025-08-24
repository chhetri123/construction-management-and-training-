import { ConstructionOfferData, ConstructionOfferDataResponse } from "@/types/construction-offer.types";
import api from "./api";

export const constructionOfferService = {
  async getConstructionOfferData(): Promise<ConstructionOfferData> {
    const response = await api.get<ConstructionOfferDataResponse>("/admin/construction/offer");
    return response.data.data;
  },

async uploadFiles(file: File, fieldName: string): Promise<string> {
  const formData = new FormData()
  formData.append(fieldName, file); 
  const response = await api.post("/admin/construction/offer/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

    return response.data.data;
}
,

  async updateOfferData(data: ConstructionOfferData): Promise<ConstructionOfferData> {
    const response = await api.post<ConstructionOfferData>("/admin/construction/offer", data);
    return response.data;
  },

};
