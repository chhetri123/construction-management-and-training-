import { FAQ } from "@/types/faq.types";
import api from "./api";

export const faqService = {
  async postFAQ(data: FAQ): Promise<void> {
    const response = await api.post("/admin/faqs", data);
    return response.data;
  },

  async getFAQ(): Promise<FAQ> {
    const response = await api.get("/admin/faqs");
    return response.data.data;
  },
};
