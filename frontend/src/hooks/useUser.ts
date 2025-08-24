"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { UserService } from "../service/user.service";
import {
  UserProfileResponse,
  UpdateUserProfileData,
  UpdateUserProfileResponse,
  EnrolledCoursesResponse,
} from "../types/user.types";

export const userKeys = {
  all: ["user"] as const,
  profile: () => [...userKeys.all, "profile"] as const,
  enrolledCourses: () => [...userKeys.all, "enrolledCourses"] as const,
};

export function useUser() {
  const queryClient = useQueryClient();

  const useGetUserProfile = () => {
    return useQuery({
      queryKey: userKeys.profile(),
      queryFn: () => UserService.getUserProfile(),
    });
  };

  const useUpdateUserProfile = () => {
    return useMutation({
      mutationFn: (data: UpdateUserProfileData) =>
        UserService.updateUserProfile(data),
      onSuccess: (data: UpdateUserProfileResponse) => {
        queryClient.setQueryData(userKeys.profile(), data);
        queryClient.invalidateQueries({ queryKey: userKeys.profile() });
      },
      onError: (error) => {
        console.error("Failed to update user profile:", error);
      },
    });
  };

  const useUploadProfileImage = () => {
    return useMutation({
      mutationFn: (file: File) => UserService.uploadProfileImage(file),
      onSuccess: (data) => {
        // Invalidate user profile to refetch with new image URL
        queryClient.invalidateQueries({ queryKey: userKeys.profile() });
      },
      onError: (error) => {
        console.error("Failed to upload profile image:", error);
      },
    });
  };

  const useGetEnrolledCourses = () => {
    return useQuery({
      queryKey: userKeys.enrolledCourses(),
      queryFn: () => UserService.getEnrolledCourses(),
      refetchInterval: 30000, // Refetch every 30 seconds
      refetchIntervalInBackground: true,
      staleTime: 1000 * 30, // Consider data stale after 30 seconds
    });
  };

  return {
    useGetUserProfile,
    useUpdateUserProfile,
    useUploadProfileImage,
    useGetEnrolledCourses,
  };
}
