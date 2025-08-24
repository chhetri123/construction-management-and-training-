"use client";

import { useState } from "react";
import Link from "next/link";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { ArrowLeftIcon, MailIcon, KeyIcon, LockIcon } from "lucide-react";
import { TextField } from "@/components/ui/TextField";
import { PasswordField } from "@/components/ui/PasswordField";
import { toast } from "react-hot-toast";
import { authService } from "@/service/auth.service";

const EmailSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
});

const TokenSchema = Yup.object().shape({
  token: Yup.string()
    .length(6, "Token must be exactly 6 digits")
    .matches(/^\d+$/, "Token must contain only numbers")
    .required("Token is required"),
});

const PasswordSchema = Yup.object().shape({
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
      "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

export default function ForgotPassword() {
  const [currentStep, setCurrentStep] = useState<
    "email" | "token" | "password"
  >("email");
  const [email, setEmail] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleEmailSubmit = async (values: { email: string }) => {
    try {
      setErrorMessage(null);
      const response = await authService.forgotPassword(values.email);
      setEmail(values.email);
      setCurrentStep("token");
      toast.success(response.message || "Reset token sent to your email!");
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        "Failed to send reset token. Please try again.";
      setErrorMessage(message);
      toast.error(message);
    }
  };

  const handleTokenSubmit = async (values: { token: string }) => {
    try {
      setErrorMessage(null);
      const response = await authService.verifyOTP(email, values.token);
      setResetToken(response.data.resetToken);
      setCurrentStep("password");
      toast.success(response.message || "Token verified successfully!");
    } catch (error: any) {
      const message =
        error.response?.data?.message || "Invalid token. Please try again.";
      setErrorMessage(message);
      toast.error(message);
    }
  };

  const handlePasswordSubmit = async (values: {
    password: string;
    confirmPassword: string;
  }) => {
    try {
      setErrorMessage(null);
      const response = await authService.resetPassword(
        resetToken,
        values.password,
        values.confirmPassword
      );
      toast.success(response.message || "Password reset successful!");
      window.location.href = "/training/signin";
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        "Failed to reset password. Please try again.";
      setErrorMessage(message);
      toast.error(message);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case "email":
        return (
          <Formik
            initialValues={{ email: "" }}
            validationSchema={EmailSchema}
            onSubmit={handleEmailSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-6">
                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  icon={MailIcon}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-white font-medium bg-secondary hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary disabled:opacity-75"
                >
                  {isSubmitting ? "Sending..." : "Send Reset Token"}
                </button>
              </Form>
            )}
          </Formik>
        );

      case "token":
        return (
          <Formik
            initialValues={{ token: "" }}
            validationSchema={TokenSchema}
            enableReinitialize
            onSubmit={handleTokenSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-6">
                <TextField
                  label="Verification Token"
                  name="token"
                  type="text"
                  placeholder="Enter 6-digit token"
                  icon={KeyIcon}
                />
                <div className="flex flex-col gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-white font-medium bg-secondary hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary disabled:opacity-75"
                  >
                    {isSubmitting ? "Verifying..." : "Verify Token"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentStep("email")}
                    className="w-full flex justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-gray-700 font-medium bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                  >
                    Back to Email
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        );

      case "password":
        return (
          <Formik
            initialValues={{ password: "", confirmPassword: "" }}
            validationSchema={PasswordSchema}
            onSubmit={handlePasswordSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-6">
                <PasswordField
                  label="New Password"
                  name="password"
                  placeholder="Enter new password"
                />
                <PasswordField
                  label="Confirm Password"
                  name="confirmPassword"
                  placeholder="Confirm new password"
                />
                <div className="flex flex-col gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-white font-medium bg-secondary hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary disabled:opacity-75"
                  >
                    {isSubmitting ? "Resetting..." : "Reset Password"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentStep("token")}
                    className="w-full flex justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-gray-700 font-medium bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                  >
                    Back to Token
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        );
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case "email":
        return "Forgot Password?";
      case "token":
        return "Verify Token";
      case "password":
        return "Reset Password";
    }
  };

  const getStepDescription = () => {
    switch (currentStep) {
      case "email":
        return "Enter your email address and we'll send you a token to reset your password.";
      case "token":
        return `We've sent a 6-digit token to ${email}. Please check your email and enter the token below.`;
      case "password":
        return "Create a new password for your account.";
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="w-0 md:w-2/5 bg-[#14375F] hidden md:block"></div>

      <div className="w-full md:w-3/5 p-6 md:p-10 flex flex-col">
        <div className="mb-8 flex justify-end w-full">
          <Link
            href="/training/signin"
            className="flex items-center text-gray-600 hover:text-gray-800"
          >
            <ArrowLeftIcon className="w-8 h-6" />
            <span className="ml-2">Back to Sign In</span>
          </Link>
        </div>

        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-semibold text-primary">
                {getStepTitle()}
              </h1>
              <p className="text-gray-400 mt-2 font-medium">
                {getStepDescription()}
              </p>
            </div>

            {errorMessage && (
              <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm">
                {errorMessage}
              </div>
            )}

            {renderStep()}
          </div>
        </div>
      </div>
    </div>
  );
}
