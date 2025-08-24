import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { ScheduleService } from "@/service/schedule.service";
import {
  ScheduleQueryParams,
  ScheduleCreateData,
  ScheduleUpdateData,
} from "@/types/schedule.types";
import toast from "react-hot-toast";

export const scheduleKeys = {
  all: ["schedules"] as const,
  lists: () => [...scheduleKeys.all, "list"] as const,
  list: (params?: ScheduleQueryParams) =>
    [...scheduleKeys.lists(), params] as const,
  details: () => [...scheduleKeys.all, "detail"] as const,
  detail: (id: string) => [...scheduleKeys.details(), id] as const,
  byCourse: () => [...scheduleKeys.all, "byCourse"] as const,
  courseSchedules: (courseId: string, params?: ScheduleQueryParams) =>
    [...scheduleKeys.byCourse(), courseId, params] as const,
  tutorsByCourse: (courseId: string) =>
    [...scheduleKeys.all, "tutorsByCourse", courseId] as const,
};

export const useSchedules = (params?: ScheduleQueryParams) => {
  return useQuery({
    queryKey: scheduleKeys.list(params),
    queryFn: () => ScheduleService.getSchedules(params),
    staleTime: 5 * 60 * 1000,
    placeholderData: keepPreviousData,
  });
};

// Hook to get a single schedule by ID

export const useScheduleById = (id: string) => {
  return useQuery({
    queryKey: scheduleKeys.detail(id),
    queryFn: () => ScheduleService.getScheduleById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

// Hook to get schedules by course
export const useSchedulesByCourse = (
  courseId: string,
  params?: ScheduleQueryParams
) => {
  return useQuery({
    queryKey: scheduleKeys.courseSchedules(courseId, params),
    queryFn: () => ScheduleService.getSchedulesByCourse(courseId, params),
    enabled: !!courseId,
    staleTime: 5 * 60 * 1000,
    placeholderData: keepPreviousData,
  });
};

// Hook to create a schedule
export const useCreateSchedule = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (scheduleData: ScheduleCreateData) =>
      ScheduleService.createSchedule(scheduleData),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.all });
      toast.success("Schedule created successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to create schedule");
    },
  });
};

// Hook to update a schedule
export const useUpdateSchedule = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ScheduleUpdateData }) =>
      ScheduleService.updateSchedule(id, data),
    onSuccess: (data, variables) => {
      // Invalidate all schedule-related queries to ensure instant updates
      queryClient.invalidateQueries({ queryKey: scheduleKeys.all });
      toast.success("Schedule updated successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update schedule");
    },
  });
};

// Hook to delete a schedule
export const useDeleteSchedule = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ScheduleService.deleteSchedule(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.all });
      toast.success("Schedule deleted successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to delete schedule");
    },
  });
};
export const usePrefetchSchedule = () => {
  const queryClient = useQueryClient();

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: scheduleKeys.detail(id),
      queryFn: () => ScheduleService.getScheduleById(id),
      staleTime: 5 * 60 * 1000,
    });
  };
};

export const usePrefetchSchedulesByCourse = () => {
  const queryClient = useQueryClient();

  return (courseId: string, params?: ScheduleQueryParams) => {
    queryClient.prefetchQuery({
      queryKey: scheduleKeys.courseSchedules(courseId, params),
      queryFn: () => ScheduleService.getSchedulesByCourse(courseId, params),
      staleTime: 5 * 60 * 1000,
    });
  };
};

// Fetch tutors for a given course
export const useTutorsByCourse = (
  courseId: string,
  enabled: boolean = true
) => {
  return useQuery({
    queryKey: scheduleKeys.tutorsByCourse(courseId),
    queryFn: () => ScheduleService.getTutorsByCourse(courseId),
    enabled: !!courseId && enabled,
    staleTime: 5 * 60 * 1000,
  });
};
