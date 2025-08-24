"use client";

import { useParams, useRouter } from "next/navigation";
import UserForm from "@/components/user/UserForm";
import { Typography } from "@mui/material";
import { Box } from "@mui/material";
import { useUsers, useUserById } from "@/hooks/useUsers";
import { User } from "@/types/user.types";
import { getImageUrl } from "@/lib/utils";
import { UserFormValues, UserFormData } from "@/types/user.types";
import toast from "react-hot-toast";

const StudentPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const { usePostStudent, useUpdateStudent } = useUsers();

  const postStudent = usePostStudent();
  const updateStudent = useUpdateStudent();

  let student: User | null = null;

  if (id !== "add-new") {
    const { data: studentData } = useUserById(id as string);
    student = studentData?.data.user || null;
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
        role: "student",
      };

      // Step 2: Submit data
      if (id === "add-new") {
        await postStudent.mutateAsync(submissionData);
      } else {
        await updateStudent.mutateAsync({
          id: id as string,
          formData: submissionData,
        });
      }

      // Step 3: Handle success
      toast.success(
        id === "add-new"
          ? "Student added successfully!"
          : "Student updated successfully!"
      );
      router.push("/students");
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to submit student. Please try again.";
      toast.error(errorMessage);
    }
  };

  if (id === "add-new") {
    return (
      <Box>
        <Typography variant="h4" sx={{ mb: 4 }}>
          Add New Student
        </Typography>
        <UserForm
          onSubmit={handleSubmit}
          isEdit={false}
          formType="student"
          isLoading={postStudent.isPending}
        />
      </Box>
    );
  }
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Edit Student
      </Typography>
      <UserForm
        onSubmit={handleSubmit}
        isEdit={true}
        formType="student"
        initialValues={{
          fullName: student?.kyc?.legal_name || "",
          mobileNumber: student?.kyc?.phone_no,
          phoneCode: student?.kyc?.phone_code,
          email: student?.email,
          gender: student?.kyc?.gender,
          birth_date: student?.kyc?.birth_date,
          birth_place: student?.kyc?.birth_place,
          nationality: student?.kyc?.nationality,
          residentialStatus: student?.kyc?.residential_status as
            | "resident"
            | "non-resident",
          currentCountry: student?.kyc?.current_address.country,
          currentState: student?.kyc?.current_address.state,
          currentStreetAddress: student?.kyc?.current_address.street_address,
          currentStreetName: student?.kyc?.current_address.street_name || "",
          currentRoom: student?.kyc?.current_address.room || "",
          currentFlat: student?.kyc?.current_address.flat || "",
          currentBlock: student?.kyc?.current_address.block || "",
          currentBuildingName:
            student?.kyc?.current_address.building_name || "",
          currentDistrict: student?.kyc?.current_address.district || "",
          currentTerritory: student?.kyc?.current_address.territory || "",
          permanentCountry: student?.kyc?.permanent_address.country,
          permanentState: student?.kyc?.permanent_address.state,
          permanentStreetAddress:
            student?.kyc?.permanent_address.street_address,
          permanentStreetName:
            student?.kyc?.permanent_address.street_name || "",
          permanentRoom: student?.kyc?.permanent_address.room || "",
          permanentFlat: student?.kyc?.permanent_address.flat || "",
          permanentBlock: student?.kyc?.permanent_address.block || "",
          permanentBuildingName:
            student?.kyc?.permanent_address.building_name || "",
          permanentDistrict: student?.kyc?.permanent_address.district || "",
          permanentTerritory: student?.kyc?.permanent_address.territory || "",
          hongkongIdNumber: student?.kyc?.hongkong_id,
          passportNumber: student?.kyc?.passport_number,
          passportCopy: getImageUrl(student?.kyc?.passport_doc || ""),
          proofAddress: getImageUrl(student?.kyc?.proof_address_doc || ""),
          ppSizePhoto: getImageUrl(student?.kyc?.passport_profile || ""),
          additionalDocuments: (() => {
            // Handle array of additional documents
            if (
              student?.kyc?.additional_documents &&
              Array.isArray(student?.kyc?.additional_documents)
            ) {
              return student?.kyc?.additional_documents
                .map((doc) => getImageUrl(doc?.doc_url || ""))
                .filter((url): url is string => url !== null && url.length > 0);
            }
            return [];
          })(),
        }}
        isLoading={updateStudent.isPending}
      />
    </Box>
  );
};

export default StudentPage;
