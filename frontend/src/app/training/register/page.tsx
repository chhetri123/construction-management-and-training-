"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import { MailIcon, UserIcon, ArrowLeftIcon } from "lucide-react";
import { TextField } from "@/components/ui/TextField";
import { PasswordField } from "@/components/ui/PasswordField";
import { useAuth } from "@/providers/AuthContext";
import { toast } from "react-hot-toast";

const RegisterSchema = Yup.object().shape({
  first_name: Yup.string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name is too long")
    .required("First name is required"),
  last_name: Yup.string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name is too long")
    .required("Last name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

interface RegisterValues {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function Register() {
  const {
    signup,
    isAuthenticated,
    isLoading,
    signInWithFacebook,
    signInWithGoogle,
  } = useAuth();
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const initialValues: RegisterValues = {
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const redirectPath =
        sessionStorage.getItem("redirectAfterLogin") ||
        "/training/user/profile";
      sessionStorage.removeItem("redirectAfterLogin");
      router.push(redirectPath);
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (
    values: RegisterValues,
    actions: FormikHelpers<RegisterValues>
  ) => {
    try {
      setErrorMessage(null);
      await signup(values);
    } catch (error: any) {
      console.error("Registration error:", error);
      setErrorMessage(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
      toast.error("Registration failed");
    } finally {
      actions.setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="w-0 md:w-2/5 bg-[#14375F] hidden md:block"></div>

      <div className="w-full md:w-3/5 p-6 md:p-10 flex flex-col">
        <div className="mb-8 flex justify-end w-full">
          <Link
            href="/"
            className="flex items-center text-gray-600 hover:text-gray-800"
          >
            <ArrowLeftIcon className="w-8 h-6" />
            <span className="ml-2">Back to home</span>
          </Link>
        </div>

        <div className="flex-1 flex flex-col justify-center max-w-xl mx-auto w-full">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-semibold text-primary">Sign up</h1>
              <p className="text-gray-400 mt-2 font-medium">
                Create an account to start learning and access all course
                materials.
              </p>
            </div>

            {errorMessage && (
              <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm">
                {errorMessage}
              </div>
            )}

            <Formik
              initialValues={initialValues}
              validationSchema={RegisterSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-6">
                  <div className="flex flex-col gap-6">
                    <div className="flex flex-row gap-6">
                      <TextField
                        label="First Name"
                        name="first_name"
                        placeholder="First Name"
                        className="flex-1"
                        icon={UserIcon}
                      />

                      <TextField
                        label="Last Name"
                        name="last_name"
                        placeholder="Last Name"
                        className="flex-1"
                        icon={UserIcon}
                      />
                    </div>

                    <TextField
                      label="Email"
                      name="email"
                      type="email"
                      placeholder="Email"
                      icon={MailIcon}
                    />

                    <div className="flex flex-row gap-6">
                      <PasswordField
                        label="Password"
                        name="password"
                        className="flex-1"
                      />
                      <PasswordField
                        label="Confirm Password"
                        name="confirmPassword"
                        className="flex-1"
                      />
                    </div>
                  </div>

                  {/* Sign up button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-white font-medium bg-secondary focus:outline-none focus:ring-2 focus:ring-none focus:ring-none cursor-pointer disabled:opacity-75"
                  >
                    {isSubmitting ? "Signing up..." : "Sign up"}
                  </button>

                  {/* Social sign-up section */}
                  <div className="mt-6">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500 font-bold">
                          or with Social
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        className="w-full inline-flex justify-center py-3 px-4 border border-gray-200 rounded-lg bg-white text-sm font-medium text-gray-500 cursor-pointer"
                        onClick={() => signInWithGoogle()}
                      >
                        <svg
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            fill="#4285F4"
                          />
                          <path
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            fill="#34A853"
                          />
                          <path
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                            fill="#FBBC05"
                          />
                          <path
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            fill="#EA4335"
                          />
                        </svg>
                        <span className="ml-2 font-medium">
                          Continue with Google
                        </span>
                      </button>

                      <button
                        type="button"
                        className="w-full inline-flex justify-center py-3 px-4 border border-gray-200 rounded-lg bg-white text-sm font-medium text-gray-500 cursor-pointer"
                        onClick={() => signInWithFacebook()}
                      >
                        <svg
                          className="h-5 w-5 text-[#1877F2]"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                        <span className="ml-2">Facebook</span>
                      </button>
                    </div>
                  </div>

                  {/* Sign in link */}
                  <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                      Already have an account?{" "}
                      <Link
                        href="/training/signin"
                        className="font-medium text-blue-600 hover:text-blue-800"
                      >
                        Sign in
                      </Link>
                    </p>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
