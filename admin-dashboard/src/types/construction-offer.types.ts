
export interface ConstructionOfferData {
  _id?: string;
  title:string;
  banners: {
    image_name: string;
    offer_image: File | string | null;
  }[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ConstructionOfferDataResponse {
  status: string;
  message: string;
  data: ConstructionOfferData;
}
