"use client";

import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import { TextField } from "@mui/material";
import { Button } from "@/components/ui/Button";
import { DotFilledIcon } from "@radix-ui/react-icons";
import useContactUs from "@/hooks/useContactUs";
import toast from "react-hot-toast";
import { ContactUs } from "@/types/contact.types";

const ContactSchema = Yup.object().shape({
  full_name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string().required("Phone number is required"),
  subject: Yup.string().required("Subject is required"),
  message: Yup.string().required("Message is required"),
});

const ContactForm = () => {
  const initialValues: ContactUs = {
    full_name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  };

  const postContactUs = useContactUs();

  const handleSubmit = async (
    values: ContactUs,
    { resetForm }: FormikHelpers<ContactUs>
  ) => {
    try {
      await postContactUs.mutateAsync(values);
      toast.success("Thank you for reaching out to us");
      resetForm();
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <Formik
        initialValues={initialValues}
        validationSchema={ContactSchema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          isSubmitting,
        }) => (
          <Form className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row gap-6 justify-between">
              <TextField
                fullWidth
                id="full_name"
                name="full_name"
                label="Enter your name"
                variant="standard"
                value={values.full_name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.full_name && Boolean(errors.full_name)}
                helperText={touched.full_name && errors.full_name}
              />
              <TextField
                fullWidth
                id="email"
                name="email"
                label="Enter your email"
                variant="standard"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email && errors.email}
              />
            </div>
            <div className="flex flex-col md:flex-row gap-6 justify-between">
              <TextField
                fullWidth
                id="phone"
                name="phone"
                label="Phone Number"
                variant="standard"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.phone && Boolean(errors.phone)}
                helperText={touched.phone && errors.phone}
              />
              <TextField
                fullWidth
                id="subject"
                name="subject"
                label="Subject"
                variant="standard"
                value={values.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.subject && Boolean(errors.subject)}
                helperText={touched.subject && errors.subject}
              />
            </div>
            <TextField
              fullWidth
              id="message"
              name="message"
              label="Message"
              variant="standard"
              multiline
              rows={2}
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.message && Boolean(errors.message)}
              helperText={touched.message && errors.message}
            />
            <Button
              type="submit"
              className="w-fit py-4 px-4 flex flex-row gap-2 font-medium"
              disabled={isSubmitting}
            >
              Submit
              <DotFilledIcon className="w-4 h-4" />
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ContactForm;
