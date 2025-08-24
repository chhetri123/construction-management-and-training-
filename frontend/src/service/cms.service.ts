import {
  HomepageData,
  AboutPageData,
  GalleryData,
  Testimonial,
  TermsAndConditionsData,
  PoliciesData,
  FAQsData,
  ContactUsData,
  LatestNewsItem,
} from "@/types/cms.types";
import api from "./api";

// Generic fetch function for CMS endpoints
async function fetchCMSData<T>(endpoint: string): Promise<T> {
  try {
    const response = await api.get(`${endpoint}`);
    if (response.data.status !== "success") {
      throw new Error(
        `Failed to fetch ${endpoint}: ${response.status} ${response.statusText}`
      );
    }
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    throw error;
  }
}

// Homepage CMS data
export async function getHomepageData(): Promise<HomepageData> {
  return fetchCMSData<HomepageData>("/public/homepage");
}

// About page CMS data
export async function getAboutPageData(): Promise<AboutPageData> {
  return fetchCMSData<AboutPageData>("/public/about");
}

// Gallery CMS data
export async function getGalleryData(): Promise<GalleryData> {
  return fetchCMSData<GalleryData>("/public/gallery");
}

// Testimonials CMS data
export async function getTestimonialsData(): Promise<Testimonial[]> {
  return fetchCMSData<Testimonial[]>("/public/testimonial");
}

// Terms and Conditions CMS data
export async function getTermsAndConditionsData(): Promise<TermsAndConditionsData> {
  return fetchCMSData<TermsAndConditionsData>("/public/terms-and-conditions");
}

// Policies CMS data
export async function getPoliciesData(): Promise<PoliciesData> {
  return fetchCMSData<PoliciesData>("/public/policies");
}

// FAQs CMS data
export async function getFAQsData(): Promise<FAQsData> {
  return fetchCMSData<FAQsData>("/public/faqs");
}

// Contact Us CMS data
export async function getContactUsData(): Promise<ContactUsData> {
  return fetchCMSData<ContactUsData>("/public/contact-us");
}

export async function getLatestNewsData(): Promise<LatestNewsItem[]> {
  return fetchCMSData<LatestNewsItem[]>("/public/latest-news");
}

export async function getLatestNewsBySlug(
  slug: string
): Promise<LatestNewsItem> {
  return fetchCMSData<LatestNewsItem>(`/public/latest-news/${slug}`);
}
