"use client";
import { useQuery } from "@tanstack/react-query";
import api from "../service/api";
import { ScheduleDetailResponse } from "../types/schedule.types";

export const scheduleKeys = {
  all: ["schedules"] as const,
  detail: (id: string) => [...scheduleKeys.all, id] as const,
};

const fetchScheduleById = async (
  id: string
): Promise<ScheduleDetailResponse> => {
  const { data } = await api.get(`/course/schedule/${id}`);
  return data;
};
export function useSchedule() {
  const useGetSchedule = (id: string) => {
    return useQuery({
      queryKey: scheduleKeys.detail(id),
      queryFn: () => fetchScheduleById(id),
      enabled: !!id,
    });
  };

  return {
    useGetSchedule,
  };
}
