"use client";

import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/providers/AuthContext";
import { toast } from "react-hot-toast";

import FileUpload from "@/components/ui/FileUpload";
import MultiFileUpload from "@/components/ui/MultiFileUpload";
import PhoneNumberInput from "@/components/ui/PhoneNumberInput";
import RadioButton from "@/components/ui/RadioButton";
import Select from "@/components/ui/Select";
import { DotFilledIcon } from "@radix-ui/react-icons";
import { useUser } from "@/hooks/useUser";
import { getImageUrl } from "@/lib/utils";
import { useKYC } from "@/hooks/useKYC";
import { KYCSubmissionData } from "@/types/kyc.types";

const kycValidationSchema = Yup.object({
  fullName: Yup.string()
    .min(2, "Full name must be at least 2 characters")
    .required("Full name is required"),
  mobileNumber: Yup.string()
    .matches(
      /^[0-9]{8,15}$/,
      "Please enter a valid mobile number (8-15 digits)"
    )
    .required("Mobile number is required"),
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email address is required"),
  gender: Yup.string()
    .oneOf(["male", "female"], "Please select a gender")
    .required("Gender is required"),
  residentialStatus: Yup.string()
    .oneOf(["resident", "non-resident"], "Please select residential status")
    .required("Residential status is required"),
  birth_date: Yup.string().required("Birth date is required"),
  birth_place: Yup.string().required("Birth place is required"),
  nationality: Yup.string().required("Nationality is required"),
  phone_code: Yup.string()
    .matches(/^\+[1-9]\d{0,3}$/, "Please select a valid country code")
    .required("Phone code is required"),

  // Current Address
  currentCountry: Yup.string().required("Country is required"),
  currentState: Yup.string().required("State is required"),
  currentStreetAddress: Yup.string()
    .min(5, "Street address must be at least 5 characters")
    .required("Street address is required"),
  currentStreetName: Yup.string().required("Street name is required"),
  currentRoom: Yup.string().required("Room is required"),
  currentFlat: Yup.string().required("Flat is required"),
  currentBlock: Yup.string().required("Block is required"),
  currentBuildingName: Yup.string().required("Building name is required"),
  currentDistrict: Yup.string().required("District is required"),
  currentTerritory: Yup.string().required("Territory is required"),

  // Permanent Address
  permanentCountry: Yup.string().required("Country is required"),
  permanentState: Yup.string().required("State is required"),
  permanentStreetAddress: Yup.string()
    .min(5, "Street address must be at least 5 characters")
    .required("Street address is required"),
  permanentStreetName: Yup.string().required("Street name is required"),
  permanentRoom: Yup.string().required("Room is required"),
  permanentFlat: Yup.string().required("Flat is required"),
  permanentBlock: Yup.string().required("Block is required"),
  permanentBuildingName: Yup.string().required("Building name is required"),
  permanentDistrict: Yup.string().required("District is required"),
  permanentTerritory: Yup.string().required("Territory is required"),

  // Documents
  hongkongIdNumber: Yup.string()
    .matches(
      /^[A-Z]{1,2}[0-9]{6}\([0-9A]\)$/,
      "Please enter a valid Hong Kong ID format (e.g., A123456(7))"
    )
    .required("Hong Kong ID number is required"),
  passportNumber: Yup.string()
    .min(6, "Passport number must be at least 6 characters")
    .required("Passport number is required"),

  // File uploads
  passportCopy: Yup.mixed()
    .test("fileOrString", "Passport copy is required", (value) => {
      return (
        value instanceof File || (typeof value === "string" && value.length > 0)
      );
    })
    .required("Passport copy is required"),
  proofAddress: Yup.mixed()
    .test("fileOrString", "Proof of address is required", (value) => {
      return (
        value instanceof File || (typeof value === "string" && value.length > 0)
      );
    })
    .required("Proof of address is required"),
  ppSizePhoto: Yup.mixed()
    .test("fileOrString", "PP size photo is required", (value) => {
      return (
        value instanceof File || (typeof value === "string" && value.length > 0)
      );
    })
    .required("PP size photo is required"),
  additionalDocuments: Yup.mixed()
    .test(
      "fileOrStringArray",
      "Additional documents must be valid files or URLs",
      (value) => {
        if (!value) return true; // Optional field

        // Single file or string
        if (
          value instanceof File ||
          (typeof value === "string" && value.length > 0)
        ) {
          return true;
        }

        // Array of files/strings
        if (Array.isArray(value)) {
          if (value.length === 0) return true; // Empty array is allowed
          if (value.length > 5) return false; // Max 5 files

          return value.every(
            (item) =>
              item instanceof File ||
              (typeof item === "string" && item.length > 0)
          );
        }

        return false;
      }
    )
    .nullable(),
});

