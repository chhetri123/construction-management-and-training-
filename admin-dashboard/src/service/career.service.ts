import {
  Career,
  CareerQueryParams,
  CareerResponse,
} from "@/types/career.types";
import api from "./api";

export const careerService = {
  async postCareer(data: Career): Promise<void> {
    const response = await api.post("/admin/career", data);
    return response.data.data;
  },

  async updateCareer(id: string, data: Career): Promise<void> {
    const response = await api.put(`/admin/career/${id}`, data);
    return response.data.data;
  },
  async getCareers(params?: CareerQueryParams): Promise<CareerResponse> {
    const response = await api.get(`/admin/career`, { params });
    return response.data.data;
  },

  async getCareerById(id: string): Promise<CareerResponse> {
    const response = await api.get(`/admin/career/${id}`);
    return response.data;
  },

  async deleteCareer(id: string): Promise<void> {
    await api.delete(`/admin/career/${id}`);
  },
};
