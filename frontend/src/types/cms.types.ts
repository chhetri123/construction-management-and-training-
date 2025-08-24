// Homepage CMS Types
export interface Banner {
  bannerImage: string;
  bannerTitle: string;
  bannerDescription: string;
  bannerSubtitle: string;
}

export interface About {
  aboutTitle: string;
  aboutSubtitle: string;
  aboutDescription: string;
  aboutImage: string;
}

export interface HomepageData {
  banner: Banner[];
  clients: string[];
  about: About;
}

// About Page CMS Types
export interface AboutBanner {
  title: string;
  description: string;
  bannerImage: string;
}

export interface AboutPageData {
  about: {
    aboutTitle: string;
    aboutDescription: string;
    aboutImage: string;
  };
  mission: {
    missionDescription: string;
  };
  vision: {
    visionDescription: string;
  };
  banners: AboutBanner[];
}

// Gallery CMS Types
export interface GalleryData {
  titleImage: string;
  training: string[];
  construction: string[];
}

// Testimonials CMS Types
export interface Testimonial {
  name: string;
  position: string;
  description: string;
  image?: string;
}

// Terms and Conditions CMS Types
export interface TermsAndConditionsData {
  title: string;
  lastUpdated: string;
  content: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Policies CMS Types
export interface PoliciesData {
  title: string;
  content: string;
  lastUpdated: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// FAQs CMS Types
export interface FAQ {
  question: string;
  answer: string;
}

export interface FAQsData {
  title: string;
  faqs: FAQ[];
  createdAt: string;
  updatedAt: string;
}

// Contact Us CMS Types
export interface ContactUsData {
  phone1: string;
  phone2: string;
  email1: string;
  email2: string;
  location: string;
  facebook: string;
  instagram: string;
  youtube: string;
  twitter: string;
  linkedin: string;
  tiktok: string;
  createdAt?: string;
  updatedAt?: string;
}

// API Response Types
export interface CMSResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// Latest News CMS Types
export interface LatestNewsItem {
  title: string;
  slug: string;
  image: string;
  status: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}
