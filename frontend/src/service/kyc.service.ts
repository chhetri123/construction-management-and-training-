import {
  KYCSubmissionData,
  KYCUploadResponse,
  KYCSubmitResponse,
  KYCUploadFiles,
} from "@/types/kyc.types";
import api from "./api";

export const KYCService = {
  async uploadKYCFiles(files: KYCUploadFiles): Promise<KYCUploadResponse> {
    const formData = new FormData();

    if (files.passport_doc) {
      formData.append("passport_doc", files.passport_doc);
    }
    if (files.passport_profile) {
      formData.append("passport_profile", files.passport_profile);
    }
    if (files.proof_address_doc) {
      formData.append("proof_address_doc", files.proof_address_doc);
    }
    if (files.additional_documents) {
      if (Array.isArray(files.additional_documents)) {
        files.additional_documents.forEach((file) => {
          formData.append("additional_documents", file);
        });
      } else {
        formData.append("additional_documents", files.additional_documents);
      }
    }

    const response = await api.post<KYCUploadResponse>(
      "/kyc/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  async submitKYC(data: KYCSubmissionData): Promise<KYCSubmitResponse> {
    const response = await api.post<KYCSubmitResponse>("/kyc/submit", data);
    return response.data;
  },

  transformKYCData(
    formData: KYCSubmissionData,
    filePaths: {
      passport_doc?: string;
      passport_profile?: string;
      proof_address_doc?: string;
      additional_documents?: string | string[];
    }
  ) {
    // Handle additional_documents array formatting for KYC schema
    let additional_documents: { doc_url: string }[] = [];

    if (filePaths.additional_documents) {
      if (Array.isArray(filePaths.additional_documents)) {
        // Multiple files - create array of objects
        additional_documents = filePaths.additional_documents
          .filter((url) => url && url.length > 0) // Filter out empty strings
          .map((url) => ({ doc_url: url }));
      } else if (
        typeof filePaths.additional_documents === "string" &&
        filePaths.additional_documents.length > 0
      ) {
        // Single file - convert to array with one object
        additional_documents = [{ doc_url: filePaths.additional_documents }];
      }
    }

    return {
      legal_name: formData.fullName,
      phone_no: formData.mobileNumber,
      phone_code: formData.phone_code,
      email: formData.email,
      gender: formData.gender,
      residential_status: formData.residentialStatus,
      birth_date: formData.birth_date,
      birth_place: formData.birth_place,
      nationality: formData.nationality,
      permanent_address: formData.permanent_address,
      current_address: formData.current_address,
      hongkong_id: formData.hongkongIdNumber,
      passport_number: formData.passportNumber,
      passport_doc: filePaths.passport_doc,
      passport_profile: filePaths.passport_profile,
      proof_address_doc: filePaths.proof_address_doc,
      additional_documents,
    };
  },

  async updateKYC(
    id: string,
    data: KYCSubmissionData
  ): Promise<KYCSubmitResponse> {
    const response = await api.put<KYCSubmitResponse>(`/kyc/${id}`, data);
    return response.data;
  },
};
