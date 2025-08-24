import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/service/api";
import { UserService } from "@/service/user.service";
import { useParams } from "next/navigation";
import {
  KycVerificationResponse,
  UserFormData,
  UserQueryParams,
  UserStatus,
  UserUploadFiles,
  UserUploadResponse,
} from "@/types/user.types";
import { toast } from "react-hot-toast";

export const useTutors = () => {
  return useQuery({
    queryKey: ["tutors"],
    queryFn: async () => {
      const response = await api.get("/admin/user?role=tutor");
      return response.data;
    },
  });
};

export const useRegisteredStudents = (params?: UserQueryParams) => {
  return useQuery({
    queryKey: ["registered-students", params],
    queryFn: () => UserService.getRegisteredStudents(params),
  });
};

export const useStudentDetails = (id: string) => {
  return useQuery({
    queryKey: ["student-details", id],
    queryFn: () => UserService.getStudentDetails(id),
  });
};

export const useKycUsers = (params?: UserQueryParams) => {
  return useQuery({
    queryKey: ["kyc-users", params],
    queryFn: () => UserService.getKycUsers(params),
  });
};

export const useDeleteKycUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => UserService.deleteKycUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kyc-users"] });
      toast.success("Verification deleted successfully!");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete verification");
    },
  });
};

export const useKycUserById = (id: string) => {
  return useQuery({
    queryKey: ["kyc-user-by-id", id],
    queryFn: () => UserService.getKycUserById(id),
  });
};

export const useKycVerification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      UserService.kycVerification(id, status),
    onSuccess: (data: KycVerificationResponse) => {
      queryClient.invalidateQueries({
        queryKey: ["kyc-user-by-id", data.data.kyc._id],
        refetchType: "all",
      });
      queryClient.invalidateQueries({
        queryKey: ["kyc-users"],
        refetchType: "all",
      });
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to update verification");
    },
  });
};

export const useAllTutors = () => {
  return useQuery({
    queryKey: ["all-tutors"],
    queryFn: () => UserService.getTutors(),
  });
};

export const useTutorDetails = (id: string) => {
  return useQuery({
    queryKey: ["tutor-details", id],
    queryFn: () => UserService.getTutorById(id),
  });
};

