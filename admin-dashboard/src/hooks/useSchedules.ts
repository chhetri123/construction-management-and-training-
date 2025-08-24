import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/service/api";
import { toast } from "react-hot-toast";
import { scheduleKeys } from "./useSchedule";

interface ScheduleData {
  start_date: Date;
  end_date: Date;
  time: string;
  capacity: number;
  course: string;
  language: string;
  tutor: string;
}

export const useCreateSchedule = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ScheduleData) => {
      const response = await api.post("/schedule", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.all });
      toast.success("Schedule created successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to create schedule");
    },
  });
};

export const useUpdateSchedule = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<ScheduleData>;
    }) => {
      const response = await api.put(`/schedule/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.all });
      toast.success("Schedule updated successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update schedule");
    },
  });
};

export const useDeleteSchedule = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await api.delete(`/schedule/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: scheduleKeys.all });
      toast.success("Schedule deleted successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to delete schedule");
    },
  });
};
