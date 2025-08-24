import {
  JobApplicationQueryParams,
  JobApplicationResponse,
} from "@/types/job-application.types";
import api from "./api";

export const jobApplicationService = {
  async getJobApplications(
    page: number = 1,
    limit: number = 10
  ): Promise<JobApplicationResponse> {
    const response = await api.get(
      `/admin/applicant-list?page=${page}&limit=${limit}`
    );
    return response.data;
  },

  async getAllJobApplications(
    params?: JobApplicationQueryParams
  ): Promise<JobApplicationResponse> {
    const response = await api.get("/admin/applicant-list", { params });
    return response.data;
  },
};
