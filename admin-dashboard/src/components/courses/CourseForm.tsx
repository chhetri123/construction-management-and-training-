import {
  Box,
  Typography,
  Paper,
  Divider,
  FormControlLabel,
  RadioGroup,
  Radio,
  Container,
  Grid,
  Skeleton,
} from "@mui/material";
import { Formik, Form, Field, FormikHelpers } from "formik";
import * as Yup from "yup";
import InputField from "../form/InputField";
import SelectField from "../form/SelectField";
import FileField from "../form/FileField";
import SyllabusField from "../form/SyllabusField";
import Button from "@/components/ui/Button";
import TinyEditor from "@/components/ui/TinyEditor";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

import { CourseCreateData } from "@/types/course.types";
import { getImageUrl } from "@/lib/utils";

interface CourseFormProps {
  initialValues?: any;
  onSubmit: (values: CourseCreateData) => Promise<void> | void;
  isEdit?: boolean;
  isLoading?: boolean;
}

const CourseForm = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: CourseFormProps) => {
  let defaultValues = {
    title: "",
    code: "",
    overview: "",
    duration: "",
    price: "",
    description: "",
    language: [],
    isCertificateProvided: false,
    thumbnail_img: null,
    benefits: "",
    syllabus: [],
  };

  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    code: Yup.string().required("Code is required"),
    overview: Yup.string()
      .required("Overview is required")
      .min(10, "Overview must be at least 10 characters"),
    duration: Yup.string().required("Duration is required"),
    price: Yup.number()
      .typeError("Price must be a number")
      .required("Price is required")
      .positive("Price must be positive"),
    language: Yup.array().of(Yup.string()).required("Language is required"),
    description: Yup.string()
      .required("Description is required")
      .min(10, "Description must be at least 10 characters"),
    isCertificateProvided: Yup.boolean().required(
      "Certificate provided is required"
    ),
    benefits: Yup.string()
      .required("Benefits is required")
      .min(10, "Benefits must be at least 10 characters"),
    syllabus: Yup.array().of(
      Yup.object({
        title: Yup.string().required("Title is required"),
        topics: Yup.array()
          .of(Yup.string())
          .min(1, "At least one topic is required"),
      })
    ),
    thumbnail_img: Yup.mixed().required("Thumbnail Image is required"),
  });

  const languageOptions = [
    { value: "english", label: "English" },
    { value: "chinese", label: "Chinese" },
  ];

  const handleSubmit = async (
    values: CourseCreateData,
    actions: FormikHelpers<CourseCreateData>
  ) => {
    try {
      actions.setSubmitting(true);
      await onSubmit(values);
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
          {isEdit ? "Edit Course" : "Add New Course"}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0 }}>
          <Typography variant="body2" onClick={() => window.history.back()}>
            Dashboard
          </Typography>
          <KeyboardArrowRightIcon />
          <Typography color="text.secondary">
            {isEdit ? "Edit Course" : "New Course"}
          </Typography>
        </Box>
      </Box>

      {isLoading && <Skeleton variant="rectangular" height={100} />}
      {!isLoading && (
        <Formik
          enableReinitialize
          initialValues={initialValues || defaultValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, resetForm, setFieldValue }) => (
            <Form>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12 }} sx={{ backgroundColor: "#121B24" }}>
                  <Paper elevation={0}>
                    <Typography variant="body1" sx={{ mb: 3 }}>
                      Course Details
                    </Typography>

                    <Grid container spacing={3}>
                      <Grid size={{ xs: 6 }}>
                        <InputField name="title" label="Title" fullWidth />
                      </Grid>

                      <Grid size={{ xs: 6 }}>
                        <InputField name="code" label="Code" fullWidth />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <InputField
                          name="description"
                          label="Description"
                          fullWidth
                          multiline
                          rows={3}
                        />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <Field name="overview">
                          {({ field, form, meta }: any) => (
                            <TinyEditor
                              label="Overview"
                              value={field.value}
                              onChange={(content) =>
                                form.setFieldValue("overview", content)
                              }
                              onBlur={() =>
                                form.setFieldTouched("overview", true)
                              }
                              error={meta.touched && Boolean(meta.error)}
                              helperText={meta.touched && meta.error}
                              placeholder="Enter course overview..."
                              height={300}
                            />
                          )}
                        </Field>
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <FileField
                          name="thumbnail_img"
                          label="Upload Course  Cover Image"
                          accept="image/*"
                          initialPreview={
                            typeof initialValues?.thumbnail_img === "string" &&
                            initialValues.thumbnail_img
                              ? getImageUrl(initialValues.thumbnail_img)
                              : undefined
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 4 }}>
                        <InputField
                          name="duration"
                          label="Duration"
                          fullWidth
                          placeholder="e.g., 8 weeks"
                        />
                      </Grid>
                      <Grid size={{ xs: 4 }}>
                        <InputField
                          name="price"
                          label="Price (USD)"
                          fullWidth
                          type="number"
                        />
                      </Grid>
                      <Grid size={{ xs: 4 }}>
                        <SelectField
                          name="language"
                          label="Language"
                          options={languageOptions}
                          fullWidth
                          multiple
                        />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <Typography
                          variant="body2"
                          sx={{ mb: 1, ml: 1, color: "text.primary" }}
                        >
                          Certificate Provided
                        </Typography>
                        <Field name="isCertificateProvided">
                          {({ field }: any) => (
                            <RadioGroup
                              row
                              value={field.value ? "Yes" : "No"}
                              onChange={(e) => {
                                setFieldValue(
                                  "isCertificateProvided",
                                  e.target.value === "Yes"
                                );
                              }}
                              sx={{ ml: 1 }}
                            >
                              <FormControlLabel
                                value="Yes"
                                control={<Radio />}
                                label="Yes"
                              />
                              <FormControlLabel
                                value="No"
                                control={<Radio />}
                                label="No"
                              />
                            </RadioGroup>
                          )}
                        </Field>
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <Field name="benefits">
                          {({ field, form, meta }: any) => (
                            <TinyEditor
                              label="Course Benefits"
                              value={field.value}
                              onChange={(content) =>
                                form.setFieldValue("benefits", content)
                              }
                              onBlur={() =>
                                form.setFieldTouched("benefits", true)
                              }
                              error={meta.touched && Boolean(meta.error)}
                              helperText={meta.touched && meta.error}
                              placeholder="Enter course benefits..."
                              height={250}
                            />
                          )}
                        </Field>
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <SyllabusField
                          name="syllabus"
                          label="Course Syllabus"
                        />
                      </Grid>
                      <Grid sx={{ xs: 12 }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: 2,
                          }}
                        >
                          <Button
                            type="submit"
                            variant="primary"
                            sx={{
                              borderRadius: "8px",
                            }}
                            disabled={isSubmitting || isLoading}
                          >
                            {isSubmitting || isLoading
                              ? "Saving..."
                              : isEdit
                              ? "Update Course"
                              : "Save Course"}
                          </Button>
                          <Button
                            variant="outlined"
                            type="button"
                            onClick={() => resetForm()}
                            disabled={isSubmitting || isLoading}
                          >
                            Clear
                          </Button>
                        </Box>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>
              </Grid>
            </Form>
          )}
        </Formik>
      )}
    </Box>
  );
};

export default CourseForm;
