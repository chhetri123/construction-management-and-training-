"use client";
import { useParams, useRouter } from "next/navigation";
import UserForm from "@/components/user/UserForm";
import { Typography } from "@mui/material";
import { Box } from "@mui/material";
import { useUserById, useUsers } from "@/hooks/useUsers";
import { User, UserFormData, UserFormValues } from "@/types/user.types";
import toast from "react-hot-toast";
import { getImageUrl } from "@/lib/utils";

const TutorPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const { usePostTutor, useUpdateTutor } = useUsers();

  const postTutor = usePostTutor();
  const updateTutor = useUpdateTutor();
  let tutor: User | null = null;
  if (id !== "add-new") {
    const { data: tutorData } = useUserById(id as string);
    tutor = tutorData?.data.user || null;
  }
  const handleSubmit = async (values: UserFormValues) => {
    try {
      const submissionData: UserFormData = {
        legal_name: values.fullName,
        phone_no: values.mobileNumber,
        phone_code: values.phoneCode,
        email: values.email,
        gender: values.gender as "male" | "female",
        birth_date: values.birth_date
          ? new Date(values.birth_date).toISOString()
          : "",
        birth_place: values.birth_place,
        nationality: values.nationality,
        residential_status: values.residentialStatus as
          | "resident"
          | "non-resident",
        current_address: {
          country: values.currentCountry,
          state: values.currentState,
          street_address: values.currentStreetAddress,
          street_name: values.currentStreetName,
          room: values.currentRoom,
          flat: values.currentFlat,
          block: values.currentBlock,
          building_name: values.currentBuildingName,
          district: values.currentDistrict,
          territory: values.currentTerritory,
        },
        permanent_address: {
          country: values.permanentCountry,
          state: values.permanentState,
          street_address: values.permanentStreetAddress,
          street_name: values.permanentStreetName,
          room: values.permanentRoom,
          flat: values.permanentFlat,
          block: values.permanentBlock,
          building_name: values.permanentBuildingName,
          district: values.permanentDistrict,
          territory: values.permanentTerritory,
        },
        hongkong_id: values.hongkongIdNumber,
        passport_number: values.passportNumber,
        passport_doc: values.passportCopy,
        proof_address_doc: values.proofAddress,
        passport_profile: values.ppSizePhoto,
        additional_documents: values.additionalDocuments,
        language: values.language,
        role: "tutor",
      };

      if (id === "add-new") {
        await postTutor.mutateAsync(submissionData);
      } else {
        await updateTutor.mutateAsync({
          id: id as string,
          data: submissionData,
        });
      }

      toast.success(
        id === "add-new"
          ? "Tutor added successfully!"
          : "Tutor updated successfully!"
      );
      // router.push("/tutors");
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to submit tutor. Please try again.";
      toast.error(errorMessage);
      console.error("Tutor submission error:", error);
    }
  };

  if (id === "add-new") {
    return (
      <Box>
        <Typography variant="h4" sx={{ mb: 4 }}>
          Add New Tutor
        </Typography>
        <UserForm
          onSubmit={handleSubmit}
          isEdit={false}
          formType="tutor"
          isLoading={postTutor.isPending}
        />
      </Box>
    );
  }
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Edit Tutor
      </Typography>
      <UserForm
        onSubmit={handleSubmit}
        isEdit={true}
        formType="tutor"
        initialValues={{
          fullName: tutor?.kyc?.legal_name || "",
          mobileNumber: tutor?.kyc?.phone_no,
          phoneCode: tutor?.kyc?.phone_code,
          email: tutor?.email,
          gender: tutor?.kyc?.gender,
          birth_date: tutor?.kyc?.birth_date,
          birth_place: tutor?.kyc?.birth_place,
          nationality: tutor?.kyc?.nationality,
          residentialStatus: tutor?.kyc?.residential_status as
            | "resident"
            | "non-resident",
          currentCountry: tutor?.kyc?.current_address.country,
          currentState: tutor?.kyc?.current_address.state,
          currentStreetAddress: tutor?.kyc?.current_address.street_address,
          currentStreetName: tutor?.kyc?.current_address.street_name || "",
          currentRoom: tutor?.kyc?.current_address.room || "",
          currentFlat: tutor?.kyc?.current_address.flat || "",
          currentBlock: tutor?.kyc?.current_address.block || "",
          currentBuildingName: tutor?.kyc?.current_address.building_name || "",
          currentDistrict: tutor?.kyc?.current_address.district || "",
          currentTerritory: tutor?.kyc?.current_address.territory || "",
          permanentCountry: tutor?.kyc?.permanent_address.country,
          permanentState: tutor?.kyc?.permanent_address.state,
          permanentStreetAddress: tutor?.kyc?.permanent_address.street_address,
          permanentStreetName: tutor?.kyc?.permanent_address.street_name || "",
          permanentRoom: tutor?.kyc?.permanent_address.room || "",
          permanentFlat: tutor?.kyc?.permanent_address.flat || "",
          permanentBlock: tutor?.kyc?.permanent_address.block || "",
          permanentBuildingName:
            tutor?.kyc?.permanent_address.building_name || "",
          permanentDistrict: tutor?.kyc?.permanent_address.district || "",
          permanentTerritory: tutor?.kyc?.permanent_address.territory || "",
          hongkongIdNumber: tutor?.kyc?.hongkong_id,
          passportNumber: tutor?.kyc?.passport_number,
          passportCopy: getImageUrl(tutor?.kyc?.passport_doc || ""),
          proofAddress: getImageUrl(tutor?.kyc?.proof_address_doc || ""),
          ppSizePhoto: getImageUrl(tutor?.kyc?.passport_profile || ""),
          language: tutor?.language || "",
          additionalDocuments:
            tutor?.kyc?.additional_documents?.map((doc) => doc?.doc_url) || [],
        }}
        isLoading={updateTutor.isPending}
      />
    </Box>
  );
};

export default TutorPage;
