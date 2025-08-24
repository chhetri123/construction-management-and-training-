export interface QuotaResponse {
  _id: string;
  email: string;
  projectType: string[];
  estimatedBudget: number;
  details: string;
  fullName: string;
  location: string;
  companyName: string;
  companyLocation: string;
  companyPhone: string;
  companyEmail: string;
  phoneNumber: string;
  countryCode: string;
  documents: string[];
  startDate: string;
  createdAt: string;
  updatedAt: string;
}

export const projectTypes = {
  residential: "Residential",
  commercial: "Commercial",
  industrial: "Industrial",
  factory_warehouse: "Factory & Warehouse Construction",
  custom_home: "Custom Home Construction",
  landscaping: "Landscaping & Outdoor Development",
  other: "Other",
};

export interface GetQuotasResponse {
  status: boolean;
  message: string;
  data: {
    quotas: QuotaResponse[];
    pagination: {
      page: number;
      limit: number;
      totalDocs: number;
      totalPages: number;
      hasNextPage: boolean;
      hasPrevPage: boolean;
      nextPage: number | null;
      prevPage: number | null;
    };
  };
}

export interface QuotaDetailsResponse {
  status: boolean;
  message: string;
  data: QuotaResponse;
}

export interface QuotaQueryParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface WhatsAppBlastResponse {
  status: boolean;
  message: string;
  data: {
    summary: {
      total: number;
      successful: number;
      failed: number;
      invalid: number;
    };
  };
}
