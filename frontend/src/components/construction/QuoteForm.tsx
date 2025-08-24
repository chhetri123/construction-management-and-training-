"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { FormInput } from "./inputs/FormInput";

import { FormTextArea } from "./inputs/FormTextArea";
import { PhoneNumberInput } from "./inputs/PhoneNumberInput";
import { MultiSelectGrid } from "./inputs/MultiSelectGrid";
import { RangeInput } from "./inputs/RangeInput";
import { ProgressIndicator } from "./ProgressIndicator";
import { Button } from "@/components/ui/Button";
import { FileUpload } from "./inputs/FileUpload";
import { constructionService } from "@/service/construction.service";
import { ConfirmationDialog } from "@/components/ui/ConfirmationDialog";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface FormStep {
  id: number;
  title: string;
  description: string;
  inputType:
    | "text"
    | "email"
    | "textarea"
    | "multiselect"
    | "date"
    | "range"
    | "file"
    | "number";
  name: string;
  placeholder: string;
  options?: { value: string; label: string }[];
  value?: string | string[];
}

interface FormValues {
  email: string;
  projectType: string[];
  estimatedBudget: number;
  details: string;
  fullName: string;
  location: string;
  phoneNumber: string;
  countryCode: string;
  documents: File[];
  startDate: string;
  companyName: string;
  companyLocation: string;
  companyPhone: string;
  companyEmail: string;
  [key: string]: any;
}

const formSteps: FormStep[] = [
  {
    id: 1,
    name: "fullName",
    title: "What is your Name?",
    description:
      "Please enter your full name, including both first name and last name.",
    inputType: "text",
    placeholder: "Full name",
  },
  {
    id: 2,
    name: "email",
    title: "What is your email address?",
    description: "Please provide a valid email address where we can reach you.",
    inputType: "email",
    placeholder: "Email address",
  },
  {
    id: 3,
    name: "phoneNumber",
    title: "What is your phone number?",
    description:
      "Please enter your phone number, including the country code, so we can contact you if needed.",
    inputType: "number",
    placeholder: "Phone number",
  },
  {
    id: 4,
    name: "companyName",
    title: "What is your company name?",
    description: "Please enter your company's legal name.",
    inputType: "text",
    placeholder: "Company name",
  },
  {
    id: 5,
    name: "companyLocation",
    title: "Where is your company located?",
    description: "Please provide your company's address.",
    inputType: "text",
    placeholder: "Company location",
  },
  {
    id: 6,
    name: "companyPhone",
    title: "What is your company's phone number?",
    description: "Please enter your company's contact number.",
    inputType: "number",
    placeholder: "Company phone number",
  },
  {
    id: 7,
    name: "companyEmail",
    title: "What is your company's email address?",
    description: "Please provide your company's email address.",
    inputType: "email",
    placeholder: "Company email address",
  },

  {
    id: 8,
    name: "projectType",
    title: "What type of project type?",
    description: "Please select the type of project you are working on",
    inputType: "multiselect",
    placeholder: "Select project types",
    options: [
      { value: "residential", label: "Residential" },
      { value: "commercial", label: "Commercial" },
      { value: "industrial", label: "Industrial" },
      { value: "factory_warehouse", label: "Factory & Warehouse Construction" },
      { value: "custom_home", label: "Custom Home Construction" },
      { value: "landscaping", label: "Landscaping & Outdoor Development" },
      { value: "other", label: "Other..." },
    ],
  },
  {
    id: 9,
    name: "location",
    title: "Where is project location?",
    description:
      "Please provide the exact address or general area where the project will take place.",
    inputType: "text",
    placeholder: "Project location",
  },
  {
    id: 10,
    name: "startDate",
    title: "When would you like the project to start?",
    description:
      "elect your preferred start date. This helps us plan availability and scheduling.",
    inputType: "date",
    placeholder: "mm/dd/yyyy",
  },
  {
    id: 11,
    name: "estimatedBudget",
    title: "What is your estimated budget for this project?",
    description:
      "Please provide a budget range for the project. This helps us tailor our services and recommendations to fit your needs.",
    inputType: "range",
    placeholder: "Budget range",
  },
  {
    id: 12,
    name: "details",
    title: "Can you provide details about your project?",
    description:
      "Please describe the scope of work, specific requirements, size of the project, materials preferred, and any special requests.",
    inputType: "textarea",
    placeholder: "Project details",
  },
  {
    id: 13,
    name: "documents",
    title: "Do you have any relevant documents to share?",
    description:
      "Please upload any plans, drawings, site photos, or other relevant documents that will help us understand your project better.",
    inputType: "file",
    placeholder: "Upload documents",
  },
];

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  fullName: Yup.string().required("Full name is required"),
  phoneNumber: Yup.string()
    .min(8, "Phone number must be at least 8 characters long")
    .max(15, "Phone number must not exceed 15 characters")
    .required("Phone number is required"),
  companyName: Yup.string()
    .required("Company name is required")
    .min(2, "Company name must be at least 2 characters"),
  companyLocation: Yup.string()
    .required("Company location is required")
    .min(2, "Company location must be at least 2 characters"),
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
  estimatedBudget: Yup.number()
    .min(0, "Budget must be greater than 0")
    .max(1000000, "Budget must be less than $1M")
    .required("Please select a budget range"),
  location: Yup.string().required("Project location is required"),
  startDate: Yup.date().required("Start date is required"),
  details: Yup.string()
    .required("Please provide project details")
    .min(10, "Please provide more details about your project"),
  countryCode: Yup.string().required("Country code is required"),
  documents: Yup.array()
    .of(Yup.mixed())
    .required("Please upload relevant documents"),
});

