
export interface ConstructionHomeData {
  _id?: string;
  title:string;
  description:string;
  image: (string | File);
  createdAt?: string;
  updatedAt?: string;
}

export interface ConstructionHomeDataResponse {
  status: string;
  message: string;
  data: ConstructionHomeData;
}
