import { JobResponse, JobsResponse } from "@/types/job.types";
import api from "./api";

export const jobService = {
  async getJobs(): Promise<JobsResponse> {
    const response = await api.get<JobsResponse>(`/public/job`);
    return response.data;
  },

  async getJobById(id: string): Promise<JobResponse> {
    const response = await api.get<JobResponse>(`/public/job/${id}`);
    return response.data;
  },

  async applyJob(id: string, data: any): Promise<any> {
    const response = await api.post(`/public/job/${id}/apply`, data);
    return response.data;
  },

  async uploadFile(file: File): Promise<{
    data: {
      cv: string;
    };
  }> {
    const formData = new FormData();
    formData.append("cv", file);
    const response = await api.post(`/public/job/upload`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },
};
