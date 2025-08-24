import api from "./api";
import { ConstructionTestimonialData, ConstructionTestimonialDataResponse } from "@/types/construction-testimonial.types";

export const constructionTestimonialServices = {
  async postConstructionTestimonials(testimonials: ConstructionTestimonialData): Promise<void> {
    const formData = new FormData();
    if (testimonials.image instanceof File) {
      formData.append("constructionTestimonial_image", testimonials.image);
      const response = await api.post("/admin/construction/testimonial/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      testimonials.image = response.data.data;
    }
    const finalData = {
      ...testimonials,
      image: testimonials.image,
    };
    const response = await api.post("/admin/construction/testimonial", finalData);
    return response.data;
  },

  async getConstructionTestimonials(
    page: number = 1,
    limit: number = 10
  ): Promise<ConstructionTestimonialDataResponse> {
    const response = await api.get(
      `/admin/construction/testimonial`
    );
    return response.data;
  },

  async getConstructionTestimonialById(id: string): Promise<ConstructionTestimonialData> {
    const response = await api.get(`/admin/construction/testimonial/${id}`);
    return response.data.data;
  },

  async deleteTestimonial(id: string): Promise<void> {
    const response = await api.delete(`/admin/construction/testimonial/${id}`);
    return response.data;
  },

  async updateConstructionTestimonial(id: string, testimonial: ConstructionTestimonialData): Promise<void> {
    const formData = new FormData();
    if (testimonial.image instanceof File) {
      formData.append("constructionTestimonial_image", testimonial.image);
      const response = await api.post("/admin/construction/testimonial/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      testimonial.image = response.data.data;
    }
    const finalData = {
      ...testimonial,
      image: testimonial.image,
    };
    const response = await api.put(`/admin/construction/testimonial/${id}`, finalData);
    return response.data;
  },
};
