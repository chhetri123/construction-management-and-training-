import api from "./api";
import {
  CourseStatsResponse,
  DashboardCalendarResponse,
  YearlyRevenueResponse,
  StudentsMetricsResponse,
} from "@/types/dashboard.types";
import { format } from "date-fns";

export const DashboardService = {
  async getCourseAnalytics(): Promise<CourseStatsResponse> {
    const response = await api.get("/admin/dash/courses");
    return response.data;
  },

  async getCalendarData(date: Date): Promise<DashboardCalendarResponse> {
    const response = await api.get("/admin/dash/calendar", {
      params: {
        date: format(date, "yyyy-MM"),
      },
    });
    return response.data;
  },

  async getYearlyRevenue(date: Date): Promise<YearlyRevenueResponse> {
    const response = await api.get("/admin/dash/yearly-revenue", {
      params: {
        date: format(date, "yyyy"),
      },
    });

    return response.data;
  },

  async getStudentsMetrics(days: number): Promise<StudentsMetricsResponse> {
    const response = await api.get("/admin/dash/metrices", {
      params: {
        days,
      },
    });
    return response.data;
  },
};
