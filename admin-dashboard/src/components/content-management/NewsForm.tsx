"use client";
import {
  Box,
  Button,
  Typography,
  Grid,
  Paper,
  TextField,
  IconButton,
} from "@mui/material";
import Upload from "../../assets/upload.svg";
import { Formik, Form, FieldArray, FormikHelpers } from "formik";
import * as Yup from "yup";

import UploadFile from "@mui/icons-material/UploadFile";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { useRouter } from "next/navigation";
import { getImageUrl } from "@/lib/utils";
import Image from "next/image";
import InputField from "../form/InputField";
import { News } from "@/types/news.types";
import SelectField from "../form/SelectField";
import TinyEditor from "../ui/TinyEditor";

interface NewsProps {
  initialValues?: News;
  onSubmit: (values: News) => Promise<void> | void;
  isEdit?: boolean;
  isLoading?: boolean;
}

const NewsForm = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: NewsProps) => {
  const router = useRouter();

  const defaultValues = {
    title: "",
    status: "draft",
    description: "",
    image: null,
  };
  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    status: Yup.string().required("Status is required"),
    description: Yup.string().required("Description is required"),
    image: isEdit
      ? Yup.mixed().nullable()
      : Yup.mixed().required("Image is required"),
  });

  const handleSubmit = async (values: News, actions: FormikHelpers<News>) => {
    try {
      actions.setSubmitting(true);
      await onSubmit(values);
      if (!isEdit) {
        actions.resetForm();
      }
      router.push("/content-management/news");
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
          {isEdit ? "Edit Latest News" : "Add Latest News"}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" onClick={() => window.history.back()}>
            Dashboard
          </Typography>
          <KeyboardArrowRightIcon />
          <Typography color="text.secondary">Latest News</Typography>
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
          errors,
          touched,
          isSubmitting,
        }) => (
          <Form
            style={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ flex: 1, pr: 12 }}>
              <Typography variant="h5" mb={2} gutterBottom>
                Latest News
              </Typography>

              <InputField
                label="Title"
                name="title"
                value={values.title}
                onChange={(e) => setFieldValue("title", e.target.value)}
              />

              <SelectField
                label="Status"
                value={values.status}
                onChange={(e) => setFieldValue("status", e.target.value)}
                error={Boolean(touched.status && errors.status)}
                variant="outlined"
                name="type"
                options={[
                  { value: "draft", label: "Draft" },
                  { value: "active", label: "Active" },
                  { value: "upcoming", label: "Upcoming" },
                ]}
                sx={{ mb: 2 }}
              />
              <TinyEditor
                label="Description"
                value={values.description}
                onChange={(description: string) =>
                  setFieldValue("description", description)
                }
                onBlur={() => setFieldTouched("description", true)}
                error={touched.description && Boolean(errors.description)}
                helperText={
                  touched.description && errors.description
                    ? String(errors.description)
                    : undefined
                }
                placeholder="Enter description..."
                height={400}
              />

              <Grid
                sx={{
                  border: "2px dashed #818181",
                  borderRadius: 1,
                  p: 3,
                  mb: 2,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  minHeight: 250,
                }}
              >
                {values.image ? (
                  <Image
                    src={
                      typeof values.image === "string"
                        ? getImageUrl(values.image)
                        : URL.createObjectURL(values.image)
                    }
                    alt="Preview"
                    width={200}
                    height={200}
                    className="object-contain"
                  />
                ) : (
                  <Image
                    src={Upload}
                    alt="Upload icon"
                    width={32}
                    height={32}
                  />
                )}
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Browse
                </Typography>
                <Button
                  component="label"
                  variant="outlined"
                  sx={{ mt: 2, color: "#fff", borderColor: "#555" }}
                >
                  Browse
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setFieldValue("image", file);
                      }
                    }}
                  />
                </Button>
              </Grid>
            </Box>
            <Box sx={{ textAlign: "center" }}>
              <Button
                type="submit"
                sx={{ background: "#3F6DFF" }}
                variant="contained"
                disabled={isSubmitting || isLoading}
              >
                {isSubmitting || isLoading
                  ? isEdit
                    ? "Updating..."
                    : "Creating..."
                  : isEdit
                  ? "Update"
                  : "Save & Update"}
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default NewsForm;
