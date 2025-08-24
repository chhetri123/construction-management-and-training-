export interface TestimonialResponse {
  data: Testimonial[];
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

export interface Testimonial {
  _id?: string;
  name: string;
  position: string;
  description: string;
  image: File | string | null;
  createdAt?: string;
  updatedAt?: string;
}
