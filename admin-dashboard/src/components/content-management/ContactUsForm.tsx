"use client";
import { Box, Button, Typography } from "@mui/material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import InputField from "../form/InputField";
import { ContactUsData } from "@/types/contact-us.types";

interface ContactProps {
  initialValues?: ContactUsData | null;
  onSubmit: (formData: ContactUsData) => Promise<void>;
  isEdit?: boolean;
  isLoading?: boolean;
}

const ContactForm = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: ContactProps) => {
  const defaultValues: ContactUsData = {
    _id: "",
    phone1: "",
    phone2: "",
    email1: "",
    email2: "",
    location: "",
    facebook: "",
    instagram: "",
    twitter: "",
    linkedin: "",
    youtube: "",
    tiktok: "",
  };

  const validationSchema = Yup.object({
    phone1: Yup.string().required("Phone Number 1 is required"),
    phone2: Yup.string().optional(),
    email1: Yup.string()
      .email("Invalid email format")
      .required("Email 1 is required"),
    email2: Yup.string().email("Invalid email format"),
    location: Yup.string().required("Location is required"),
    facebook: Yup.string().optional(),
    instagram: Yup.string().optional(),
    twitter: Yup.string().optional(),
    linkedin: Yup.string().optional(),
    youtube: Yup.string().optional(),
    tiktok: Yup.string().optional(),
  });

  const handleSubmit = async (
    values: ContactUsData,
    actions: FormikHelpers<ContactUsData>
  ) => {
    try {
      actions.setSubmitting(true);

      // Clone values to avoid mutation
      const dataToSubmit = { ...values };

      const submittedData = {
        _id: dataToSubmit._id || "",
        phone1: dataToSubmit.phone1,
        phone2: dataToSubmit.phone2,
        email1: dataToSubmit.email1,
        email2: dataToSubmit.email2,
        location: dataToSubmit.location,
        facebook: dataToSubmit.facebook,
        instagram: dataToSubmit.instagram,
        twitter: dataToSubmit.twitter,
        linkedin: dataToSubmit.linkedin,
        youtube: dataToSubmit.youtube,
        tiktok: dataToSubmit.tiktok,
      };
      await onSubmit(submittedData);

      actions.resetForm({ values: initialValues || defaultValues });
    } catch (error) {
      console.error("Error submitting about form:", error);
    } finally {
      actions.setSubmitting(false);
    }
  };

  return (
    <Box sx={{ p: 4, backgroundColor: "#0A111A" }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
      >
        <Typography variant="h4">Contact Us</Typography>
        <Box display="flex" alignItems="center">
          <Typography
            variant="body2"
            onClick={() => window.history.back()}
            sx={{ cursor: "pointer" }}
          >
            Dashboard
          </Typography>
          <KeyboardArrowRightIcon />
          <Typography color="text.secondary">About</Typography>
        </Box>
      </Box>

      {!isLoading && (
        <Formik
          enableReinitialize
          initialValues={initialValues || defaultValues}
          validationSchema={validationSchema}
          onSubmit={(values, actions) => {
            handleSubmit(values, actions);
            actions.setSubmitting(false);
          }}
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form
              style={{
                padding: 2,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ flex: 1, pr: 8 }}>
                <InputField
                  name="phone1"
                  label="Phone Number 1"
                  value={values.phone1 ?? ""}
                  onChange={(e) => setFieldValue("phone1", e.target.value)}
                />
                <InputField
                  name="phone2"
                  label="Phone Number 2"
                  value={values.phone2 ?? ""}
                  onChange={(e) => setFieldValue("phone2", e.target.value)}
                />

                <InputField
                  name="email1"
                  label="Email 1"
                  value={values.email1 ?? ""}
                  onChange={(e) => setFieldValue("email1", e.target.value)}
                />

                <InputField
                  name="email2"
                  label="Email 2"
                  value={values.email2 ?? ""}
                  onChange={(e) => setFieldValue("email2", e.target.value)}
                />

                <InputField
                  name="location"
                  multiline
                  rows={4}
                  label="Location"
                  value={values.location ?? ""}
                  onChange={(e) => setFieldValue("location", e.target.value)}
                />
                <InputField
                  name="facebook"
                  label="Facebook"
                  value={values.facebook ?? ""}
                  onChange={(e) => setFieldValue("facebook", e.target.value)}
                />
                <InputField
                  name="instagram"
                  label="Instagram"
                  value={values.instagram ?? ""}
                  onChange={(e) => setFieldValue("instagram", e.target.value)}
                />
                <InputField
                  name="twitter"
                  label="Twitter"
                  value={values.twitter ?? ""}
                  onChange={(e) => setFieldValue("twitter", e.target.value)}
                />
                <InputField
                  name="linkedin"
                  label="LinkedIn"
                  value={values.linkedin ?? ""}
                  onChange={(e) => setFieldValue("linkedin", e.target.value)}
                />
                <InputField
                  name="youtube"
                  label="Youtube"
                  value={values.youtube ?? ""}
                  onChange={(e) => setFieldValue("youtube", e.target.value)}
                />
                <InputField
                  name="tiktok"
                  label="TikTok"
                  value={values.tiktok ?? ""}
                  onChange={(e) => setFieldValue("tiktok", e.target.value)}
                />
              </Box>
              <Box sx={{ textAlign: "center" }}>
                <Button
                  type="submit"
                  sx={{ background: "#3F6DFF" }}
                  variant="contained"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Saving..." : "Save & Update"}
                </Button>
              </Box>
            </Form>
          )}
        </Formik>
      )}
    </Box>
  );
};

export default ContactForm;
