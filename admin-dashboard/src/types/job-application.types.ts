import { Career } from "./career.types";

export interface JobApplication {
  _id?: string;
  full_name: string;
  email: string;
  phone: string;
  job: Career | string;
  cv: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface JobApplicationQueryParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface JobApplicationResponse {
  data: {
    data: JobApplication[];
    pagination?: {
      page: number;
      limit: number;
      totalDocs: number;
      totalPages: number;
      hasNextPage: boolean;
      hasPrevPage: boolean;
      nextPage: number | null;
      prevPage: number | null;
    };
  };
}
