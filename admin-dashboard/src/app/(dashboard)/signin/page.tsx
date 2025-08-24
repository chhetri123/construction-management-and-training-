"use client";

import { useState, useEffect } from "react";

import Link from "next/link";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import {
  MailIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  ArrowLeftIcon,
} from "lucide-react";
import InputField from "@/components/form/InputField";
import { useAuth } from "@/providers/AuthContext";
import { toast } from "react-hot-toast";
import { IconButton } from "@mui/material";
import login_banner from "@/assets/login_banner.png";
import login_logo from "@/assets/login_logo.png";
import Image from "next/image";

const SignInSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters long"),
});

interface SignInValues {
  email: string;
  password: string;
}

export default function SignIn() {
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const initialValues: SignInValues = {
    email: "",
    password: "",
  };
  useEffect(() => {
    if (isAuthenticated) {
      const redirectPath =
        sessionStorage.getItem("redirectAfterLogin") || "/dashboard";
      sessionStorage.removeItem("redirectAfterLogin");
      router.push(redirectPath);
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (
    values: SignInValues,
    actions: FormikHelpers<SignInValues>
  ) => {
    try {
      setErrorMessage(null);
      await login(values);
      toast.success("Login successful!");
    } catch (error: any) {
      console.error("Login error:", error);

      if (error.validationErrors) {
        const validationMessage = error.validationErrors
          .map((err: any) => err.message)
          .join(", ");
        setErrorMessage(validationMessage);
        toast.error(validationMessage);
      } else {
        setErrorMessage(
          error.response?.data?.message ||
            "Failed to login. Please check your credentials."
        );
        toast.error("Login failed");
      }
    } finally {
      actions.setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="w-0 md:w-[48%] bg-[#0D1520] hidden md:flex items-center justify-center">
        <Image
          src={login_logo}
          alt="logo"
          width={500}
          height={500}
          className="object-contain"
        />
      </div>

      <div className="w-full md:w-[52%] bg-white p-6 md:p-10 flex flex-col">
        <div className="flex flex-col items-center justify-center max-w-md mx-auto">
          <Image
            src={login_banner}
            alt="logo"
            width={500}
            height={200}
            className="object-cover"
          />
        </div>

        <div className="flex-1 flex flex-col justify-center gap-10 max-w-md mx-auto w-full">
          <div>
            <h1 className="text-3xl font-semibold text-primary">
              Welcome back!
            </h1>
            <p className="text-gray-400 mt-2 font-medium">
              Access your admin dashboard and manage your system.
            </p>
          </div>

          {errorMessage && (
            <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm">
              {errorMessage}
            </div>
          )}

          <Formik
            initialValues={initialValues}
            validationSchema={SignInSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="flex flex-col gap-4">
                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="Email"
                  sx={{
                    ".MuiInputBase-root": {
                      borderRadius: "10px",
                      backgroundColor: "#F5F5F5",
                      color: "#000",
                      padding: "3px 10px",
                    },
                  }}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <MailIcon className="w-6 h-6 mr-4" color="#A4A4A4" />
                      ),
                    },
                  }}
                />

                <InputField
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  sx={{
                    ".MuiInputBase-root": {
                      borderRadius: "10px",
                      backgroundColor: "#F5F5F5",
                      padding: "3px 10px",
                      color: "#1F1F1F",
                    },
                    "& .MuiInputBase-input::placeholder": {
                      color: "#A4A4A4",
                      opacity: 1,
                    },
                  }}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <LockIcon className="w-6 h-6 mr-4" color="#A4A4A4" />
                      ),
                      endAdornment: (
                        <IconButton
                          onClick={() => {
                            setShowPassword(!showPassword);
                          }}
                        >
                          {showPassword ? (
                            <EyeIcon className="w-5 h-5" color="#A4A4A4" />
                          ) : (
                            <EyeOffIcon className="w-5 h-5" color="#A4A4A4" />
                          )}
                        </IconButton>
                      ),
                    },
                  }}
                />

                {/* Sign in button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-white font-medium bg-secondary focus:outline-none focus:ring-2 focus:ring-none focus:ring-none cursor-pointer disabled:opacity-75"
                >
                  {isSubmitting ? "Signing in..." : "Sign in"}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}
