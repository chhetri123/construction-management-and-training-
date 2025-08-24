export interface AboutData {
  _id?: string;
  about: {
    aboutTitle: string;
    aboutDescription: string;
    aboutImage: File | string | null;
  };
  mission: {
    missionDescription: string;
  };
  vision: {
    visionDescription: string;
  };
  banners: {
    title: string;
    description: string;
    bannerImage: File | string | null;
  }[];
  createdAt?: string;
  updatedAt?: string;
}

export interface AboutDataResponse {
  status: string;
  message: string;
  data: AboutData;
}
