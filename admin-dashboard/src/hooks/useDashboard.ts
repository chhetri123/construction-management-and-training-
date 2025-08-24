import { useQuery } from "@tanstack/react-query";
import { DashboardService } from "@/service/dashboard.service";
import { format } from "date-fns";

export const dashboardKeys = {
  all: ["dashboard"] as const,
  courses: () => [...dashboardKeys.all, "courses"] as const,
  calendar: (date: Date) =>
    [...dashboardKeys.all, "calendar", format(date, "yyyy-MM")] as const,
  yearlyRevenue: (date: Date) =>
    [...dashboardKeys.all, "yearlyRevenue", format(date, "yyyy")] as const,
  studentsMetrics: (days: number) =>
    [...dashboardKeys.all, "studentsMetrics", days] as const,
};

export const useDashboardCourses = () => {
  return useQuery({
    queryKey: dashboardKeys.courses(),
    queryFn: () => DashboardService.getCourseAnalytics(),
  });
};

export const useDashboardCalendar = (date: Date) => {
  return useQuery({
    queryKey: dashboardKeys.calendar(date),
    queryFn: () => DashboardService.getCalendarData(date),
  });
};

export const useDashboardYearlyRevenue = (date: Date) => {
  return useQuery({
    queryKey: dashboardKeys.yearlyRevenue(date),
    queryFn: () => DashboardService.getYearlyRevenue(date),
  });
};

export const useDashboardStudentsMetrics = (days: number) => {
  return useQuery({
    queryKey: dashboardKeys.studentsMetrics(days),
    queryFn: () => DashboardService.getStudentsMetrics(days),
  });
};
