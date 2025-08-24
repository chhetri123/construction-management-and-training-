"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { KYCService } from "../service/kyc.service";
import {
  KYCSubmissionData,
  KYCUploadFiles,
  KYCUploadResponse,
  KYCSubmitResponse,
} from "../types/kyc.types";
import { userKeys } from "./useUser";

export const kycKeys = {
  all: ["kyc"] as const,
  submission: () => [...kycKeys.all, "submission"] as const,
  upload: () => [...kycKeys.all, "upload"] as const,
};

export function useKYC() {
  const queryClient = useQueryClient();

  const useUploadKYCFiles = () => {
    return useMutation({
      mutationFn: (files: KYCUploadFiles) => KYCService.uploadKYCFiles(files),
      onSuccess: (data: KYCUploadResponse) => {
        queryClient.invalidateQueries({ queryKey: kycKeys.all });
      },
      onError: (error) => {
        console.error("Failed to upload KYC files:", error);
      },
    });
  };

  const useSubmitKYC = () => {
    return useMutation({
      mutationFn: (data: KYCSubmissionData) => KYCService.submitKYC(data),
      onSuccess: (data: KYCSubmitResponse) => {
        // Invalidate both KYC and user profile data
        queryClient.invalidateQueries({ queryKey: kycKeys.all });
        queryClient.invalidateQueries({ queryKey: userKeys.profile() });
      },
      onError: (error) => {
        console.error("Failed to submit KYC:", error);
      },
    });
  };

  const useSubmitFullKYC = () => {
    const uploadMutation = useUploadKYCFiles();
    const submitMutation = useSubmitKYC();

    return useMutation({
      mutationFn: async (formData: KYCSubmissionData) => {
        const filesToUpload: KYCUploadFiles = {};

        if (formData.passportCopy instanceof File) {
          filesToUpload.passport_doc = formData.passportCopy;
        }
        if (formData.proofAddress instanceof File) {
          filesToUpload.proof_address_doc = formData.proofAddress;
        }
        if (formData.ppSizePhoto instanceof File) {
          filesToUpload.passport_profile = formData.ppSizePhoto;
        }

        // Handle additional documents array
        if (formData.additionalDocuments) {
          const additionalFiles: File[] = [];

          if (Array.isArray(formData.additionalDocuments)) {
            // Filter out only File objects from the array
            formData.additionalDocuments.forEach((item) => {
              if (item instanceof File) {
                additionalFiles.push(item);
              }
            });
          } else if (formData.additionalDocuments instanceof File) {
            additionalFiles.push(formData.additionalDocuments);
          }

          if (additionalFiles.length > 0) {
            filesToUpload.additional_documents =
              additionalFiles.length === 1
                ? additionalFiles[0]
                : additionalFiles;
          }
        }

        let uploadedPaths: {
          passport_doc?: string;
          passport_profile?: string;
          proof_address_doc?: string;
          additional_documents?: string[];
        } = {};

        if (Object.keys(filesToUpload).length > 0) {
          const uploadResult = await uploadMutation.mutateAsync(filesToUpload);
          uploadedPaths = uploadResult.data;
        }

        // Step 3: Use existing paths for files that weren't uploaded
        const finalPaths = {
          passport_doc:
            uploadedPaths.passport_doc ||
            (typeof formData.passportCopy === "string"
              ? formData.passportCopy
              : undefined),
          passport_profile:
            uploadedPaths.passport_profile ||
            (typeof formData.ppSizePhoto === "string"
              ? formData.ppSizePhoto
              : undefined),
          proof_address_doc:
            uploadedPaths.proof_address_doc ||
            (typeof formData.proofAddress === "string"
              ? formData.proofAddress
              : undefined),
          additional_documents: (() => {
            // Combine uploaded paths with existing string URLs
            const allPaths: string[] = [];

            // Add uploaded file paths
            if (uploadedPaths.additional_documents) {
              allPaths.push(...uploadedPaths.additional_documents);
            }

            // Add existing string URLs
            if (formData.additionalDocuments) {
              if (Array.isArray(formData.additionalDocuments)) {
                formData.additionalDocuments.forEach((item) => {
                  if (typeof item === "string" && item.length > 0) {
                    allPaths.push(item);
                  }
                });
              } else if (
                typeof formData.additionalDocuments === "string" &&
                formData.additionalDocuments.length > 0
              ) {
                allPaths.push(formData.additionalDocuments);
              }
            }

            return allPaths.length > 0 ? allPaths : undefined;
          })(),
        };

        // Step 4: Transform and submit KYC data
        const kycData = KYCService.transformKYCData(
          formData as unknown as KYCSubmissionData,
          finalPaths
        );
        return await submitMutation.mutateAsync(
          kycData as unknown as KYCSubmissionData
        );
      },
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: kycKeys.all });
        queryClient.invalidateQueries({ queryKey: userKeys.profile() });
      },
      onError: (error) => {
        console.error("Failed to submit full KYC:", error);
      },
    });
  };

  const useUpdateFullKYC = () => {
    const uploadMutation = useUploadKYCFiles();
    const updateMutation = useMutation({
      mutationFn: ({ id, data }: { id: string; data: KYCSubmissionData }) =>
        KYCService.updateKYC(id, data),
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: kycKeys.all });
        queryClient.invalidateQueries({ queryKey: userKeys.profile() });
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
        formData: KYCSubmissionData;
      }) => {
        // Step 1: Collect files that need to be uploaded
        const filesToUpload: KYCUploadFiles = {};

        if (formData.passportCopy instanceof File) {
          filesToUpload.passport_doc = formData.passportCopy;
        }
        if (formData.proofAddress instanceof File) {
          filesToUpload.proof_address_doc = formData.proofAddress;
        }
        if (formData.ppSizePhoto instanceof File) {
          filesToUpload.passport_profile = formData.ppSizePhoto;
        }

        // Handle additional documents array
        if (formData.additionalDocuments) {
          const additionalFiles: File[] = [];

          if (Array.isArray(formData.additionalDocuments)) {
            // Filter out only File objects from the array
            formData.additionalDocuments.forEach((item) => {
              if (item instanceof File) {
                additionalFiles.push(item);
              }
            });
          } else if (formData.additionalDocuments instanceof File) {
            additionalFiles.push(formData.additionalDocuments);
          }

          if (additionalFiles.length > 0) {
            filesToUpload.additional_documents =
              additionalFiles.length === 1
                ? additionalFiles[0]
                : additionalFiles;
          }
        }

        let uploadedPaths: {
          passport_doc?: string;
          passport_profile?: string;
          proof_address_doc?: string;
          additional_documents?: string[];
        } = {};

        if (Object.keys(filesToUpload).length > 0) {
          const uploadResult = await uploadMutation.mutateAsync(filesToUpload);
          uploadedPaths = uploadResult.data;
        }

        // Step 3: Use existing paths for files that weren't uploaded
        const finalPaths = {
          passport_doc:
            uploadedPaths.passport_doc ||
            (typeof formData.passportCopy === "string"
              ? formData.passportCopy
              : undefined),
          passport_profile:
            uploadedPaths.passport_profile ||
            (typeof formData.ppSizePhoto === "string"
              ? formData.ppSizePhoto
              : undefined),
          proof_address_doc:
            uploadedPaths.proof_address_doc ||
            (typeof formData.proofAddress === "string"
              ? formData.proofAddress
              : undefined),
          additional_documents: (() => {
            // Combine uploaded paths with existing string URLs
            const allPaths: string[] = [];

            // Add uploaded file paths
            if (uploadedPaths.additional_documents) {
              allPaths.push(...uploadedPaths.additional_documents);
            }

            // Add existing string URLs
            if (formData.additionalDocuments) {
              if (Array.isArray(formData.additionalDocuments)) {
                formData.additionalDocuments.forEach((item) => {
                  if (typeof item === "string" && item.length > 0) {
                    allPaths.push(item);
                  }
                });
              } else if (
                typeof formData.additionalDocuments === "string" &&
                formData.additionalDocuments.length > 0
              ) {
                allPaths.push(formData.additionalDocuments);
              }
            }

            return allPaths.length > 0 ? allPaths : undefined;
          })(),
        };

        // Step 4: Transform and submit KYC data
        const kycData = KYCService.transformKYCData(
          formData as unknown as KYCSubmissionData,
          finalPaths
        );
        return await updateMutation.mutateAsync({
          id,
          data: kycData as unknown as KYCSubmissionData,
        });
      },
      onSuccess: (data) => {
        // Invalidate all related queries
        queryClient.invalidateQueries({ queryKey: kycKeys.all });
        queryClient.invalidateQueries({ queryKey: userKeys.profile() });
      },
      onError: (error) => {
        console.error("Failed to update full KYC:", error);
      },
    });
  };

  return {
    useUploadKYCFiles,
    useSubmitKYC,
    useSubmitFullKYC,
    useUpdateFullKYC,
  };
}
