import { ContactUsData } from "@/types/contact-us.types";
import api from "./api";

export const contactUsService = {
  async postContactUs(data: ContactUsData): Promise<void> { 
    const response = await api.post("/admin/contact-us", data);
    return response.data;
  }
,
async getContactUs(): Promise<ContactUsData>{
  const response = await api.get("/admin/contact-us");
  return response.data.data;
}
}