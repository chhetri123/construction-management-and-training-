import { ContactUs } from "@/types/contact.types";
import api from "./api";

const contactUsService = {
  contactUs: async (data: ContactUs) => {
    const response = await api.post("/public/contact", data);
    return response.data;
  },
};

export default contactUsService;
