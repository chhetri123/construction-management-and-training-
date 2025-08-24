import {
  Course,
  CourseListResponse,
  CourseDetailResponse,
  CourseQueryParams,
  CourseCreateData,
  CourseUpdateData,
  CourseCreateResponse,
  uploadImageResponse,
} from "@/types/course.types";
import api from "./api";

export const CourseService = {
  async getCourses(params?: CourseQueryParams): Promise<CourseListResponse> {
    const response = await api.get<CourseListResponse>("/admin/course", {
      params,
    });
    return response.data;
  },

  async getCourseById(id: string): Promise<CourseDetailResponse> {
    const response = await api.get<CourseDetailResponse>(
      `/admin/course/details/${id}`
    );
    return response.data;
  },

  async createCourse(
    courseData: CourseCreateData
  ): Promise<CourseCreateResponse> {
    if (courseData.thumbnail_img instanceof File) {
      const formData = new FormData();
      formData.append("thumbnail_img", courseData.thumbnail_img);
      const response = await api.post<uploadImageResponse>(
        "/admin/course/thumbnail",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      courseData.thumbnail_img = response.data.data.thumbNail;
    }
    const response = await api.post<CourseCreateResponse>(
      "/admin/course",
      courseData
    );
    return response.data;
  },

  async updateCourse(
    id: string,
    courseData: CourseUpdateData
  ): Promise<CourseDetailResponse> {
    if (courseData.thumbnail_img instanceof File) {
      const formData = new FormData();
      formData.append("thumbnail_img", courseData.thumbnail_img);
      const response = await api.post<uploadImageResponse>(
        "/admin/course/thumbnail",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      courseData.thumbnail_img = response.data.data.thumbNail;
    }
    const response = await api.put<CourseDetailResponse>(
      `/admin/course/${id}`,
      courseData
    );
    return response.data;
  },

  async upadateCousreStatus(
    id: string,
    status: string
  ): Promise<CourseDetailResponse> {
    const response = await api.patch<CourseDetailResponse>(
      `/admin/course/${id}/status`,
      {
        status,
      }
    );
    return response.data;
  },

  async deleteCourse(id: string): Promise<{ message: string }> {
    const response = await api.delete(`/admin/course/${id}`);
    return response.data;
  },
};
