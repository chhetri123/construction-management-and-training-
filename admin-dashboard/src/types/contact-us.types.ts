export interface ContactUsData {
  _id?: string;

  phone1: string;
  phone2: string;
  email1: string;
  email2: string;
  location: string;
  facebook: string;
  instagram: string;
  twitter: string;
  linkedin: string;
  youtube: string;
  tiktok: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactUsDataResponse {
  status: string;
  message: string;
  data: ContactUsData;
}