const countries = [
  "Hong Kong",
  "China",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Singapore",
  "Japan",
  "South Korea",
  "India",
  "Other",
];

const states = [
  "Hong Kong Island",
  "Kowloon",
  "New Territories",
  "Central",
  "Wan Chai",
  "Tsim Sha Tsui",
  "Mong Kok",
  "Causeway Bay",
  "Admiralty",
  "Other",
];

export default function KYCPage() {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [edit, setEdit] = useState(false);
  const [sameAsCurrentAddress, setSameAsCurrentAddress] = useState(false);
  const { useGetUserProfile } = useUser();
  const { useSubmitFullKYC, useUpdateFullKYC } = useKYC();

  const { data: userData } = useGetUserProfile();
  const updateKYCMutation = useUpdateFullKYC();
  const kyc = userData?.data.user.kyc;

  const submitKYCMutation = useSubmitFullKYC();

  useEffect(() => {
    if (kyc?.status === "rejected") {
      setEdit(true);
    }
  }, [kyc]);

  const initialValues = {
    fullName: kyc?.legal_name || `${user?.first_name} ${user?.last_name}` || "",
    mobileNumber: kyc?.phone_no || user?.phone || "",
    email: user?.email || "",
    gender: kyc?.gender || "",
    birth_date: kyc?.birth_date
      ? new Date(kyc.birth_date).toISOString().split("T")[0]
      : "",
    birth_place: kyc?.birth_place || "",
    nationality: kyc?.nationality || "",
    residentialStatus: kyc?.residential_status || "",
    phone_code: kyc?.phone_code || "+852",

    // Current Address
    currentCountry: kyc?.current_address?.country || "",
    currentState: kyc?.current_address?.state || "",
    currentStreetAddress: kyc?.current_address?.street_address || "",
    currentStreetName: kyc?.current_address?.street_name || "",
    currentRoom: kyc?.current_address?.room || "",
    currentFlat: kyc?.current_address?.flat || "",
    currentBlock: kyc?.current_address?.block || "",
    currentBuildingName: kyc?.current_address?.building_name || "",
    currentDistrict: kyc?.current_address?.district || "",
    currentTerritory: kyc?.current_address?.territory || "",

    // Permanent Address
    permanentCountry: kyc?.permanent_address?.country || "",
    permanentState: kyc?.permanent_address?.state || "",
    permanentStreetAddress: kyc?.permanent_address?.street_address || "",
    permanentStreetName: kyc?.permanent_address?.street_name || "",
    permanentRoom: kyc?.permanent_address?.room || "",
    permanentFlat: kyc?.permanent_address?.flat || "",
    permanentBlock: kyc?.permanent_address?.block || "",
    permanentBuildingName: kyc?.permanent_address?.building_name || "",
    permanentDistrict: kyc?.permanent_address?.district || "",
    permanentTerritory: kyc?.permanent_address?.territory || "",

    hongkongIdNumber: kyc?.hongkong_id || "",
    passportNumber: kyc?.passport_number || "",
    passportCopy: getImageUrl(kyc?.passport_doc || "") || "",
    proofAddress: getImageUrl(kyc?.proof_address_doc || "") || "",
    ppSizePhoto: getImageUrl(kyc?.passport_profile || "") || "",
    additionalDocuments: (() => {
      // Handle array of additional documents
      if (
        kyc?.additional_documents &&
        Array.isArray(kyc.additional_documents)
      ) {
        return kyc.additional_documents
          .map((doc) => getImageUrl(doc?.doc_url || ""))
          .filter((url): url is string => url !== null && url.length > 0);
      }
      return [];
    })(),
  };
  // Function to handle "Same as current address" checkbox
  const handleSameAddressChange = (
    checked: boolean,
    setFieldValue: (field: string, value: any) => void,
    values: typeof initialValues
  ) => {
    setSameAsCurrentAddress(checked);

    if (checked) {
      // Copy current address to permanent address
      setFieldValue("permanentCountry", values.currentCountry);
      setFieldValue("permanentState", values.currentState);
      setFieldValue("permanentStreetAddress", values.currentStreetAddress);
      setFieldValue("permanentStreetName", values.currentStreetName);
      setFieldValue("permanentRoom", values.currentRoom);
      setFieldValue("permanentFlat", values.currentFlat);
      setFieldValue("permanentBlock", values.currentBlock);
      setFieldValue("permanentBuildingName", values.currentBuildingName);
      setFieldValue("permanentDistrict", values.currentDistrict);
      setFieldValue("permanentTerritory", values.currentTerritory);
    } else {
      // Clear permanent address fields
      setFieldValue("permanentCountry", "");
      setFieldValue("permanentState", "");
      setFieldValue("permanentStreetAddress", "");
      setFieldValue("permanentStreetName", "");
      setFieldValue("permanentRoom", "");
      setFieldValue("permanentFlat", "");
      setFieldValue("permanentBlock", "");
      setFieldValue("permanentBuildingName", "");
      setFieldValue("permanentDistrict", "");
      setFieldValue("permanentTerritory", "");
    }
  };

  const handleSubmit = async (values: typeof initialValues) => {
    setIsSubmitting(true);
    try {
      // Transform the form values to match KYCSubmissionData interface
      const submissionData: KYCSubmissionData = {
        fullName: values.fullName,
        mobileNumber: values.mobileNumber,
        email: values.email,
        gender: values.gender as "male" | "female",
        birth_date: values.birth_date,
        birth_place: values.birth_place,
        nationality: values.nationality,
        residentialStatus: values.residentialStatus as
          | "resident"
          | "non-resident",
        phone_code: values.phone_code,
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
        hongkongIdNumber: values.hongkongIdNumber,
        passportNumber: values.passportNumber,
        passportCopy: values.passportCopy,
        proofAddress: values.proofAddress,
        ppSizePhoto: values.ppSizePhoto,
        additionalDocuments: values.additionalDocuments,
      };
      if (edit) {
        await updateKYCMutation.mutateAsync({
          id: kyc?._id || "",
          formData: submissionData,
        });
      } else {
        await submitKYCMutation.mutateAsync(submissionData);
      }

      toast.success(
        edit
          ? "KYC updated successfully!"
          : "KYC verification submitted successfully!"
      );
      window.location.href = "/training/user/profile";
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to submit KYC verification. Please try again.";
      toast.error(errorMessage);
      console.error("KYC submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen  py-10">
      <div className="section-width flex flex-col gap-10">
        <h1 className="text-4xl font-bold mb-2">KYC Verification</h1>
        <div className="max-w-4xl">
          <Formik
            initialValues={initialValues}
            validationSchema={kycValidationSchema}
            enableReinitialize={true}
            onSubmit={handleSubmit}
          >
            {({ values, errors, touched, setFieldValue }) => (
              <Form className="space-y-8">
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-primarypb-2">
                    Personal Details
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Full Name*
                      </label>
                      <Field name="fullName">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="eg John Doe"
                            error={!!(errors.fullName && touched.fullName)}
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="fullName"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Mobile Number*
                      </label>
                      <PhoneNumberInput
                        phoneCodeValue={values.phone_code}
                        phoneNumberValue={values.mobileNumber}
                        onPhoneCodeChange={(code) =>
                          setFieldValue("phone_code", code)
                        }
                        onPhoneNumberChange={(number) =>
                          setFieldValue("mobileNumber", number)
                        }
                        phoneCodeError={
                          !!(errors.phone_code && touched.phone_code)
                        }
                        phoneNumberError={
                          !!(errors.mobileNumber && touched.mobileNumber)
                        }
                      />
                      <div className="flex flex-col gap-1">
                        <ErrorMessage
                          name="phone_code"
                          component="div"
                          className="text-red-500 text-sm"
                        />
                        <ErrorMessage
                          name="mobileNumber"
                          component="div"
                          className="text-red-500 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Email Address*
                      </label>
                      <Field name="email">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            type="email"
                            placeholder="Email Address"
                            error={!!(errors.email && touched.email)}
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-black-80">
                        Birth Date
                      </label>
                      <Field name="birth_date">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            type="date"
                            placeholder="Birth Date"
                            style={{ direction: "rtl", textAlign: "left" }}
                            error={!!(errors.birth_date && touched.birth_date)}
                            max={
                              new Date(
                                new Date().setFullYear(
                                  new Date().getFullYear() - 10
                                )
                              )
                                .toISOString()
                                .split("T")[0]
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="birth_date"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Birth Place
                      </label>
                      <Field name="birth_place">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            type="text"
                            placeholder="Birth Place"
                            error={
                              !!(errors.birth_place && touched.birth_place)
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Nationality
                      </label>
                      <Field name="nationality">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            type="text"
                            placeholder="Nationality"
                            error={
                              !!(errors.nationality && touched.nationality)
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="birth_date"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80 block mb-3">
                        Residential Status
                      </label>
                      <div className="flex gap-4">
                        <RadioButton
                          name="residentialStatus"
                          value="resident"
                          checked={values.residentialStatus === "resident"}
                          onChange={(value) =>
                            setFieldValue("residentialStatus", value)
                          }
                          label="Resident"
                          icon="🏠"
                        />
                        <RadioButton
                          name="residentialStatus"
                          value="non-resident"
                          checked={values.residentialStatus === "non-resident"}
                          onChange={(value) =>
                            setFieldValue("residentialStatus", value)
                          }
                          label="Non-Resident"
                          icon="🌍"
                        />
                      </div>
                      <ErrorMessage
                        name="residentialStatus"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-black-80 block mb-3">
                        Gender
                      </label>
                      <div className="flex gap-4">
                        <RadioButton
                          name="gender"
                          value="male"
                          checked={values.gender === "male"}
                          onChange={(value) => setFieldValue("gender", value)}
                          label="Male"
                          icon="♂"
                        />
                        <RadioButton
                          name="gender"
                          value="female"
                          checked={values.gender === "female"}
                          onChange={(value) => setFieldValue("gender", value)}
                          label="Female"
                          icon="♀"
                        />
                      </div>
                      <ErrorMessage
                        name="gender"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Current Address */}
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-primary pb-2">
                    Current Address
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Country
                      </label>
                      <Select
                        name="currentCountry"
                        value={values.currentCountry}
                        onChange={(value) =>
                          setFieldValue("currentCountry", value)
                        }
                        options={countries}
                        placeholder="Select Country"
                        error={
                          !!(errors.currentCountry && touched.currentCountry)
                        }
                      />
                      <ErrorMessage
                        name="currentCountry"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        State
                      </label>
                      <Select
                        name="currentState"
                        value={values.currentState}
                        onChange={(value) =>
                          setFieldValue("currentState", value)
                        }
                        options={states}
                        placeholder="State"
                        error={!!(errors.currentState && touched.currentState)}
                      />
                      <ErrorMessage
                        name="currentState"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-black-80">
                      Street Address
                    </label>
                    <Field name="currentStreetAddress">
                      {({ field }: any) => (
                        <Input
                          {...field}
                          placeholder="Street Address"
                          error={
                            !!(
                              errors.currentStreetAddress &&
                              touched.currentStreetAddress
                            )
                          }
                        />
                      )}
                    </Field>
                    <ErrorMessage
                      name="currentStreetAddress"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  {/* Additional Current Address Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Street Name*
                      </label>
                      <Field name="currentStreetName">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="Street Name"
                            error={
                              !!(
                                errors.currentStreetName &&
                                touched.currentStreetName
                              )
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="currentStreetName"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Room*
                      </label>
                      <Field name="currentRoom">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="Room"
                            error={
                              !!(errors.currentRoom && touched.currentRoom)
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="currentRoom"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Flat*
                      </label>
                      <Field name="currentFlat">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="Flat"
                            error={
                              !!(errors.currentFlat && touched.currentFlat)
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="currentFlat"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Block*
                      </label>
                      <Field name="currentBlock">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="Block"
                            error={
                              !!(errors.currentBlock && touched.currentBlock)
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="currentBlock"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Building Name*
                      </label>
                      <Field name="currentBuildingName">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="Building Name"
                            error={
                              !!(
                                errors.currentBuildingName &&
                                touched.currentBuildingName
                              )
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="currentBuildingName"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        District*
                      </label>
                      <Field name="currentDistrict">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="District"
                            error={
                              !!(
                                errors.currentDistrict &&
                                touched.currentDistrict
                              )
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="currentDistrict"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-black-80">
                      Territory*
                    </label>
                    <Field name="currentTerritory">
                      {({ field }: any) => (
                        <Input
                          {...field}
                          placeholder="Territory"
                          error={
                            !!(
                              errors.currentTerritory &&
                              touched.currentTerritory
                            )
                          }
                        />
                      )}
                    </Field>
                    <ErrorMessage
                      name="currentTerritory"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                </div>

                {/* Permanent Address */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-primary pb-2">
                      Permanent Address
                    </h2>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="sameAsCurrentAddress"
                        checked={sameAsCurrentAddress}
                        onChange={(e) =>
                          handleSameAddressChange(
                            e.target.checked,
                            setFieldValue,
                            values
                          )
                        }
                        className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary focus:ring-2"
                      />
                      <label
                        htmlFor="sameAsCurrentAddress"
                        className="text-sm font-medium text-black-80 cursor-pointer"
                      >
                        Same as current address
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Country
                      </label>
                      <Select
                        name="permanentCountry"
                        value={values.permanentCountry}
                        onChange={(value) =>
                          setFieldValue("permanentCountry", value)
                        }
                        options={countries}
                        placeholder="Select Country"
                        disabled={sameAsCurrentAddress}
                        error={
                          !!(
                            errors.permanentCountry && touched.permanentCountry
                          )
                        }
                      />
                      <ErrorMessage
                        name="permanentCountry"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        State
                      </label>
                      <Select
                        name="permanentState"
                        value={values.permanentState}
                        onChange={(value) =>
                          setFieldValue("permanentState", value)
                        }
                        options={states}
                        placeholder="State"
                        disabled={sameAsCurrentAddress}
                        error={
                          !!(errors.permanentState && touched.permanentState)
                        }
                      />
                      <ErrorMessage
                        name="permanentState"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-black-80">
                      Street Address
                    </label>
                    <Field name="permanentStreetAddress">
                      {({ field }: any) => (
                        <Input
                          {...field}
                          placeholder="Street Address"
                          disabled={sameAsCurrentAddress}
                          error={
                            !!(
                              errors.permanentStreetAddress &&
                              touched.permanentStreetAddress
                            )
                          }
                        />
                      )}
                    </Field>
                    <ErrorMessage
                      name="permanentStreetAddress"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  {/* Additional Permanent Address Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Street Name*
                      </label>
                      <Field name="permanentStreetName">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="Street Name"
                            disabled={sameAsCurrentAddress}
                            error={
                              !!(
                                errors.permanentStreetName &&
                                touched.permanentStreetName
                              )
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="permanentStreetName"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Room*
                      </label>
                      <Field name="permanentRoom">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="Room"
                            disabled={sameAsCurrentAddress}
                            error={
                              !!(errors.permanentRoom && touched.permanentRoom)
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="permanentRoom"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Flat*
                      </label>
                      <Field name="permanentFlat">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="Flat"
                            disabled={sameAsCurrentAddress}
                            error={
                              !!(errors.permanentFlat && touched.permanentFlat)
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="permanentFlat"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Block*
                      </label>
                      <Field name="permanentBlock">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="Block"
                            disabled={sameAsCurrentAddress}
                            error={
                              !!(
                                errors.permanentBlock && touched.permanentBlock
                              )
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="permanentBlock"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Building Name*
                      </label>
                      <Field name="permanentBuildingName">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="Building Name"
                            disabled={sameAsCurrentAddress}
                            error={
                              !!(
                                errors.permanentBuildingName &&
                                touched.permanentBuildingName
                              )
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="permanentBuildingName"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        District*
                      </label>
                      <Field name="permanentDistrict">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="District"
                            disabled={sameAsCurrentAddress}
                            error={
                              !!(
                                errors.permanentDistrict &&
                                touched.permanentDistrict
                              )
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="permanentDistrict"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-black-80">
                      Territory*
                    </label>
                    <Field name="permanentTerritory">
                      {({ field }: any) => (
                        <Input
                          {...field}
                          placeholder="Territory"
                          disabled={sameAsCurrentAddress}
                          error={
                            !!(
                              errors.permanentTerritory &&
                              touched.permanentTerritory
                            )
                          }
                        />
                      )}
                    </Field>
                    <ErrorMessage
                      name="permanentTerritory"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                </div>

                {/* Documents */}
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-primary pb-2">
                    Documents
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Hongkong ID Number
                      </label>
                      <Field name="hongkongIdNumber">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="Hongkong ID Number"
                            error={
                              !!(
                                errors.hongkongIdNumber &&
                                touched.hongkongIdNumber
                              )
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="hongkongIdNumber"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-black-80">
                        Passport Number
                      </label>
                      <Field name="passportNumber">
                        {({ field }: any) => (
                          <Input
                            {...field}
                            placeholder="Passport Number"
                            error={
                              !!(
                                errors.passportNumber && touched.passportNumber
                              )
                            }
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="passportNumber"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FileUpload
                      name="passportCopy"
                      label="Upload you passport copy"
                      required
                      initialValue={values.passportCopy as string}
                      error={
                        errors.passportCopy && touched.passportCopy
                          ? errors.passportCopy
                          : undefined
                      }
                      onFileChange={(file) =>
                        setFieldValue("passportCopy", file)
                      }
                    />

                    <FileUpload
                      name="proofAddress"
                      label="Proof Address"
                      required
                      initialValue={values.proofAddress as string}
                      error={
                        errors.proofAddress && touched.proofAddress
                          ? errors.proofAddress
                          : undefined
                      }
                      onFileChange={(file) =>
                        setFieldValue("proofAddress", file)
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FileUpload
                      name="ppSizePhoto"
                      label="PP size photo"
                      required
                      initialValue={values.ppSizePhoto as string}
                      error={
                        errors.ppSizePhoto && touched.ppSizePhoto
                          ? errors.ppSizePhoto
                          : undefined
                      }
                      onFileChange={(file) =>
                        setFieldValue("ppSizePhoto", file)
                      }
                    />

                    <MultiFileUpload
                      name="additionalDocuments"
                      label="Additional Documents"
                      maxFiles={5}
                      initialValues={
                        values.additionalDocuments as (string | File)[]
                      }
                      error={errors.additionalDocuments as string}
                      onFilesChange={(files) =>
                        setFieldValue("additionalDocuments", files)
                      }
                    />
                  </div>
                </div>

                <div className="flex pt-6">
                  <Button
                    type="submit"
                    variant="secondary"
                    className="py-4 text-white bg-primary gap-5"
                    loading={isSubmitting}
                    disabled={
                      isSubmitting ||
                      ["verified", "pending"].includes(kyc?.status || "")
                    }
                  >
                    {isSubmitting
                      ? "SUBMITTING..."
                      : edit
                      ? "UPDATE"
                      : "SUBMIT"}
                    <DotFilledIcon
                      className="w-5 h-5"
                      fill="white"
                      string="#fff"
                    />
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}
