export interface Course {
  _id: string;
  title: string;
  slug: string;
  code: string;
  language: string[];
  overview: string;
  description: string;
  schedules: {
    start_date: string;
    tutor: {
      _id: string;
      first_name: string;
      last_name: string;
    };
    time: string;
    language: string;
  }[];
  duration: string;
  thumbnail_img: string;
  price: number;
  isCertificateProvided: boolean;
  benefits: string;
  status: "draft" | "upcoming" | "active";
  syllabus: {
    title: string;
    topics: string[];
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface CourseListResponse {
  status: string;
  message: string;
  data: {
    courses: Course[];
  };
}

export interface CourseDetailResponse {
  status: string;
  message: string;
  data: {
    course: Course;
  };
}

export interface CourseQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
}

export interface CourseCreateData
  extends Omit<Course, "id" | "createdAt" | "updatedAt"> {}

export interface CourseUpdateData extends Partial<CourseCreateData> {}

export interface EnrollCourseResponse {
  status: string;
  message: string;
}

export interface Pagination {
  page: number;
  limit: number;
  totalDocs: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  nextPage: number | null;
  prevPage: number | null;
}

export interface CoursesResponse {
  data: {
    courses: Course[];
    pagination: Pagination;
  };
  message: string;
  status: string;
}

export interface CourseFilters {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
}
