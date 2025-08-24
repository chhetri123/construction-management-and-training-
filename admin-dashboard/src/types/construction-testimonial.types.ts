export interface ConstructionTestimonialData {
  _id?: string;
  name: string;
  position: string;
  description: string;
  image: File | string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ConstructionTestimonialDataResponse {
  status: string;
  message: string;
  data: ConstructionTestimonialData[];
}
