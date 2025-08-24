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
import { Testimonial } from "@/types/testimonials.types";
import { useRouter } from "next/navigation";
import { getImageUrl } from "@/lib/utils";
import Image from "next/image";
import InputField from "../form/InputField";
import { ConstructionTestimonialData } from "@/types/construction-testimonial.types";

interface ConstructionTestimonialProps {
  initialValues?: ConstructionTestimonialData;
  onSubmit: (values: ConstructionTestimonialData) => Promise<void> | void;
  isEdit?: boolean;
  isLoading?: boolean;
}

const ConstructionTestimonial = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: ConstructionTestimonialProps) => {
  const router = useRouter();

  const defaultValues = {
    name: "",
    position: "",
    description: "",
    image: null,
  };
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    position: Yup.string().required("Position is required"),
    description: Yup.string().required("Description is required"),
    image: isEdit
      ? Yup.mixed().nullable()
      : Yup.mixed().required("Image is required"),
  });

  const handleSubmit = async (
    values: Testimonial,
    actions: FormikHelpers<Testimonial>
  ) => {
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
          {isEdit ? "Edit Testimonial" : "Add Testimonial"}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" onClick={() => window.history.back()}>
            Dashboard
          </Typography>
          <KeyboardArrowRightIcon />
          <Typography color="text.secondary">Testimonials</Typography>
        </Box>
      </Box>

      <Formik
        enableReinitialize
        initialValues={initialValues || defaultValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue, isSubmitting }) => (
          <Form
            style={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ flex: 1, pr: 12 }}>
              <Typography variant="h5" mb={2} gutterBottom>
                Testimonial
              </Typography>

              <InputField
                label="Name"
                name="name"
                value={values.name}
                onChange={(e) => setFieldValue("name", e.target.value)}
              />

              <InputField
                label="Position"
                name="position"
                value={values.position}
                onChange={(e) => setFieldValue("position", e.target.value)}
              />

              <InputField
                label="Description"
                multiline
                rows={4}
                name="description"
                value={values.description}
                onChange={(e) => setFieldValue("description", e.target.value)}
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

export default ConstructionTestimonial;
