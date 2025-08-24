"use client";

import { Box, Button, Typography, Paper, TextField } from "@mui/material";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { FAQ } from "@/types/faq.types";
import { useRouter } from "next/navigation";
import FAQField from "@/components/form/FAQField";
import InputField from "../form/InputField";

interface FAQFormProps {
  initialValues?: FAQ;
  onSubmit: (values: FAQ) => Promise<void> | void;
  isEdit?: boolean;
  isLoading?: boolean;
}

const FAQForm = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: FAQFormProps) => {
  const router = useRouter();

  const defaultValues = {
    title: "Frequently Asked Questions...",
    faqs: [],
  };

  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    faqs: Yup.array().of(
      Yup.object().shape({
        question: Yup.string().required("Question is required"),
        answer: Yup.string().required("Answer is required"),
      })
    ),
  });

  const handleSubmit = async (values: FAQ, actions: FormikHelpers<FAQ>) => {
    try {
      actions.setSubmitting(true);
      await onSubmit(values);
      if (!isEdit) {
        actions.resetForm();
      }
    } catch (error: any) {
      console.error("Form submission error:", error);
      actions.setErrors(error.response?.data?.errors || {});
    } finally {
      actions.setSubmitting(false);
    }
  };

  return (
    <Box sx={{ p: 4, backgroundColor: "#0A111A" }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mb: 4,
          justifyContent: "space-between",
        }}
      >
        <Typography variant="h4" fontWeight={600}>
          {isEdit ? "Edit FAQ" : "FAQ Management"}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" onClick={() => window.history.back()}>
            Dashboard
          </Typography>
          <KeyboardArrowRightIcon />
          <Typography color="text.secondary">FAQ</Typography>
        </Box>
      </Box>

      <Formik
        enableReinitialize
        initialValues={initialValues || defaultValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue, isSubmitting, errors, touched }) => (
          <Form
            style={{
              padding: 4,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ flex: 1, pr: 8 }}>
              <Paper sx={{ pr: 3, mb: 3, color: "#fff" }}>
                <InputField
                  name="title"
                  label="Title"
                  value={values.title}
                  onChange={(e) => setFieldValue("title", e.target.value)}
                />

                <FAQField name="faqs" label="FAQ Items" />
              </Paper>
            </Box>
            <Box sx={{ textAlign: "center" }}>
              <Button
                type="submit"
                variant="contained"
                disabled={isSubmitting || isLoading}
                fullWidth
                sx={{ maxWidth: 200, background: "#3F6DFF" }}
              >
                {isSubmitting || isLoading ? "Saving..." : "Save & Update"}
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default FAQForm;
