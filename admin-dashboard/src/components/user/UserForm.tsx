"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Button from "@/components/ui/Button";
import InputField from "@/components/form/InputField";
import PhoneNumberInput from "@/components/form/PhoneNumberInput";
import RadioButton from "@/components/form/RadioButton";
import SelectField from "@/components/form/SelectField";
import FileUpload from "@/components/form/FileUpload";
import MultiFileUpload from "@/components/form/MultiFileUpload";
import { Box, Typography } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { UserFormValues } from "@/types/user.types";
import { ConfirmDialog } from "../ui/Dialog";
import { useState } from "react";

interface UserFormProps {
  initialValues?: Partial<UserFormValues>;
  onSubmit: (values: UserFormValues) => Promise<void> | void;
  isEdit?: boolean;
  isLoading?: boolean;
  formType?: "student" | "tutor";
}

const createUserValidationSchema = (
  formType: "student" | "tutor" = "student"
) => {
  const isStudent = formType === "student";

  return Yup.object({
    fullName: Yup.string()
      .min(2, "Full name must be at least 2 characters")
      .required("Full name is required"),
    phoneCode: Yup.string()
      .matches(/^\+[1-9]\d{0,3}$/, "Please select a valid country code")
      .required("Phone code is required"),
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
    currentCountry: Yup.string().required("Country is required"),
    currentState: Yup.string().required("State is required"),
    currentStreetAddress: Yup.string()
      .min(5, "Street address must be at least 5 characters")
      .required("Street address is required"),
    // Detailed current address fields - mandatory for students only
    currentStreetName: isStudent
      ? Yup.string().required("Street name is required")
      : Yup.string(),
    currentRoom: isStudent
      ? Yup.string().required("Room is required")
      : Yup.string(),
    currentFlat: isStudent
      ? Yup.string().required("Flat is required")
      : Yup.string(),
    currentBlock: isStudent
      ? Yup.string().required("Block is required")
      : Yup.string(),
    currentBuildingName: isStudent
      ? Yup.string().required("Building name is required")
      : Yup.string(),
    currentDistrict: isStudent
      ? Yup.string().required("District is required")
      : Yup.string(),
    currentTerritory: isStudent
      ? Yup.string().required("Territory is required")
      : Yup.string(),
    permanentCountry: Yup.string().required("Country is required"),
    permanentState: Yup.string().required("State is required"),
    permanentStreetAddress: Yup.string()
      .min(5, "Street address must be at least 5 characters")
      .required("Street address is required"),
    // Detailed permanent address fields - mandatory for students only
    permanentStreetName: isStudent
      ? Yup.string().required("Street name is required")
      : Yup.string(),
    permanentRoom: isStudent
      ? Yup.string().required("Room is required")
      : Yup.string(),
    permanentFlat: isStudent
      ? Yup.string().required("Flat is required")
      : Yup.string(),
    permanentBlock: isStudent
      ? Yup.string().required("Block is required")
      : Yup.string(),
    permanentBuildingName: isStudent
      ? Yup.string().required("Building name is required")
      : Yup.string(),
    permanentDistrict: isStudent
      ? Yup.string().required("District is required")
      : Yup.string(),
    permanentTerritory: isStudent
      ? Yup.string().required("Territory is required")
      : Yup.string(),
    hongkongIdNumber: Yup.string()
      .matches(
        /^[A-Z]{1,2}[0-9]{6}\([0-9A]\)$/,
        "Please enter a valid Hong Kong ID format (e.g., A123456(7))"
      )
      .required("Hong Kong ID number is required"),
    passportNumber: Yup.string()
      .min(6, "Passport number must be at least 6 characters")
      .required("Passport number is required"),
    passportCopy: Yup.mixed()
      .test("fileOrString", "Passport copy is required", (value) => {
        return (
          value instanceof File ||
          (typeof value === "string" && value.length > 0)
        );
      })
      .required("Passport copy is required"),
    proofAddress: Yup.mixed()
      .test("fileOrString", "Proof of address is required", (value) => {
        return (
          value instanceof File ||
          (typeof value === "string" && value.length > 0)
        );
      })
      .required("Proof of address is required"),
    ppSizePhoto: Yup.mixed()
      .test("fileOrString", "PP size photo is required", (value) => {
        return (
          value instanceof File ||
          (typeof value === "string" && value.length > 0)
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
};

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

const UserForm = ({
  formType = "student",
  initialValues = {},
  onSubmit,
  isEdit = false,
  isLoading = false,
}: UserFormProps) => {
  const [open, setOpen] = useState(false);
  const handleClose = () => {
    setOpen(false);
  };

  const defaultValues: UserFormValues = {
    fullName: "",
    phoneCode: "+852",
    mobileNumber: "",
    email: "",
    gender: "male",
    birth_date: "",
    birth_place: "",
    nationality: "",
    residentialStatus: "resident",
    currentCountry: "",
    currentState: "",
    currentStreetAddress: "",
    currentStreetName: "",
    currentRoom: "",
    currentFlat: "",
    currentBlock: "",
    currentBuildingName: "",
    currentDistrict: "",
    currentTerritory: "",
    permanentCountry: "",
    permanentState: "",
    permanentStreetAddress: "",
    permanentStreetName: "",
    permanentRoom: "",
    permanentFlat: "",
    permanentBlock: "",
    permanentBuildingName: "",
    permanentDistrict: "",
    permanentTerritory: "",
    hongkongIdNumber: "",
    passportNumber: "",
    passportCopy: "",
    proofAddress: "",
    ppSizePhoto: "",
    additionalDocuments: [],
    sameAsCurrentAddress: false,
    ...initialValues,
  };

  // Handle array conversion for additional documents
  if (
    initialValues.additionalDocuments &&
    !Array.isArray(initialValues.additionalDocuments)
  ) {
    // Convert single file/string to array
    defaultValues.additionalDocuments = [initialValues.additionalDocuments];
  } else if (Array.isArray(initialValues.additionalDocuments)) {
    // Use existing array
    defaultValues.additionalDocuments = initialValues.additionalDocuments;
  }

  if (formType === "tutor") {
    defaultValues.language = initialValues.language || "";
  }

  const validationSchema = createUserValidationSchema(formType).concat(
    formType === "tutor"
      ? Yup.object({
          language: Yup.string().required("Language is required"),
        })
      : Yup.object({})
  );

  return (
    <>
      <Box>
        <Box
          sx={{
            borderRadius: "10px",
            backgroundColor: "#09111A",
            padding: "20px",
            maxWidth: "1000px",
          }}
        >
          <Box>
            <Formik
              initialValues={defaultValues}
              validationSchema={validationSchema}
              enableReinitialize={true}
              onSubmit={(values) => {
                setOpen(true);
              }}
            >
              {({
                values,
                errors,
                touched,
                setFieldValue,
                resetForm,
                isSubmitting,
                validateForm,
              }) => {
                return (
                  <Form className="space-y-16">
                    <Box className="space-y-2">
                      <Typography
                        variant="h5"
                        sx={{
                          mb: 4,
                        }}
                      >
                        Personal Details
                      </Typography>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                          name="fullName"
                          label="Full Name"
                          fullWidth
                        />

                        <PhoneNumberInput
                          phoneCodeValue={values.phoneCode}
                          phoneNumberValue={values.mobileNumber}
                          onPhoneCodeChange={(code) =>
                            setFieldValue("phoneCode", code)
                          }
                          onPhoneNumberChange={(number) =>
                            setFieldValue("mobileNumber", number)
                          }
                          phoneCodeError={
                            !!(errors.phoneCode && touched.phoneCode)
                          }
                          phoneNumberError={
                            !!(errors.mobileNumber && touched.mobileNumber)
                          }
                          label="Mobile Number"
                          fullWidth
                        />
                      </Box>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                          name="email"
                          label="Email Address"
                          fullWidth
                        />

                        <Box>
                          <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DatePicker
                              label="Birth Date"
                              value={
                                values.birth_date
                                  ? new Date(values.birth_date)
                                  : null
                              }
                              onChange={(newValue) => {
                                setFieldValue(
                                  "birth_date",
                                  newValue ? newValue.toISOString() : ""
                                );
                              }}
                              maxDate={
                                new Date(
                                  new Date().setFullYear(
                                    new Date().getFullYear() - 10
                                  )
                                )
                              }
                              slotProps={{
                                textField: {
                                  error: !!(
                                    errors.birth_date && touched.birth_date
                                  ),
                                  fullWidth: true,
                                  InputProps: {
                                    sx: {
                                      borderRadius: "10px",
                                    },
                                  },
                                },

                                calendarHeader: {
                                  sx: {
                                    "& .MuiIconButton-root": {
                                      color: "white",
                                    },
                                  },
                                },
                              }}
                              sx={{
                                backgroundColor: "background.paper",
                                borderRadius: "10px",
                                "& .MuiIconButton-root": {
                                  color: "white",
                                },
                              }}
                            />
                          </LocalizationProvider>
                        </Box>
                      </Box>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                          name="birth_place"
                          label="Birth Place"
                          fullWidth
                        />

                        <InputField
                          name="nationality"
                          label="Nationality"
                          fullWidth
                        />
                      </Box>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Box className="flex flex-col gap-2">
                          <label className="text-sm font-medium text-white/50 block mb-3">
                            Residential Status*
                          </label>
                          <Box className="flex gap-4">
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
                              checked={
                                values.residentialStatus === "non-resident"
                              }
                              onChange={(value) =>
                                setFieldValue("residentialStatus", value)
                              }
                              label="Non-Resident"
                              icon="🌍"
                            />
                          </Box>
                        </Box>

                        <Box>
                          <label className="text-sm font-medium text-white/50 block mb-3 mt-2">
                            Gender*
                          </label>
                          <Box className="flex gap-4">
                            <RadioButton
                              name="gender"
                              value="male"
                              checked={values.gender === "male"}
                              onChange={(value) =>
                                setFieldValue("gender", value)
                              }
                              label="Male"
                              icon="♂"
                            />
                            <RadioButton
                              name="gender"
                              value="female"
                              checked={values.gender === "female"}
                              onChange={(value) =>
                                setFieldValue("gender", value)
                              }
                              label="Female"
                              icon="♀"
                            />
                          </Box>
                        </Box>
                      </Box>
                      {formType === "tutor" && (
                        <Box className="flex flex-col gap-2 mt-4">
                          <label className="text-sm font-medium text-white/50 block mb-3">
                            Languages*
                          </label>
                          <Box className="flex gap-4">
                            <RadioButton
                              name="languages"
                              value="english"
                              checked={values.language === "english"}
                              onChange={(value) =>
                                setFieldValue("language", value)
                              }
                              label="English"
                              icon="🏴󠁧󠁢󠁥󠁮󠁧󠁿"
                            />
                            <RadioButton
                              name="languages"
                              value="chinese"
                              checked={values.language === "chinese"}
                              onChange={(value) =>
                                setFieldValue("language", value)
                              }
                              label="Chinese"
                              icon="🇨🇳"
                            />
                          </Box>
                        </Box>
                      )}
                    </Box>

                    <Box className="space-y-2">
                      <Typography
                        variant="h5"
                        sx={{
                          mb: 4,
                        }}
                      >
                        Current Address
                      </Typography>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <SelectField
                          name="currentCountry"
                          label="Country"
                          options={countries.map((country) => ({
                            label: country,
                            value: country,
                          }))}
                          error={
                            !!(errors.currentCountry && touched.currentCountry)
                          }
                        />

                        <SelectField
                          name="currentState"
                          label="State"
                          options={states.map((state) => ({
                            label: state,
                            value: state,
                          }))}
                        />
                      </Box>

                      <Box className="flex flex-col gap-2">
                        <InputField
                          name="currentStreetAddress"
                          label="Street Address"
                          fullWidth
                        />
                      </Box>

                      {/* Detailed Current Address Fields */}
                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                          name="currentStreetName"
                          label={`Street Name${
                            formType === "student" ? "*" : ""
                          }`}
                          fullWidth
                        />
                        <InputField
                          name="currentRoom"
                          label={`Room${formType === "student" ? "*" : ""}`}
                          fullWidth
                        />
                      </Box>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                          name="currentFlat"
                          label={`Flat${formType === "student" ? "*" : ""}`}
                          fullWidth
                        />
                        <InputField
                          name="currentBlock"
                          label={`Block${formType === "student" ? "*" : ""}`}
                          fullWidth
                        />
                      </Box>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                          name="currentBuildingName"
                          label={`Building Name${
                            formType === "student" ? "*" : ""
                          }`}
                          fullWidth
                        />
                        <InputField
                          name="currentDistrict"
                          label={`District${formType === "student" ? "*" : ""}`}
                          fullWidth
                        />
                      </Box>

                      <Box className="flex flex-col gap-2">
                        <InputField
                          name="currentTerritory"
                          label={`Territory${
                            formType === "student" ? "*" : ""
                          }`}
                          fullWidth
                        />
                      </Box>
                    </Box>

                    {/* Permanent Address Section */}
                    <Box className="space-y-2">
                      <Box className="flex items-center justify-between mb-4">
                        <Typography
                          variant="h5"
                          sx={{
                            mb: 0,
                          }}
                        >
                          Permanent Address
                        </Typography>
                        <Box className="flex items-center gap-2">
                          <Field name="sameAsCurrentAddress">
                            {({ field, form }: any) => (
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={field.value || false}
                                  onChange={(e) => {
                                    const checked = e.target.checked;
                                    form.setFieldValue(
                                      "sameAsCurrentAddress",
                                      checked
                                    );

                                    if (checked) {
                                      // Copy current address to permanent address
                                      form.setFieldValue(
                                        "permanentCountry",
                                        values.currentCountry
                                      );
                                      form.setFieldValue(
                                        "permanentState",
                                        values.currentState
                                      );
                                      form.setFieldValue(
                                        "permanentStreetAddress",
                                        values.currentStreetAddress
                                      );
                                      form.setFieldValue(
                                        "permanentStreetName",
                                        values.currentStreetName
                                      );
                                      form.setFieldValue(
                                        "permanentRoom",
                                        values.currentRoom
                                      );
                                      form.setFieldValue(
                                        "permanentFlat",
                                        values.currentFlat
                                      );
                                      form.setFieldValue(
                                        "permanentBlock",
                                        values.currentBlock
                                      );
                                      form.setFieldValue(
                                        "permanentBuildingName",
                                        values.currentBuildingName
                                      );
                                      form.setFieldValue(
                                        "permanentDistrict",
                                        values.currentDistrict
                                      );
                                      form.setFieldValue(
                                        "permanentTerritory",
                                        values.currentTerritory
                                      );
                                    } else {
                                      // Clear permanent address fields
                                      form.setFieldValue(
                                        "permanentCountry",
                                        ""
                                      );
                                      form.setFieldValue("permanentState", "");
                                      form.setFieldValue(
                                        "permanentStreetAddress",
                                        ""
                                      );
                                      form.setFieldValue(
                                        "permanentStreetName",
                                        ""
                                      );
                                      form.setFieldValue("permanentRoom", "");
                                      form.setFieldValue("permanentFlat", "");
                                      form.setFieldValue("permanentBlock", "");
                                      form.setFieldValue(
                                        "permanentBuildingName",
                                        ""
                                      );
                                      form.setFieldValue(
                                        "permanentDistrict",
                                        ""
                                      );
                                      form.setFieldValue(
                                        "permanentTerritory",
                                        ""
                                      );
                                    }
                                  }}
                                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                />
                                <span className="text-sm text-white">
                                  Same as current address
                                </span>
                              </label>
                            )}
                          </Field>
                        </Box>
                      </Box>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <SelectField
                          name="permanentCountry"
                          label="Country"
                          options={countries.map((country) => ({
                            label: country,
                            value: country,
                          }))}
                          disabled={values.sameAsCurrentAddress}
                        />

                        <SelectField
                          name="permanentState"
                          label="State"
                          options={states.map((state) => ({
                            label: state,
                            value: state,
                          }))}
                          disabled={values.sameAsCurrentAddress}
                        />
                      </Box>

                      <InputField
                        name="permanentStreetAddress"
                        label="Street Address"
                        fullWidth
                        disabled={values.sameAsCurrentAddress}
                      />

                      {/* Detailed Permanent Address Fields */}
                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                          name="permanentStreetName"
                          label={`Street Name${
                            formType === "student" ? "*" : ""
                          }`}
                          fullWidth
                          disabled={values.sameAsCurrentAddress}
                        />
                        <InputField
                          name="permanentRoom"
                          label={`Room${formType === "student" ? "*" : ""}`}
                          fullWidth
                          disabled={values.sameAsCurrentAddress}
                        />
                      </Box>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                          name="permanentFlat"
                          label={`Flat${formType === "student" ? "*" : ""}`}
                          fullWidth
                          disabled={values.sameAsCurrentAddress}
                        />
                        <InputField
                          name="permanentBlock"
                          label={`Block${formType === "student" ? "*" : ""}`}
                          fullWidth
                          disabled={values.sameAsCurrentAddress}
                        />
                      </Box>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                          name="permanentBuildingName"
                          label={`Building Name${
                            formType === "student" ? "*" : ""
                          }`}
                          fullWidth
                          disabled={values.sameAsCurrentAddress}
                        />
                        <InputField
                          name="permanentDistrict"
                          label={`District${formType === "student" ? "*" : ""}`}
                          fullWidth
                          disabled={values.sameAsCurrentAddress}
                        />
                      </Box>

                      <Box className="flex flex-col gap-2">
                        <InputField
                          name="permanentTerritory"
                          label={`Territory${
                            formType === "student" ? "*" : ""
                          }`}
                          fullWidth
                          disabled={values.sameAsCurrentAddress}
                        />
                      </Box>
                    </Box>

                    {/* Documents Section */}
                    <Box className="space-y-2">
                      <Typography
                        variant="h5"
                        sx={{
                          mb: 4,
                        }}
                      >
                        Documents
                      </Typography>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                          name="hongkongIdNumber"
                          label="Hongkong ID Number"
                          fullWidth
                        />
                        <InputField
                          name="passportNumber"
                          label="Passport Number"
                          fullWidth
                        />
                      </Box>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FileUpload
                          name="passportCopy"
                          label="Upload your passport copy"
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
                      </Box>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                          fullWidth
                        />
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-start",
                        gap: 2,
                      }}
                    >
                      <Button
                        type="button"
                        variant="primary"
                        onClick={async () => {
                          const errors = await validateForm();
                          if (Object.keys(errors).length === 0) {
                            setOpen(true);
                          } else {
                            // Scroll to the first error if any
                            const firstErrorField = Object.keys(errors)[0];
                            const element =
                              document.getElementsByName(firstErrorField)[0];
                            if (element) {
                              element.scrollIntoView({
                                behavior: "smooth",
                                block: "center",
                              });
                            }
                          }
                        }}
                        sx={{
                          borderRadius: "8px",
                          padding: "10px 20px",
                        }}
                        disabled={isSubmitting || isLoading}
                      >
                        {isSubmitting || isLoading
                          ? "Saving..."
                          : isEdit
                          ? "Update"
                          : "Save"}
                      </Button>
                      <Button
                        variant="outlined"
                        type="button"
                        onClick={() => resetForm()}
                        disabled={isSubmitting || isLoading}
                      >
                        Clear
                      </Button>
                    </Box>
                    <ConfirmDialog
                      open={open}
                      onClose={handleClose}
                      onConfirm={() => {
                        onSubmit(values);
                      }}
                      title="Confirmation"
                      message={`Are you sure you want to ${
                        isEdit ? "update" : "add"
                      } the ${formType}?`}
                      confirmText={isEdit ? "Update" : "Add"}
                      cancelText="Cancel"
                    />
                  </Form>
                );
              }}
            </Formik>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default UserForm;
