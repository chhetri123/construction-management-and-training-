export interface News {
  _id?: string;
  title: string;
  status: string;
  description: string;
  image: File | string | null;
  createdAt?: string;
  updatedAt?: string;
}
export interface NewsResponse {
  data: News[];
  pagination: {
    page: number;
    limit: number;
    totalDocs: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
    nextPage: number | null;
    prevPage: number | null;
  };
}
