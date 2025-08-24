export interface GalleryForm {
  _id?: string;
  titleImage: File | string | null;
  training: (File | string | null)[];
  construction: (File | string | null)[];
  createdAt?: string;
  updatedAt?: string;
}

export interface GalleryResponse {
  status: string;
  message: string;
  data: GalleryForm;
}

export interface GalleryDeleteRequest {
  field: string;
  imageUrl: string;
}
