import api from "./api";
import {
  EnrollmentQueryParams,
  EnrollmentResponse,
} from "@/types/student.types";

export const EnrollmentService = {
  getEnrollments: async (
    params?: EnrollmentQueryParams
  ): Promise<EnrollmentResponse> => {
    const response = await api.get("/enroll", { params });
    return response.data;
  },

  getEnrollmentById: async (
    id: string | number
  ): Promise<EnrollmentResponse> => {
    const response = await api.get(`/enroll/${id}`);
    return response.data;
  },

  createEnrollment: async (
    data: Partial<EnrollmentResponse>
  ): Promise<EnrollmentResponse> => {
    const response = await api.post("/enroll", data);
    return response.data;
  },

  updateEnrollment: async (
    id: string | number,
    data: Partial<EnrollmentResponse>
  ): Promise<EnrollmentResponse> => {
    const response = await api.put(`/enroll/${id}`, data);
    return response.data;
  },

  deleteEnrollment: async (id: string | number): Promise<void> => {
    await api.delete(`/enroll/${id}`);
  },

  updateEnrollmentStatus: async (
    id: string | number,
    status: string
  ): Promise<EnrollmentResponse> => {
    const response = await api.patch(`/enroll/${id}/status`, { status });
    return response.data;
  },
};
