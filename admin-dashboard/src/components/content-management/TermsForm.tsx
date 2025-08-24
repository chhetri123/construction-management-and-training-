"use client";

import {
  Box,
  Button,
  Typography,
  Paper,
  Grid,
  IconButton,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import CloseIcon from "@mui/icons-material/Close";
import { Terms } from "@/types/terms.types";
import { useRouter } from "next/navigation";
import TinyEditor from "@/components/ui/TinyEditor";
import InputField from "../form/InputField";

interface TermsFormProps {
  initialValues?: Terms;
  onSubmit: (values: Terms) => Promise<void> | void;
  isEdit?: boolean;
  isLoading?: boolean;
}

const TermsForm = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: TermsFormProps) => {
  const router = useRouter();

  const defaultValues = {
    title: "",
    content: "",
    isActive: true,
  };

  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    content: Yup.string().required("Content is required"),
    isActive: Yup.boolean().required("Active status is required"),
  });

  const handleSubmit = async (values: Terms, actions: FormikHelpers<Terms>) => {
    try {
      actions.setSubmitting(true);
      await onSubmit(values);
      if (!isEdit) actions.resetForm();
    } catch (error: any) {
      console.error("Form submission error:", error);
      actions.setErrors(error.response?.data?.errors || {});
    } finally {
      actions.setSubmitting(false);
    }
  };

  return (
    <Box sx={{ p: 4, backgroundColor: "#0A111A" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", px: 6 }}>
        <Typography variant="h4">
          {isEdit ? "Edit Terms & Conditions" : "Terms & Conditions"}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Typography variant="body2" onClick={() => window.history.back()}>
            Dashboard
          </Typography>
          <KeyboardArrowRightIcon />
          <Typography color="text.secondary">Terms & Conditions</Typography>
        </Box>
      </Box>
      <Formik
        enableReinitialize
        initialValues={initialValues || defaultValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          setFieldValue,
          setFieldTouched,
          isSubmitting,
          errors,
          touched,
        }) => (
          <Form
            style={{
              padding: 4,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Grid sx={{ p: 2 }}>
                <Paper sx={{ p: 3, mb: 3, position: "relative" }}>
                  <InputField
                    name="title"
                    label="Title"
                    value={values.title}
                    onChange={(e) => setFieldValue("title", e.target.value)}
                  />
                  <TinyEditor
                    label="Terms & Conditions Content"
                    value={values.content}
                    onChange={(content: string) =>
                      setFieldValue("content", content)
                    }
                    onBlur={() => setFieldTouched("content", true)}
                    error={touched.content && Boolean(errors.content)}
                    helperText={
                      touched.content && errors.content
                        ? String(errors.content)
                        : undefined
                    }
                    placeholder="Enter terms and conditions content..."
                    height={600}
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={values.isActive}
                        onChange={(e) =>
                          setFieldValue("isActive", e.target.checked)
                        }
                        color="primary"
                      />
                    }
                    label="Active"
                    sx={{ mt: 2 }}
                  />
                </Paper>
              </Grid>
              <Box sx={{ textAlign: "start", my: 1, pl: 4 }}>
                <Button
                  type="submit"
                  sx={{ background: "#3F6DFF", px: 4 }}
                  variant="contained"
                  disabled={isSubmitting || isLoading}
                >
                  {isSubmitting || isLoading
                    ? "Saving..."
                    : isEdit
                    ? "Update & Save"
                    : "Save & Update"}
                </Button>
              </Box>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default TermsForm;
