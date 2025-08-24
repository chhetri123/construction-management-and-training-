import { Pagination } from "./pagination.types";

export interface CareerResponse {
  data: Career[];
  pagination: Pagination;
}

export interface Career {
  _id?: string;
  title: string;
  type: string;
  location: string;
  description: string;
  salary_range: string;
  job_requirements: string;
  image: File | string;
  urgent: boolean;
  status: string;
  work_field: string;
}

export interface CareerQueryParams {
  page?: number;
  limit?: number;
  search?: string;
}
