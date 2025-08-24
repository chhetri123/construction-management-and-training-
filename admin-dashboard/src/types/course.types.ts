import { Pagination } from "./pagination.types";

export interface Course {
  id?: string;
  _id: string;
  title: string;
  slug: string;
  code: string;
  language: string[];
  overview: string;
  description: string;
  schedules: {
    _id: string;
    start_date: string;
    end_date: string;
    tutor: {
      _id: string;
      first_name: string;
      last_name: string;
      profile_url: string;
    };
    enroll: any[];
    time: string;
    capacity: number;
    language: string;
  }[];
  duration: string;
  thumbnail_img: string | File;
  price: number;
  isCertificateProvided: boolean;
  benefits: string;
  status: "draft" | "upcoming" | "active";
  syllabus: {
    title: string;
    topics: string[];
  }[];
  totalEnrolled?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CourseListResponse {
  status: string;
  message: string;
  data: {
    courses: Course[];
    activeCourses: number;
    pagination: Pagination;
  };
}

export interface CourseDetailResponse {
  status: string;
  message: string;
  data: {
    course: {
      title: string;
      price: number;
      thumbnail_img: string;
    };
    totalEnrolled: number;
    totalRunning: number;
    feeCollection: number;
  };
}

export interface CourseQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  status?: "draft" | "upcoming" | "active";
  language?: string;
}

export interface CourseCreateData
  extends Omit<
    Course,
    "id" | "_id" | "createdAt" | "updatedAt" | "totalEnrolled"
  > {}

export interface CourseUpdateData extends Partial<CourseCreateData> {}

export interface uploadImageResponse {
  status: string;
  message: string;
  data: {
    thumbNail: string;
  };
}

// Additional types for better error handling and API responses
export interface ApiError {
  status: string;
  message: string;
  errors?: Record<string, string[]>;
}

export interface CourseDeleteResponse {
  status: string;
  message: string;
}

export interface CourseCreateResponse {
  status: string;
  message: string;
}

export interface CourseFormData {
  title: string;
  code: string;
  language: string[];
  overview: string;
  description: string;
  duration: string;
  price: string; // Keep as string for form input
  isCertificateProvided: boolean;
  benefits: string;
  status?: "draft" | "upcoming" | "active";
  thumbnail_img?: File | string;
  syllabus?: {
    title: string;
    topics: string[];
  }[];
  schedules?: {
    start_date: string;
    tutor: {
      _id: string;
      first_name: string;
      last_name: string;
    };
    time: string;
    language: string;
  }[];
}

// Course statistics type
export interface CourseStats {
  totalCourses: number;
  activeCourses: number;
  draftCourses: number;
  upcomingCourses: number;
}
