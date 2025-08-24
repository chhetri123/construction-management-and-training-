"use client";
import {
  useMutation,
  useQuery,
  useQueryClient,
  useInfiniteQuery,
} from "@tanstack/react-query";
import api from "../service/api";
import { CourseService } from "../service/course.service";
import {
  Course,
  CourseDetailResponse,
  CourseListResponse,
  CourseQueryParams,
  CourseFilters,
  CoursesResponse,
} from "../types/course.types";
import { toast } from "react-hot-toast";

export const courseKeys = {
  all: ["courses"] as const,
  lists: () => [...courseKeys.all, "list"] as const,
  list: (filters: CourseQueryParams) =>
    [...courseKeys.lists(), filters] as const,
  details: () => [...courseKeys.all, "detail"] as const,
  detail: (id: string) => [...courseKeys.details(), id] as const,
  enroll: (id: string) => [...courseKeys.all, "enroll", id] as const,
};

const fetchCourses = async (
  params: CourseQueryParams = {}
): Promise<CourseListResponse> => {
  const { data } = await api.get("/public/course", { params });
  return data;
};

const fetchCourseBySlug = async (
  slug: string
): Promise<CourseDetailResponse> => {
  const { data } = await api.get(`/public/course/${slug}`);
  return data;
};

export function useCourses() {
  const queryClient = useQueryClient();

  const useGetCourses = (filters: CourseFilters = { limit: 9 }) => {
    return useInfiniteQuery<CoursesResponse>({
      queryKey: ["courses", filters],
      queryFn: ({ pageParam = 1 }) =>
        CourseService.getCourses({ ...filters, page: pageParam as number }),
      getNextPageParam: (lastPage) => {
        if (!lastPage.data.pagination.hasNextPage) return undefined;
        return lastPage.data.pagination.nextPage;
      },
      initialPageParam: 1,
    });
  };

  const useGetCourse = (slug: string) => {
    return useQuery({
      queryKey: courseKeys.detail(slug),
      queryFn: () => fetchCourseBySlug(slug),
      enabled: !!slug,
      refetchInterval: 30000,
      refetchIntervalInBackground: true,
    });
  };

  const useGetEnoll = () => {
    return useMutation({
      mutationFn: (id: string) => CourseService.enrollCourse(id),
      onSuccess: (_, id: string) => {
        queryClient.invalidateQueries({ queryKey: courseKeys.lists() });
        queryClient.invalidateQueries({
          queryKey: ["user", "enrolledCourses"],
        });
        queryClient.invalidateQueries({ queryKey: courseKeys.detail(id) });
        toast.success("Course enrolled successfully");
      },
      onError: (error: any) => {
        if (error.response?.data?.message) {
          toast.error(error.response.data.message);
        } else {
          toast.error("Failed to enroll in course");
        }
      },
    });
  };

  return {
    useGetCourses,
    useGetCourse,
    useGetEnoll,
  };
}