const initialValues: FormValues = {
  email: "",
  projectType: [],
  estimatedBudget: 0,
  details: "",
  startDate: "",
  fullName: "",
  companyName: "",
  companyLocation: "",
  companyPhone: "",
  companyEmail: "",
  location: "",
  phoneNumber: "",
  documents: [],
  countryCode: "+852",
};

export default function QuoteForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submissionValues, setSubmissionValues] = useState<FormValues | null>(
    null
  );

  const handleSubmit = async (values: FormValues) => {
    setSubmissionValues(values);
    setShowConfirmDialog(true);
  };

  const handleConfirmedSubmit = async () => {
    if (!submissionValues) return;

    setIsSubmitting(true);
    try {
      const files = submissionValues.documents;
      const { documents, ...formData } = submissionValues;
      formData.companyPhone = String(formData.companyPhone);
      await constructionService.submitQuote(formData, files);
      setShowSuccessModal(true);
    } catch (error) {
      console.error("Failed to submit quote:", error);
      toast.error("Failed to submit quote request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="flex flex-col md:flex-row w-full h-[calc(100vh-100px)]">
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, setFieldValue }) => (
            <>
              <div className="hidden md:block">
                <ProgressIndicator
                  steps={formSteps.length}
                  currentStep={currentStep}
                  formValues={values}
                  setCurrentStep={setCurrentStep}
                />
              </div>

              <div className="flex-1 px-4 md:px-16 py-4 md:py-30">
                <Form>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStep}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -50, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-full max-w-xl mx-auto"
                    >
                      <h2 className="text-3xl font-semibold mb-2 text-center max-w-md mx-auto">
                        {formSteps[currentStep].title}
                      </h2>
                      <p className="text-gray-600 text-sm mb-8 text-center max-w-mdmx-auto">
                        {formSteps[currentStep].description}
                      </p>

                      <div className="space-y-10 flex flex-col items-center">
                        {formSteps[currentStep].name === "phoneNumber" ? (
                          <div className="w-full md:w-[500px]">
                            <PhoneNumberInput
                              value={values.phoneNumber}
                              countryCode={values.countryCode}
                              onChange={(value) =>
                                setFieldValue("phoneNumber", value)
                              }
                              onCountryCodeChange={(code) =>
                                setFieldValue("countryCode", code)
                              }
                              error={errors.phoneNumber}
                              touched={touched.phoneNumber}
                              placeholder="Phone Number"
                            />
                          </div>
                        ) : formSteps[currentStep].inputType === "textarea" ? (
                          <FormTextArea
                            name={formSteps[currentStep].name}
                            placeholder={formSteps[currentStep].placeholder}
                            className="w-[600px]"
                          />
                        ) : formSteps[currentStep].inputType ===
                          "multiselect" ? (
                          <div className="w-full min-w-4xl">
                            <MultiSelectGrid
                              options={formSteps[currentStep].options || []}
                              value={values[formSteps[currentStep].name] || []}
                              onChange={(value) =>
                                setFieldValue(
                                  formSteps[currentStep].name,
                                  value
                                )
                              }
                              error={
                                errors[formSteps[currentStep].name] as string
                              }
                              touched={
                                touched[formSteps[currentStep].name] as boolean
                              }
                            />
                          </div>
                        ) : formSteps[currentStep].inputType === "range" ? (
                          <div className="w-full max-w-3xl">
                            <RangeInput
                              value={
                                values[formSteps[currentStep].name] as number
                              }
                              onChange={(value) =>
                                setFieldValue(
                                  formSteps[currentStep].name,
                                  value
                                )
                              }
                              min={0}
                              max={1000000}
                              step={1000}
                              error={
                                errors[formSteps[currentStep].name] as string
                              }
                              touched={
                                touched[formSteps[currentStep].name] as boolean
                              }
                            />
                          </div>
                        ) : formSteps[currentStep].inputType === "file" ? (
                          <div className="w-full max-w-3xl">
                            <FileUpload
                              value={values.documents}
                              onChange={(files) =>
                                setFieldValue("documents", files)
                              }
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
                        ) : (
                          <FormInput
                            name={formSteps[currentStep].name}
                            type={formSteps[currentStep].inputType}
                            placeholder={formSteps[currentStep].placeholder}
                            className="w-full md:w-[500px]"
                          />
                        )}

                        <div className="flex justify-center items-center mb-2">
                          <div>
                            <Button
                              variant="secondary"
                              type={
                                currentStep === formSteps.length - 1
                                  ? "submit"
                                  : "button"
                              }
                              onClick={() => {
                                if (currentStep < formSteps.length - 1) {
                                  const currentField =
                                    formSteps[currentStep].name;
                                  if (
                                    !errors[currentField] &&
                                    values[currentField]
                                  ) {
                                    setCurrentStep((prev) => prev + 1);
                                  } else {
                                    toast.error(
                                      "Please fill in the field correctly before continuing"
                                    );
                                  }
                                }
                              }}
                              disabled={isSubmitting}
                              className={
                                "px-14 py-4 text-white rounded-full transition-colors bg-[#F88F21] shadow-[0px_4.626px_18.504px_0px_rgba(248,143,33,0.30)] " +
                                (isSubmitting
                                  ? "opacity-50 cursor-not-allowed"
                                  : "hover:bg-[#e07b15]")
                              }
                            >
                              {isSubmitting ? (
                                "Submitting..."
                              ) : currentStep === formSteps.length - 1 ? (
                                "Submit"
                              ) : (
                                <span className="flex items-center gap-2">
                                  Continue
                                  <ArrowRight
                                    className="w-5 h-5"
                                    strokeWidth={3}
                                  />
                                </span>
                              )}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </Form>
              </div>
            </>
          )}
        </Formik>
      </div>

      <ConfirmationDialog
        isOpen={showConfirmDialog}
        onOpenChange={setShowConfirmDialog}
        onConfirm={handleConfirmedSubmit}
        title="Confirm Submission"
        description="Are you sure you want to submit this quote request? Please review your information before confirming."
        confirmText="Submit Request"
        cancelText="Review Again"
        type="info"
      />

      <Dialog.Root open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/25 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-green-100 p-3">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <Dialog.Title className="text-xl font-semibold text-gray-900">
                Quote Request Submitted!
              </Dialog.Title>
              <Dialog.Description className="mt-3 text-sm text-gray-500">
                Thank you for submitting your quote request. Our team will
                review your information and get back to you shortly.
              </Dialog.Description>
              <Button
                className="mt-6 w-full bg-primary text-white hover:bg-primary/80"
                onClick={() => {
                  setShowSuccessModal(false);
                  window.location.href = "/";
                }}
              >
                Back to Home
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
