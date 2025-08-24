export interface MonthlyBreakdown {
  month: number;
  totalRevenue: number;
  totalEnrolled: number;
}

export interface CourseAnalytics {
  totalRevenue: number;
  totalEnrolled: number;
  totalCourses: number;
  monthlyBreakdown: MonthlyBreakdown[];
}

export interface CalendarEvent {
  date: string;
  schedules: {
    tutor: string;
    tutorId: string;
    _id: string;
    profile: string;
    courseTitle: string;
    courseId: string;
    time: string;
  }[];
}

export interface DashboardCalendarResponse {
  status: string;
  message: string;
  data: CalendarEvent[];
}

export interface CourseStats {
  courseId: string;
  courseTitle: string;
  coursePrice: number;
  totalSchedules: number;
  totalEnrollments: number;
  enrolledUserImages: string[];
}

export interface CourseStatsResponse {
  status: string;
  message: string;
  data: CourseStats[];
}

export interface MonthlyRevenue {
  month: number;
  totalRevenue: number;
  totalEnrolled: number;
}

export interface YearlyRevenueResponse {
  status: string;
  message: string;
  data: {
    totalCourses: number;
    totalProfit: number;
    monthlyBreakdown: MonthlyRevenue[];
  };
}

export interface StudentsMetrics {
  totalStudents: number;
  totalStudentPercentIncrease: number;
  totalNewStudent: number;
  newStudentsPercentIncrease: number;
  totalCourses: number;
  coursePercentIncrease: number;
  totalfeeCollection: number;
  feeCollectionPercentIncrease: number;
}

export interface StudentsMetricsResponse {
  status: string;
  message: string;

  data: {
    days: number;
    metrices: StudentsMetrics;
  };
}
