"use client";
import { useState } from "react";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import { Button } from "@/components/ui/Button";
import { toast } from "react-hot-toast";
import { FileUpload } from "@/components/construction/inputs/FileUpload";
import { RangeInput } from "@/components/construction/inputs/RangeInput";
import { FormTextArea } from "@/components/construction/inputs/FormTextArea";
import { PhoneNumberInput } from "@/components/construction/inputs/PhoneNumberInput";
import { FormInput } from "@/components/construction/inputs/FormInput";
import { MultiSelect } from "@/components/construction/inputs/MultiSelect";
import { constructionService } from "@/service/construction.service";

interface FormValues {
  fullName: string;
  email: string;
  phoneNumber: string;
  countryCode: string;
  companyName: string;
  companyLocation: string;
  companyPhone: string;
  companyEmail: string;
  projectType: string[];
  location: string;
  startDate: string;
  estimatedBudget: number;
  details: string;
  documents: File[];
}

const validationSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(2, "Full name must be at least 2 characters")
    .required("Full name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  phoneNumber: Yup.string()
    .min(8, "Phone number must be at least 8 characters long")
    .max(15, "Phone number must not exceed 15 characters")
    .required("Phone number is required"),
  countryCode: Yup.string().required("Country code is required"),
  companyName: Yup.string()
    .min(2, "Company name must be at least 2 characters")
    .required("Company name is required"),
  companyLocation: Yup.string()
    .min(2, "Company location must be at least 2 characters")
    .required("Company location is required"),
  companyPhone: Yup.string()
    .min(8, "Phone number must be at least 8 characters long")
    .max(15, "Phone number must not exceed 15 characters")
    .required("Company phone number is required"),
  companyEmail: Yup.string()
    .email("Invalid company email address")
    .required("Company email is required"),
  projectType: Yup.array()
    .of(Yup.string())
    .min(1, "Please select at least one project type")
    .required("Please select a project type"),
  location: Yup.string().required("Project location is required"),
  startDate: Yup.date().required("Start date is required"),
  estimatedBudget: Yup.number()
    .min(0, "Budget must be greater than 0")
    .max(1000000, "Budget must be less than $1M")
    .required("Please select a budget range"),
  details: Yup.string()
    .required("Please provide project details")
    .min(10, "Please provide more details about your project"),
  documents: Yup.array()
    .of(Yup.mixed())
    .required("Please upload relevant documents"),
});

const initialValues: FormValues = {
  fullName: "",
  email: "",
  phoneNumber: "",
  countryCode: "+852",
  companyName: "",
  companyLocation: "",
  companyPhone: "",
  companyEmail: "",
  projectType: [],
  location: "",
  startDate: "",
  estimatedBudget: 0,
  details: "",
  documents: [],
};

const projectTypes = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial", label: "Industrial" },
  { value: "factory_warehouse", label: "Factory & Warehouse Construction" },
  { value: "custom_home", label: "Custom Home Construction" },
  { value: "landscaping", label: "Landscaping & Outdoor Development" },
  { value: "other", label: "Other..." },
];

export default function ConstructionQuotePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (
    values: FormValues,
    actions: FormikHelpers<FormValues>
  ) => {
    if (!values) return;

    setIsSubmitting(true);
    try {
      const files = values.documents;
      const { documents, ...formData } = values;
      formData.companyPhone = String(formData.companyPhone);
      await constructionService.submitQuote(formData, files);
      toast.success("Quote request submitted successfully!");
      actions.resetForm();
    } catch (error) {
      toast.error("Failed to submit quote request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Construction Quote Request</h1>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, setFieldValue }) => (
            <Form className="space-y-10">
              {/* Personal Information */}
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-primary">
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormInput
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                  />
                  <FormInput
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                  />
                </div>
                <PhoneNumberInput
                  value={values.phoneNumber}
                  countryCode={values.countryCode}
                  onChange={(value) => setFieldValue("phoneNumber", value)}
                  onCountryCodeChange={(code) =>
                    setFieldValue("countryCode", code)
                  }
                  error={errors.phoneNumber}
                  touched={!!touched.phoneNumber}
                />
              </div>

              {/* Company Information */}
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-primary">
                  Company Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormInput
                    name="companyName"
                    type="text"
                    placeholder="Enter company name"
                  />
                  <FormInput
                    name="companyEmail"
                    type="email"
                    placeholder="Enter company email"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormInput
                    name="companyPhone"
                    type="text"
                    placeholder="Enter company phone"
                  />
                  <FormInput
                    name="companyLocation"
                    type="text"
                    placeholder="Enter company location"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-primary">
                  Project Details
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Project Type
                    </label>
                    <MultiSelect
                      options={projectTypes}
                      value={values.projectType}
                      onChange={(value) => setFieldValue("projectType", value)}
                      error={errors.projectType as string}
                      touched={!!touched.projectType}
                      placeholder="Select project types"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormInput
                      name="location"
                      type="text"
                      placeholder="Enter project location"
                    />
                    <FormInput
                      name="startDate"
                      type="date"
                      placeholder="Select start date"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Estimated Budget
                    </label>
                    <RangeInput
                      value={values.estimatedBudget}
                      onChange={(value) =>
                        setFieldValue("estimatedBudget", value)
                      }
                      min={0}
                      max={1000000}
                      step={1000}
                      error={errors.estimatedBudget as string}
                      touched={!!touched.estimatedBudget}
                    />
                  </div>

                  <FormTextArea
                    name="details"
                    placeholder="Please describe your project requirements..."
                  />
                </div>
              </div>

              {/* Document Upload */}
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-primary">
                  Documents
                </h2>
                <FileUpload
                  value={values.documents}
                  onChange={(files) => setFieldValue("documents", files)}
                  error={errors.documents as string}
                  touched={!!touched.documents}
                  maxFileSize={10}
                  acceptedFileTypes={[
                    ".pdf",
                    ".doc",
                    ".docx",
                    ".jpg",
                    ".jpeg",
                    ".png",
                  ]}
                />
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <Button
                  type="submit"
                  variant="secondary"
                  className="w-full md:w-auto px-8 py-4 text-white bg-[#F88F21] hover:bg-[#e07b15]"
                  loading={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Quote Request"}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
