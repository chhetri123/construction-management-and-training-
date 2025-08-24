import { Pagination } from "./pagination.types";

export interface Tutor {
  _id: string;
  first_name: string;
  last_name: string;
  profile_url?: string;
  email?: string;
}

export interface Course {
  _id: string;
  title: string;
  slug: string;
  thumbnail_img: string;
  code: string;
  price: number;
}

export interface Schedule {
  _id: string;
  start_date: string;
  end_date: string;
  time: string;
  capacity: number;
  language: string;
  tutor: string;
  course: Course;
  enroll?: any[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ScheduleListResponse {
  status: string;
  message: string;
  data: {
    schedules: Schedule[];
    pagination: Pagination;
  };
}

export interface ScheduleTutor {
  _id: string;
  first_name: string;
  last_name: string;
  profile_url?: string;
  languages: string[];
}

export interface ScheduleTutorResponse {
  status: string;
  message: string;
  data: ScheduleTutor[];
}

export interface ScheduleFormValues {
  language: string;
  startDate: Date | null;
  endDate: Date | null;
  time: string;
  tutorId: string;
  capacity: string;
  scheduleId: string;
}

export interface ScheduleDetailResponse {
  status: string;
  message: string;
  data: {
    schedules: Schedule;
  };
}

export interface ScheduleQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  course?: string;
  language?: string;
  tutor?: string;
  start_date?: string;
  end_date?: string;
}

export interface ScheduleCreateData {
  start_date: string;
  end_date: string;
  time: string;
  capacity: number;
  language: string;
  course: string;
  tutor: string;
}

export interface ScheduleUpdateData extends Partial<ScheduleCreateData> {}

export interface ScheduleCreateResponse {
  status: string;
  message: string;
  data: {
    schedule: Schedule;
  };
}

export interface ScheduleDeleteResponse {
  status: string;
  message: string;
}

// Additional types for better error handling and API responses
export interface ApiError {
  status: string;
  message: string;
  errors?: Record<string, string[]>;
}

export interface ScheduleFormData {
  start_date: string;
  end_date: string;
  time: string;
  capacity: string; // Keep as string for form input
  language: string;
  course: string;
  tutor: string;
}

// Schedule statistics type
export interface ScheduleStats {
  totalSchedules: number;
  activeSchedules: number;
  completedSchedules: number;
  upcomingSchedules: number;
}
