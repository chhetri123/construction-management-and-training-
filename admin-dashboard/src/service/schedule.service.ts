import {
  ScheduleListResponse,
  ScheduleDetailResponse,
  ScheduleQueryParams,
  ScheduleCreateData,
  ScheduleUpdateData,
  ScheduleCreateResponse,
  ScheduleDeleteResponse,
  ScheduleTutorResponse,
} from "@/types/schedule.types";
import api from "./api";

export const ScheduleService = {
  async getSchedules(
    params?: ScheduleQueryParams
  ): Promise<ScheduleListResponse> {
    const response = await api.get<ScheduleListResponse>("/admin/schedule", {
      params,
    });
    return response.data;
  },

  async getScheduleById(id: string): Promise<ScheduleDetailResponse> {
    const response = await api.get<ScheduleDetailResponse>(
      `/admin/schedule/${id}`
    );
    return response.data;
  },

  async getSchedulesByCourse(
    courseId: string,
    params?: ScheduleQueryParams
  ): Promise<ScheduleListResponse> {
    const response = await api.get<ScheduleListResponse>(
      `/admin/schedule/course/${courseId}`,
      {
        params,
      }
    );
    return response.data;
  },

  async createSchedule(
    scheduleData: ScheduleCreateData
  ): Promise<ScheduleCreateResponse> {
    const response = await api.post<ScheduleCreateResponse>(
      "/admin/schedule",
      scheduleData
    );
    return response.data;
  },

  async updateSchedule(
    id: string,
    scheduleData: ScheduleUpdateData
  ): Promise<ScheduleDetailResponse> {
    const response = await api.put<ScheduleDetailResponse>(
      `/admin/schedule/${id}`,
      scheduleData
    );
    return response.data;
  },

  async deleteSchedule(id: string): Promise<ScheduleDeleteResponse> {
    const response = await api.delete<ScheduleDeleteResponse>(
      `/admin/schedule/${id}`
    );
    return response.data;
  },

  async getTutorsByCourse(courseId: string): Promise<ScheduleTutorResponse> {
    const response = await api.get<ScheduleTutorResponse>(
      `/admin/schedule/course/${courseId}/tutors`
    );
    return response.data;
  },
};
