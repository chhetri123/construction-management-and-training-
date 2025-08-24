"use client";
import {
  Box,
  Button,
  Typography,
  Grid,
} from "@mui/material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import Image from "next/image";
import Upload from "../../assets/upload.svg";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import InputField from "../form/InputField";
import { getImageUrl } from "@/lib/utils";
import { ConstructionHomeData } from "@/types/construction-home.types";
import { constructionHomeService } from "@/service/constructionhome.service";
import { title } from "process";

interface ConstructionHomeProps {
  initialValues?: ConstructionHomeData | null;
  onSubmit: (formData: ConstructionHomeData) => Promise<void>;
  isEdit?: boolean;
  isLoading?: boolean;
}

const ConstructionHome = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: ConstructionHomeProps) => {
  const defaultValues: ConstructionHomeData = {
 title:"",
 description:"",
 image:""
  };


  const validationSchema = Yup.object({

      title: Yup.string().required(" Title is required"),
      description: Yup.string().required(" Description is required"),
      image: Yup.mixed()
        .nullable()
      
    })
 
  const handleSubmit = async (
    values: ConstructionHomeData,
    actions: FormikHelpers<ConstructionHomeData>
  ) => {
    try {
      actions.setSubmitting(true);

      // Clone values to avoid mutation
      const dataToSubmit = { ...values };

      // Upload about image if it's a file
      if (values.image instanceof File) {
        const image = await constructionHomeService.uploadFile(
          values.image,
          "constructionHome_image"
        );
        dataToSubmit.image = image;
      }

      // Submit the form data with URLs
      const formData ={
        title:dataToSubmit.title,
        description:dataToSubmit.description,
        image:dataToSubmit.image
      }

      await onSubmit(formData);

      actions.resetForm({ values: initialValues || defaultValues });
    } catch (err) {
      console.error("Upload error:", err);
      // Display user-friendly error
      console.error("Failed to save home page data. Please try again.");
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
          {isEdit ? "Edit Construction Home Page " : "Add Construction Home Page"}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" onClick={() => window.history.back()}>
            Dashboard
          </Typography>
          <KeyboardArrowRightIcon />
          <Typography color="text.secondary">Construction Home</Typography>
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
                Home Page Construction
              </Typography>

              <InputField
                label="Title"
                name="title"
                value={values.title}
                onChange={(e) => setFieldValue("title", e.target.value)}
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
                    width={350}
                    height={350}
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

export default ConstructionHome;
