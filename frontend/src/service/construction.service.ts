import api from "./api";

export interface QuoteFormData {
  email: string;
  projectType: string[];
  estimatedBudget: number;
  details: string;
  fullName: string;
  location: string;
  phoneNumber: string;
  countryCode: string;
  documents: string[];
  startDate: string;
}

interface DocumentUploadResponse {
  status: string;
  message: string;
  data: {
    documents: string[];
  };
}

interface QuoteResponse {
  status: string;
  message: string;
  data: any;
}

class ConstructionService {
  async uploadDocuments(files: File[]): Promise<string[]> {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("documents", file);
    });

    const response = await api.post<DocumentUploadResponse>(
      "/public/quota/upload-document",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data.data.documents;
  }
  async submitQuote(
    formData: Omit<QuoteFormData, "documents">,
    files: File[]
  ): Promise<QuoteResponse> {
    try {
      const documentUrls = await this.uploadDocuments(files);

      const quoteData: QuoteFormData = {
        ...formData,
        documents: documentUrls,
      };

      const response = await api.post<QuoteResponse>(
        "/public/quota",
        quoteData
      );
      return response.data;
    } catch (error) {
      console.error("Error submitting quote:", error);
      throw error;
    }
  }
}

export const constructionService = new ConstructionService();