export function useUsers() {
  const queryClient = useQueryClient();
  const { id } = useParams();

  const useUploadUserFiles = () => {
    return useMutation({
      mutationFn: (files: UserUploadFiles) =>
        UserService.uploadUserFiles(files),
      onSuccess: () => {},
      onError: (error) => {
        console.error("Failed to upload KYC files:", error);
      },
    });
  };

  const useTutor = () => {
    return useMutation({
      mutationFn: (data: UserFormData) => UserService.postTutor(data),
      onSuccess: () => {
        // Invalidate both KYC and user profile data
        queryClient.invalidateQueries({ queryKey: ["all-tutors"] });
        queryClient.invalidateQueries({
          queryKey: ["tutor-details", id],
        });
        queryClient.invalidateQueries({
          queryKey: ["kyc-user-by-id", id],
        });
      },
      onError: (error) => {
        console.error("Failed to submit KYC:", error);
      },
    });
  };

  const useStudent = () => {
    return useMutation({
      mutationFn: (data: UserFormData) => UserService.postStudent(data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["registered-students"] });
      },
    });
  };
  const usePostTutor = () => {
    const uploadMutation = useUploadUserFiles();
    const submitMutation = useTutor();

    return useMutation({
      mutationFn: async (formData: UserFormData) => {
        const filesToUpload: UserUploadFiles = {};

        if (formData.passport_doc instanceof File) {
          filesToUpload.passport_doc = formData.passport_doc;
        }
        if (formData.proof_address_doc instanceof File) {
          filesToUpload.proof_address_doc = formData.proof_address_doc;
        }
        if (formData.passport_profile instanceof File) {
          filesToUpload.passport_profile = formData.passport_profile;
        }
        // Handle additional_documents as array or single file
        if (formData.additional_documents) {
          if (Array.isArray(formData.additional_documents)) {
            // Filter only File objects from the array
            const fileArray = formData.additional_documents.filter(
              (item): item is File => item instanceof File
            );
            if (fileArray.length > 0) {
              filesToUpload.additional_documents = fileArray;
            }
          } else if (formData.additional_documents instanceof File) {
            filesToUpload.additional_documents = formData.additional_documents;
          }
        }
        let uploadedPaths: {
          passport_doc?: string;
          passport_profile?: string;
          proof_address_doc?: string;
          additional_documents?: string | string[];
        } = {};

        if (Object.keys(filesToUpload).length > 0) {
          const uploadResult = await uploadMutation.mutateAsync(filesToUpload);
          uploadedPaths = uploadResult.data;
        }

        // Step 3: Use existing paths for files that weren't uploaded
        const finalPaths = {
          passport_doc:
            uploadedPaths.passport_doc ||
            (typeof formData.passport_doc === "string"
              ? formData.passport_doc
              : undefined),
          passport_profile:
            uploadedPaths.passport_profile ||
            (typeof formData.passport_profile === "string"
              ? formData.passport_profile
              : undefined),
          proof_address_doc:
            uploadedPaths.proof_address_doc ||
            (typeof formData.proof_address_doc === "string"
              ? formData.proof_address_doc
              : undefined),
          additional_documents: (() => {
            // Combine existing URLs with new uploads
            const existingUrls = Array.isArray(formData.additional_documents)
              ? formData.additional_documents.filter(
                  (item): item is string => typeof item === "string"
                )
              : typeof formData.additional_documents === "string"
              ? [formData.additional_documents]
              : [];

            const newUploads = uploadedPaths.additional_documents
              ? Array.isArray(uploadedPaths.additional_documents)
                ? uploadedPaths.additional_documents
                : [uploadedPaths.additional_documents]
              : [];

            // Combine existing and new, filter out empty strings
            const combined = [...existingUrls, ...newUploads].filter(
              (url) => url && url.length > 0
            );

            return combined.length > 0 ? combined : undefined;
          })(),
        };

        // Step 4: Transform and submit KYC data
        const kycData = UserService.transformUserFormData(
          formData as unknown as UserFormData,
          finalPaths
        );
        return await submitMutation.mutateAsync(
          kycData as unknown as UserFormData
        );
      },
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["all-tutors"] });
        queryClient.invalidateQueries({
          queryKey: ["tutor-details", id],
        });
        queryClient.invalidateQueries({
          queryKey: ["kyc-user-by-id", id],
        });
      },
      onError: (error) => {
        console.error("Failed to submit tutor:", error);
      },
    });
  };

  const usePostStudent = () => {
    const uploadMutation = useUploadUserFiles();
    const submitMutation = useStudent();

    return useMutation({
      mutationFn: async (formData: UserFormData) => {
        const filesToUpload: UserUploadFiles = {};

        if (formData.passport_doc instanceof File) {
          filesToUpload.passport_doc = formData.passport_doc;
        }
        if (formData.proof_address_doc instanceof File) {
          filesToUpload.proof_address_doc = formData.proof_address_doc;
        }
        if (formData.passport_profile instanceof File) {
          filesToUpload.passport_profile = formData.passport_profile;
        }
        // Handle additional_documents as array or single file
        if (formData.additional_documents) {
          if (Array.isArray(formData.additional_documents)) {
            // Filter only File objects from the array
            const fileArray = formData.additional_documents.filter(
              (item): item is File => item instanceof File
            );
            if (fileArray.length > 0) {
              filesToUpload.additional_documents = fileArray;
            }
          } else if (formData.additional_documents instanceof File) {
            filesToUpload.additional_documents = formData.additional_documents;
          }
        }
        let uploadedPaths: {
          passport_doc?: string;
          passport_profile?: string;
          proof_address_doc?: string;
          additional_documents?: string | string[];
        } = {};

        if (Object.keys(filesToUpload).length > 0) {
          const uploadResult = await uploadMutation.mutateAsync(filesToUpload);
          uploadedPaths = uploadResult.data;
        }

        // Step 3: Use existing paths for files that weren't uploaded
        const finalPaths = {
          passport_doc:
            uploadedPaths.passport_doc ||
            (typeof formData.passport_doc === "string"
              ? formData.passport_doc
              : undefined),
          passport_profile:
            uploadedPaths.passport_profile ||
            (typeof formData.passport_profile === "string"
              ? formData.passport_profile
              : undefined),
          proof_address_doc:
            uploadedPaths.proof_address_doc ||
            (typeof formData.proof_address_doc === "string"
              ? formData.proof_address_doc
              : undefined),
          additional_documents: (() => {
            // Combine existing URLs with new uploads
            const existingUrls = Array.isArray(formData.additional_documents)
              ? formData.additional_documents.filter(
                  (item): item is string => typeof item === "string"
                )
              : typeof formData.additional_documents === "string"
              ? [formData.additional_documents]
              : [];

            const newUploads = uploadedPaths.additional_documents
              ? Array.isArray(uploadedPaths.additional_documents)
                ? uploadedPaths.additional_documents
                : [uploadedPaths.additional_documents]
              : [];

            // Combine existing and new, filter out empty strings
            const combined = [...existingUrls, ...newUploads].filter(
              (url) => url && url.length > 0
            );

            return combined.length > 0 ? combined : undefined;
          })(),
        };

        // Step 4: Transform and submit KYC data
        const kycData = UserService.transformUserFormData(
          formData as unknown as UserFormData,
          finalPaths
        );
        return await submitMutation.mutateAsync(
          kycData as unknown as UserFormData
        );
      },
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["registered-students"] });
      },
      onError: (error) => {
        console.error("Failed to submit student:", error);
      },
    });
  };

  const useUpdateStudent = () => {
    const uploadMutation = useUploadUserFiles();
    const updateMutation = useMutation({
      mutationFn: ({ id, data }: { id: string; data: UserFormData }) =>
        UserService.updateStudent(id, data),
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["registered-students"] });
      },
      onError: (error) => {
        console.error("Failed to update KYC:", error);
      },
    });

    return useMutation({
      mutationFn: async ({
        id,
        formData,
      }: {
        id: string;
        formData: UserFormData;
      }) => {
        // Step 1: Collect files that need to be uploaded
        const filesToUpload: UserUploadFiles = {};

        if (formData.passport_doc instanceof File) {
          filesToUpload.passport_doc = formData.passport_doc;
        }
        if (formData.proof_address_doc instanceof File) {
          filesToUpload.proof_address_doc = formData.proof_address_doc;
        }
        if (formData.passport_profile instanceof File) {
          filesToUpload.passport_profile = formData.passport_profile;
        }
        // Handle additional_documents as array or single file
        if (formData.additional_documents) {
          if (Array.isArray(formData.additional_documents)) {
            // Filter only File objects from the array
            const fileArray = formData.additional_documents.filter(
              (item): item is File => item instanceof File
            );
            if (fileArray.length > 0) {
              filesToUpload.additional_documents = fileArray;
            }
          } else if (formData.additional_documents instanceof File) {
            filesToUpload.additional_documents = formData.additional_documents;
          }
        }

        let uploadedPaths: {
          passport_doc?: string;
          passport_profile?: string;
          proof_address_doc?: string;
          additional_documents?: string | string[];
        } = {};

        if (Object.keys(filesToUpload).length > 0) {
          const uploadResult = await uploadMutation.mutateAsync(filesToUpload);
          uploadedPaths = uploadResult.data;
        }

        // Step 3: Use existing paths for files that weren't uploaded
        const finalPaths = {
          passport_doc:
            uploadedPaths.passport_doc ||
            (typeof formData.passport_doc === "string"
              ? formData.passport_doc
              : undefined),
          passport_profile:
            uploadedPaths.passport_profile ||
            (typeof formData.passport_profile === "string"
              ? formData.passport_profile
              : undefined),
          proof_address_doc:
            uploadedPaths.proof_address_doc ||
            (typeof formData.proof_address_doc === "string"
              ? formData.proof_address_doc
              : undefined),
          additional_documents: (() => {
            // Combine existing URLs with new uploads
            const existingUrls = Array.isArray(formData.additional_documents)
              ? formData.additional_documents.filter(
                  (item): item is string => typeof item === "string"
                )
              : typeof formData.additional_documents === "string"
              ? [formData.additional_documents]
              : [];

            const newUploads = uploadedPaths.additional_documents
              ? Array.isArray(uploadedPaths.additional_documents)
                ? uploadedPaths.additional_documents
                : [uploadedPaths.additional_documents]
              : [];

            // Combine existing and new, filter out empty strings
            const combined = [...existingUrls, ...newUploads].filter(
              (url) => url && url.length > 0
            );

            return combined.length > 0 ? combined : undefined;
          })(),
        };

        // Step 4: Transform and submit KYC data
        const kycData = UserService.transformUserFormData(
          formData as unknown as UserFormData,
          finalPaths
        );
        return await updateMutation.mutateAsync({
          id,
          data: kycData as unknown as UserFormData,
        });
      },
      onSuccess: (data) => {
        // Invalidate all related queries
        queryClient.invalidateQueries({ queryKey: ["registered-students"] });
      },
      onError: (error) => {
        console.error("Failed to update full KYC:", error);
      },
    });
  };

  const useUpdateTutor = () => {
    const { id } = useParams();
    const uploadMutation = useUploadUserFiles();
    const updateMutation = useMutation({
      mutationFn: ({ id, data }: { id: string; data: UserFormData }) =>
        UserService.updateTutor(id, data),
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["all-tutors"] });
      },
      onError: (error) => {
        console.error("Failed to update tutor:", error);
      },
    });
    return useMutation({
      mutationFn: async ({ id, data }: { id: string; data: UserFormData }) => {
        const filesToUpload: UserUploadFiles = {};

        if (data.passport_doc instanceof File) {
          filesToUpload.passport_doc = data.passport_doc;
        }
        if (data.proof_address_doc instanceof File) {
          filesToUpload.proof_address_doc = data.proof_address_doc;
        }
        if (data.passport_profile instanceof File) {
          filesToUpload.passport_profile = data.passport_profile;
        }
        // Handle additional_documents as array or single file
        if (data.additional_documents) {
          if (Array.isArray(data.additional_documents)) {
            // Filter only File objects from the array
            const fileArray = data.additional_documents.filter(
              (item): item is File => item instanceof File
            );
            if (fileArray.length > 0) {
              filesToUpload.additional_documents = fileArray;
            }
          } else if (data.additional_documents instanceof File) {
            filesToUpload.additional_documents = data.additional_documents;
          }
        }

        let uploadedPaths: {
          passport_doc?: string;
          passport_profile?: string;
          proof_address_doc?: string;
          additional_documents?: string | string[];
        } = {};

        if (Object.keys(filesToUpload).length > 0) {
          const uploadResult = await uploadMutation.mutateAsync(filesToUpload);
          uploadedPaths = uploadResult.data;
        }

        const finalPaths = {
          passport_doc:
            uploadedPaths.passport_doc ||
            (typeof data.passport_doc === "string"
              ? data.passport_doc
              : undefined),
          passport_profile:
            uploadedPaths.passport_profile ||
            (typeof data.passport_profile === "string"
              ? data.passport_profile
              : undefined),
          proof_address_doc:
            uploadedPaths.proof_address_doc ||
            (typeof data.proof_address_doc === "string"
              ? data.proof_address_doc
              : undefined),
          additional_documents: (() => {
            // Combine existing URLs with new uploads
            const existingUrls = Array.isArray(data.additional_documents)
              ? data.additional_documents.filter(
                  (item): item is string => typeof item === "string"
                )
              : typeof data.additional_documents === "string"
              ? [data.additional_documents]
              : [];

            const newUploads = uploadedPaths.additional_documents
              ? Array.isArray(uploadedPaths.additional_documents)
                ? uploadedPaths.additional_documents
                : [uploadedPaths.additional_documents]
              : [];

            // Combine existing and new, filter out empty strings
            const combined = [...existingUrls, ...newUploads].filter(
              (url) => url && url.length > 0
            );

            return combined.length > 0 ? combined : undefined;
          })(),
        };

        const kycData = UserService.transformUserFormData(
          data as unknown as UserFormData,
          finalPaths
        );
        return await updateMutation.mutateAsync({
          id,
          data: kycData as unknown as UserFormData,
        });
      },

      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["all-tutors"] });
        queryClient.invalidateQueries({
          queryKey: ["tutor-details", id],
        });
      },
      onError: (error) => {
        console.error("Failed to update tutor:", error);
      },
    });
  };

  return {
    useUploadUserFiles,
    usePostTutor,
    usePostStudent,
    useUpdateStudent,
    useUpdateTutor,
  };
}

export const useUserById = (id: string) => {
  return useQuery({
    queryKey: ["user-by-id", id],
    queryFn: () => UserService.getUserById(id),
  });
};
