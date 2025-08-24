"use client";
import {
  Box,
  Button,
  Typography,
  Grid,
  Paper,
  Card,
  IconButton,
} from "@mui/material";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { GalleryForm } from "@/types/gallery.types";
import Upload from "../../assets/upload.svg";
import { useDeleteGalleryImage } from "@/hooks/useGallery";
import Image from "next/image";
import { getImageUrl } from "@/lib/utils";

interface GalleryProps {
  initialValues?: GalleryForm | null;
  onSubmit: (values: GalleryForm) => Promise<void> | void;
  isEdit?: boolean;
  isLoading?: boolean;
}

const Gallery = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: GalleryProps) => {
  const { mutateAsync: deleteImage } = useDeleteGalleryImage();

  const defaultValues: GalleryForm = {
    titleImage: null,
    training: [null],
    construction: [null],
  };

  const validationSchema = Yup.object({
    titleImage: Yup.mixed().nullable(),
    training: Yup.array().of(Yup.mixed().nullable()),
    construction: Yup.array().of(Yup.mixed().nullable()),
  });

  const handleSubmit = async (
    values: GalleryForm,
    actions: FormikHelpers<GalleryForm>
  ) => {
    try {
      actions.setSubmitting(true);

      const dataToSubmit = { ...values };

      await onSubmit(dataToSubmit);
    } catch (error: any) {
      console.error("Form submission error:", error);
      actions.setErrors(error.response?.data?.errors || {});
    } finally {
      actions.setSubmitting(false);
    }
  };

  const handleDeleteImage = async (
    field: string,
    imageUrl: string,
    setFieldValue: any,
    fieldPath: string
  ) => {
    try {
      await deleteImage({ field, imageUrl });
      setFieldValue(fieldPath, null);
    } catch (error) {
      console.error("Error deleting image:", error);
    }
  };

  return (
    <Box sx={{ p: 4, backgroundColor: "#0A111A" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 4 }}>
        <Typography variant="h4">Gallery</Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" onClick={() => window.history.back()}>
            Dashboard
          </Typography>
          <KeyboardArrowRightIcon />
          <Typography color="text.secondary">Gallery</Typography>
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
              padding: 4,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ flex: 1, pr: 8 }}>
              <Box sx={{ mb: 4 }}>
                <Paper variant="outlined" sx={{ color: "#fff", py: 2 }}>
                  <Typography variant="h5">Upload Photo</Typography>
                  <Box
                    sx={{
                      border: "2px dashed #818181",
                      borderRadius: 1,
                      p: 3,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                 height:"auto"
                    }}
                  >
                    {values.titleImage ? (
                      <Box
                        sx={{ position: "relative", display: "inline-block" }}
                      >
                        <Box
                          sx={{
                            minHeight: 250,
                            overflow: "hidden",
                            borderRadius: 1,
                          }}
                        >
                          <Image
                            src={
                              typeof values.titleImage === "string"
                                ? getImageUrl(values.titleImage)
                                : URL.createObjectURL(values.titleImage)
                            }
                            alt="Top Banner"
                            width={500}
                            height={500}
                            className="object-fit h-auto"
                        
                          />
                        </Box>
                        <IconButton
                          onClick={() => {
                            if (typeof values.titleImage === "string") {
                              handleDeleteImage(
                                "titleImage",
                                values.titleImage,
                                setFieldValue,
                                "titleImage"
                              );
                            } else {
                              setFieldValue("titleImage", null);
                            }
                          }}
                          sx={{
                            position: "absolute",
                            top: -30,
                            right: -15,
                            color: "white",
                          }}
                        >
                          <CloseIcon />
                        </IconButton>
                        <Button
                          component="label"
                          sx={{
                            mt: 1,
                            color: "white",
                            borderColor: "#818181",
                            border: "1px solid #818181",
                            borderRadius: 0.4,
                            px: 2,
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          Change Image
                          <input
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={(e) =>
                              setFieldValue(
                                "titleImage",
                                e.target.files?.[0] || null
                              )
                            }
                          />
                        </Button>
                      </Box>
                    ) : (
                      <Box
                        sx={{
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                        }}
                      >
                        <Image
                          src={Upload}
                          alt="Upload icon"
                          width={32}
                          height={32}
                        />
                        <Button
                          component="label"
                          sx={{
                            color: "white",
                            borderColor: "#818181",
                            border: "1px solid #818181",
                            borderRadius: 0.4,
                            mt: 2,
                            py: 1,
                            px: 4,
                            display: "flex",
                            alignItems: "center",
                            fontSize: "0.875rem",
                          }}
                          variant="outlined"
                        >
                          + Add
                          <input
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={(e) =>
                              setFieldValue(
                                "titleImage",
                                e.target.files?.[0] || null
                              )
                            }
                          />
                        </Button>
                      </Box>
                    )}
                  </Box>
                </Paper>
              </Box>

              {/* Training Section */}
              <GallerySection
                title="Training"
                images={values.training}
                onAdd={() =>
                  setFieldValue("training", [...values.training, null])
                }
                onDelete={(i) => {
                  const image = values.training[i];
                  if (typeof image === "string" && image) {
                    handleDeleteImage(
                      "training",
                      image,
                      setFieldValue,
                      `training[${i}]`
                    );
                  } else {
                    setFieldValue(
                      "training",
                      values.training.filter((_, idx) => idx !== i)
                    );
                  }
                }}
                onChange={(file, i) => {
                  const updated = [...values.training];
                  updated[i] = file;
                  setFieldValue("training", updated);
                }}
              />

              {/* Construction Section */}
              <GallerySection
                title="Constructions"
                images={values.construction}
                onAdd={() =>
                  setFieldValue("construction", [...values.construction, null])
                }
                onDelete={(i) => {
                  const image = values.construction[i];
                  if (typeof image === "string" && image) {
                    handleDeleteImage(
                      "construction",
                      image,
                      setFieldValue,
                      `construction[${i}]`
                    );
                  } else {
                    setFieldValue(
                      "construction",
                      values.construction.filter((_, idx) => idx !== i)
                    );
                  }
                }}
                onChange={(file, i) => {
                  const updated = [...values.construction];
                  updated[i] = file;
                  setFieldValue("construction", updated);
                }}
              />
            </Box>

            <Box sx={{ textAlign: "center", mt: 1 }}>
              <Button
                type="submit"
                variant="contained"
                sx={{ background: "#3F6DFF" }}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving..." : "Save & Update"}
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

interface GallerySectionProps {
  title: string;
  images: (File | string | null)[];
  onAdd: () => void;
  onDelete: (index: number) => void;
  onChange: (file: File, index: number) => void;
}

const GallerySection = ({
  title,
  images,
  onAdd,
  onDelete,
  onChange,
}: GallerySectionProps) => {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" gutterBottom>
        {title}
        <Button
          variant="outlined"
          onClick={onAdd}
          sx={{ ml: 2, color: "#fff", borderColor: "#818181" }}
        >
          + Add
        </Button>
      </Typography>

      <Grid container spacing={1}>
        {images.map((img, idx) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={idx}>
            <Card
              variant="outlined"
              sx={{
                p: 1,
                width: 200,
                height: 150,
                position: "relative",
                border: "2px dashed #818181",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {img ? (
                <>
                  <Image
                    src={
                      typeof img === "string"
                        ? getImageUrl(img)
                        : URL.createObjectURL(img)
                    }
                    alt={`${title}-${idx}`}
                    width={500}
                    height={450}
                    className="object-contain"
                  />
                  <IconButton
                    onClick={() => onDelete(idx)}
                    sx={{
                      position: "absolute",
                      top: -10,
                      right: -10,
                      color: "white",
                    }}
                  >
                    <CloseIcon />
                  </IconButton>
                  {typeof img === "string" && (
                    <Button
                      component="label"
                      size="small"
                      sx={{
                        position: "absolute",
                        bottom: 5,

                        transform: "translateX(-50%)",

                        color: "white",
                        fontSize: "10px",
                      }}
                    >
                      Change
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) onChange(file, idx);
                        }}
                      />
                    </Button>
                  )}
                </>
              ) : (
                <Button
                  component="label"
                  variant="outlined"
                  sx={{
                    color: "#fff",
                    borderColor: "#fff",
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.1)",
                      borderColor: "#fff",
                    },
                  }}
                >
                  +
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) onChange(file, idx);
                    }}
                  />
                </Button>
              )}
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Gallery;
