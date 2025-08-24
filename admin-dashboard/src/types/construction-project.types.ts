
export interface ConstructionProjectData {
  _id?: string;
  title:string;
  banners: {
    image_name: string;
    project_image: File | string | null;
    tag:string[]
  }[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ConstructionProjectDataResponse {
  status: string;
  message: string;
  data: ConstructionProjectData;
}
