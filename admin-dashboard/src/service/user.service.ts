import api from "./api";
import {
  StudentDetailsResponse,
  UserQueryParams,
  UserResponse,
  KycResponse,
  KycDeleteResponse,
  KycUserResponse,
  KycVerificationResponse,
  TutorDetailsResponse,
  UserUploadResponse,
  UserUploadFiles,
  UserFormData,
  UserByIdResponse,
  UserStatus,
} from "@/types/user.types";

export const UserService = {
  getRegisteredStudents: async (
    params?: UserQueryParams
  ): Promise<UserResponse> => {
    const response = await api.get("/admin/user?role=student", { params });
    return response.data;
  },

  getRegisteredStudentById: async (
    id: string | number
  ): Promise<UserResponse> => {
    const response = await api.get(`/admin/user/${id}`);
    return response.data;
  },

  getStudentDetails: async (id: string): Promise<StudentDetailsResponse> => {
    const response = await api.get(`/admin/user/student/${id}/details`);
    return response.data;
  },

  getKycUsers: async (params?: UserQueryParams): Promise<KycResponse> => {
    const response = await api.get("/kyc?role=student", {
      params,
    });
    return response.data;
  },
  deleteKycUser: async (id: string): Promise<KycDeleteResponse> => {
    const response = await api.delete(`/kyc/${id}`);
    return response.data;
  },
  getKycUserById: async (id: string): Promise<KycUserResponse> => {
    const response = await api.get(`/kyc/${id}`);
    return response.data;
  },
  kycVerification: async (
    id: string,
    status: string
  ): Promise<KycVerificationResponse> => {
    const response = await api.put(`/kyc/verify/${id}?status=${status}`);
    return response.data;
  },
  getUserById: async (id: string): Promise<UserByIdResponse> => {
    const response = await api.get(`/admin/user/${id}`);
    return response.data;
  },

  getTutors: async (params?: UserQueryParams): Promise<UserResponse> => {
    const response = await api.get("/admin/user?role=tutor", { params });
    return response.data;
  },
  getTutorById: async (id: string): Promise<TutorDetailsResponse> => {
    const response = await api.get(`/admin/user/tutor/${id}`);
    return response.data;
  },
  uploadUserFiles: async (
    files: UserUploadFiles
  ): Promise<UserUploadResponse> => {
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

    const response = await api.post<UserUploadResponse>(
      "/admin/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  postTutor: async (data: UserFormData): Promise<UserResponse> => {
    const response = await api.post("/admin/user/tutor", data);
    return response.data;
  },
  postStudent: async (data: UserFormData): Promise<UserResponse> => {
    const response = await api.post("/admin/user/student", data);
    return response.data;
  },
  updateStudent: async (
    id: string,
    data: UserFormData
  ): Promise<UserResponse> => {
    const response = await api.put(`/admin/user/student/${id}`, data);
    return response.data;
  },
  updateTutor: async (
    id: string,
    data: UserFormData
  ): Promise<UserResponse> => {
    const response = await api.put(`/admin/user/tutor/${id}`, data);
    return response.data;
  },

  updateUserStatus: async (
    id: string,
    status: UserStatus
  ): Promise<UserResponse> => {
    const response = await api.put(`/admin/user/${id}/status`, { status });
    return response.data;
  },

  transformUserFormData(
    formData: UserFormData,
    filePaths: {
      passport_doc?: string;
      passport_profile?: string;
      proof_address_doc?: string;
      additional_documents?: string | string[];
    }
  ) {
    // Handle additional_documents array formatting like KYC schema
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
      legal_name: formData.legal_name,
      phone_no: formData.phone_no,
      phone_code: formData.phone_code,
      email: formData.email,
      gender: formData.gender,
      residential_status: formData.residential_status,
      birth_date: formData.birth_date,
      birth_place: formData.birth_place,
      nationality: formData.nationality,
      permanent_address: formData.permanent_address,
      current_address: formData.current_address,
      hongkong_id: formData.hongkong_id,
      passport_number: formData.passport_number,
      role: formData.role,
      language: formData.language || null,
      passport_doc: filePaths.passport_doc,
      passport_profile: filePaths.passport_profile,
      proof_address_doc: filePaths.proof_address_doc,
      additional_documents,
    };
  },
};
