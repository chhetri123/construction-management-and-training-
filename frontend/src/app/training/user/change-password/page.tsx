"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { DotFilledIcon } from "@radix-ui/react-icons";
import { Formik, Form, Field, FormikHelpers } from "formik";
import { useAuth } from "@/providers/AuthContext";
import * as Yup from "yup";
import { ChangePasswordData } from "@/types/auth.types";

const validationSchema = Yup.object().shape({
  old_password: Yup.string()
    .required("Old password is required")
    .min(8, "Password must be at least 8 characters"),
  new_password: Yup.string()
    .required("New password is required")
    .min(8, "Password must be at least 8 characters")
    .notOneOf(
      [Yup.ref("old_password")],
      "New password must be different from old password"
    ),
  confirm_password: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("new_password")], "Passwords must match"),
});

const ChangePasswordPage = () => {
  const { changePassword } = useAuth();
  const initialValues: ChangePasswordData = {
    old_password: "",
    new_password: "",
    confirm_password: "",
  };

  const handleSubmit = async (
    values: ChangePasswordData,
    { setSubmitting, resetForm }: FormikHelpers<ChangePasswordData>
  ) => {
    try {
      await changePassword(values);
      resetForm();
    } catch (error) {
      console.error("Error changing password:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 lg:pl-8">
      <div className="">
        <h1 className="text-3xl font-bold mb-8">Change Password</h1>
      </div>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        enableReinitialize
        onSubmit={handleSubmit}
      >
        {({ errors, touched, isSubmitting }) => (
          <Form className="flex flex-col gap-8 max-w-md">
            <div className="flex flex-col gap-3">
              <label
                htmlFor="old_password"
                className="text-base text-black-80 font-medium"
              >
                Old Password
              </label>
              <Field
                as={Input}
                id="old_password"
                name="old_password"
                type="password"
                placeholder="Old Password"
                className={
                  errors.old_password && touched.old_password
                    ? "border-red-500"
                    : ""
                }
              />
              {errors.old_password && touched.old_password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.old_password}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <label
                htmlFor="new_password"
                className="text-base text-black-80 font-medium"
              >
                New Password
              </label>
              <Field
                as={Input}
                id="new_password"
                name="new_password"
                type="password"
                placeholder="New Password"
                className={
                  errors.new_password && touched.new_password
                    ? "border-red-500"
                    : ""
                }
              />
              {errors.new_password && touched.new_password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.new_password}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <label
                htmlFor="confirm_password"
                className="text-base text-black-80 font-medium"
              >
                Confirm Password
              </label>
              <Field
                as={Input}
                id="confirm_password"
                name="confirm_password"
                type="password"
                placeholder="Confirm Password"
                className={
                  errors.confirm_password && touched.confirm_password
                    ? "border-red-500"
                    : ""
                }
              />
              {errors.confirm_password && touched.confirm_password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirm_password}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-fit py-5 px-5 flex flex-row items-center gap-2 font-semibold disabled:opacity-50"
            >
              {isSubmitting ? "Changing Password..." : "Change Password"}
              <DotFilledIcon className="w-4 h-4" />
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ChangePasswordPage;
