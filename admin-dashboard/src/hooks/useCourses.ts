import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { CourseService } from "@/service/course.service";
import {
  CourseQueryParams,
  CourseCreateData,
  CourseUpdateData,
} from "@/types/course.types";
import toast from "react-hot-toast";

export const courseKeys = {
  all: ["courses"] as const,
  lists: () => [...courseKeys.all, "list"] as const,
  list: (params?: CourseQueryParams) =>
    [...courseKeys.lists(), params] as const,
  details: () => [...courseKeys.all, "detail"] as const,
  detail: (id: string) => [...courseKeys.details(), id] as const,
};

// Hook to get courses list
export const useCourses = (params?: CourseQueryParams) => {
  return useQuery({
    queryKey: courseKeys.list(params),
    queryFn: () => CourseService.getCourses(params),
    staleTime: 5 * 60 * 1000,
    placeholderData: keepPreviousData,
  });
};

export const useCourseById = (id: string) => {
  return useQuery({
    queryKey: courseKeys.detail(id),
    queryFn: () => CourseService.getCourseById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCreateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (courseData: CourseCreateData) =>
      CourseService.createCourse(courseData),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: courseKeys.lists() });
      toast.success("Course created successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response.data.message || "Failed to create course");
    },
  });
};

// Hook to update a course
export const useUpdateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CourseUpdateData }) =>
      CourseService.updateCourse(id, data),
    onSuccess: (data, variables) => {
      // Invalidate and refetch courses list
      queryClient.invalidateQueries({ queryKey: courseKeys.lists() });
      // Invalidate and refetch the specific course
      queryClient.invalidateQueries({
        queryKey: courseKeys.detail(variables.id),
      });
      toast.success("Course updated successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response.data.message || "Failed to update course");
    },
  });
};

// Hook to delete a course
export const useDeleteCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => CourseService.deleteCourse(id),
    onSuccess: () => {
      // Invalidate and refetch courses list
      queryClient.invalidateQueries({ queryKey: courseKeys.lists() });
      toast.success("Course deleted successfully!");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete course");
    },
  });
};

export const useUpdateCourseStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      CourseService.upadateCousreStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: courseKeys.lists() });
      toast.success("Course status updated successfully!");
    },
    onError: (error: any) => {
      toast.error(
        error.response.data.message || "Failed to update course status"
      );
    },
  });
};

// Hook to prefetch course details (useful for hover states, etc.)
export const usePrefetchCourse = () => {
  const queryClient = useQueryClient();

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: courseKeys.detail(id),
      queryFn: () => CourseService.getCourseById(id),
      staleTime: 5 * 60 * 1000,
    });
  };
};
