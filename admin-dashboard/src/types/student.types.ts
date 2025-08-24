import { User } from "./user.types";
import { Course } from "./course.types";
import { Schedule } from "./schedule.types";
import { Pagination } from "./pagination.types";

export interface EnrolledStudent {
  course: Course;
  schedule: Schedule;
  user: User;
  createdAt: string;
  updatedAt: string;
  _id: string;
}

export interface RegisteredStudent {
  id: number;
  name: string;
  email: string;
  location: string;
  registrationDate: string;
  status: "Pending" | "Approved" | "Rejected";
}

export interface EnrollmentQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  tab?: number;
}

export interface EnrollmentResponse {
  message: string;
  status: string;
  data: {
    enrollments: EnrolledStudent[];
    pagination: Pagination;
  };
}
