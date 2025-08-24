
export interface ConstructionAboutData {
  _id?: string;
  title:string;
  vision:string;
  mission: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ConstructionAboutDataResponse {
  status: string;
  message: string;
  data: ConstructionAboutData;
}
