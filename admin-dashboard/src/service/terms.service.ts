import { Terms } from "@/types/terms.types";
import api from "./api";

export const termsService = {
  async postTerms(data: Terms): Promise<void> {
    const response = await api.post("/admin/terms-and-conditions", data);
    return response.data;
  },

  async getTerms(): Promise<Terms> {
    const response = await api.get("/admin/terms-and-conditions");
    return response.data.data;
  },
};
