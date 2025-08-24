import {
  EnrollCourseResponse,
  CourseFilters,
  CoursesResponse,
} from "@/types/course.types";
import api from "./api";

export const CourseService = {
  async enrollCourse(id: string): Promise<EnrollCourseResponse> {
    const response = await api.post<EnrollCourseResponse>(`/enroll/${id}`);
    return response.data;
  },

  async getCourses(filters: CourseFilters = {}): Promise<CoursesResponse> {
    const queryParams = new URLSearchParams();

    // Add filters to query params
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        queryParams.append(key, value.toString());
      }
    });

    const response = await api.get<CoursesResponse>(
      `/public/course?${queryParams.toString()}`
    );
    return response.data;
  },
};
