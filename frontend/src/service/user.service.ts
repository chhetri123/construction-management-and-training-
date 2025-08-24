import {
  UserProfileResponse,
  UpdateUserProfileData,
  UpdateUserProfileResponse,
  EnrolledCoursesResponse,
} from "@/types/user.types";
import api from "./api";

export const UserService = {
  async getUserProfile(): Promise<UserProfileResponse> {
    const response = await api.get<UserProfileResponse>("/user/profile");
    return response.data;
  },

  async updateUserProfile(
    data: UpdateUserProfileData
  ): Promise<UpdateUserProfileResponse> {
    const response = await api.put<UpdateUserProfileResponse>(
      "/user/profile",
      data
    );
    return response.data;
  },

  async uploadProfileImage(file: File): Promise<{ profile_url: string }> {
    const formData = new FormData();
    formData.append("profile_image", file);
    const response = await api.post("/user/profile/upload-image", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  async getEnrolledCourses(): Promise<EnrolledCoursesResponse> {
    const response = await api.get<EnrolledCoursesResponse>(
      "/user/enrolled-courses"
    );
    return response.data;
  },
};
