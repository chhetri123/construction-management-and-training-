export interface TermsResponse {
  data: Terms[];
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

export interface Terms {
  _id?: string;
  title: string;
  content: string;
  lastUpdated?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}
