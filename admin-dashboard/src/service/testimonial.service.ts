import { Testimonial, TestimonialResponse } from "@/types/testimonials.types";
import api from "./api";

export const testimonialServices = {
  async postTestimonials(testimonials: Testimonial): Promise<void> {
    const formData = new FormData();
    if (testimonials.image instanceof File) {
      formData.append("testimonial_img", testimonials.image);
      const response = await api.post("/admin/testimonial/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      testimonials.image = response.data.data;
    }
    const finalData = {
      ...testimonials,
      image: testimonials.image,
    };
    const response = await api.post("/admin/testimonial", finalData);
    return response.data;
  },

  async getTestimonials(
    page: number = 1,
    limit: number = 10
  ): Promise<TestimonialResponse> {
    const response = await api.get(
      `/admin/testimonial?page=${page}&limit=${limit}`
    );
    return response.data;
  },

  async getTestimonialById(id: string): Promise<Testimonial> {
    const response = await api.get(`/admin/testimonial/${id}`);
    return response.data.data;
  },

  async deleteTestimonial(id: string): Promise<void> {
    const response = await api.delete(`/admin/testimonial/${id}`);
    return response.data;
  },

  async updateTestimonial(id: string, testimonial: Testimonial): Promise<void> {
    const formData = new FormData();
    if (testimonial.image instanceof File) {
      formData.append("testimonial_img", testimonial.image);
      const response = await api.post("/admin/testimonial/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      testimonial.image = response.data.data;
    }
    const finalData = {
      ...testimonial,
      image: testimonial.image,
    };
    const response = await api.put(`/admin/testimonial/${id}`, finalData);
    return response.data;
  },
};
