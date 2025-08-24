export interface Banner {
  _id?: string;
  bannerImage: string | File;
  bannerTitle: string;
  bannerDescription: string;
  bannerSubtitle: string;
}

export interface HomeAbout {
  aboutTitle: string;
  aboutDescription: string;
  aboutImage: string | File;
}

export interface HomeData {
  _id?: string;
  about: HomeAbout;
  banner: Banner[];
  clients: (string | File)[];
  createdAt?: string;
  updatedAt?: string;
}

export interface HomeDataResponse {
  status: string;
  message: string;
  data: HomeData;
}
