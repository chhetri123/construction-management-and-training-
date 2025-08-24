"use client";
import {
  Box,
  Button,
  Typography,
  Paper,
  IconButton,
  Grid,
} from "@mui/material";
import { Cancel } from "@mui/icons-material";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { Formik, Form, FieldArray, FormikHelpers } from "formik";
import * as Yup from "yup";
import InputField from "../form/InputField";
import CloseIcon from "@mui/icons-material/Close";
import { AboutData } from "@/types/about.types";
import Upload from "../../assets/upload.svg";
import { aboutServices } from "@/service/about.service";
import { getImageUrl } from "@/lib/utils";
import Image from "next/image";

interface AboutFormProps {
  initialValues?: AboutData | null;
  onSubmit: (formData: AboutData) => Promise<void>;
  isEdit?: boolean;
  isLoading?: boolean;
}

const AboutForm = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: AboutFormProps) => {
  const defaultValues: AboutData = {
    about: {
      aboutTitle: "",
      aboutDescription: "",
      aboutImage: null,
    },
    mission: {
      missionDescription: "",
    },
    vision: {
      visionDescription: "",
    },
    banners: [
      {
        title: "",
        description: "",
        bannerImage: null,
      },
    ],
  };

  const validationSchema = Yup.object({
    about: Yup.object({
      aboutTitle: Yup.string().required("About title is required"),
      aboutDescription: Yup.string().required("About description is required"),
      aboutImage: isEdit
        ? Yup.mixed().nullable()
        : Yup.mixed().required("About image is required"),
    }),
    mission: Yup.object({
      missionDescription: Yup.string().required(
        "Mission description is required"
      ),
    }),
    banners: Yup.array().of(
      Yup.object({
        title: Yup.string().required("Banner title is required"),
        description: Yup.string().required("Banner description is required"),
        bannerImage: isEdit
          ? Yup.mixed().nullable()
          : Yup.mixed().required("Banner image is required"),
      })
    ),
  });

  const handleSubmit = async (
    values: AboutData,
    actions: FormikHelpers<AboutData>
  ) => {
    try {
      actions.setSubmitting(true);

      // Clone values to avoid mutation
      const dataToSubmit = { ...values };

      if (values.about.aboutImage instanceof File) {
        const aboutImageUrl = await aboutServices.uploadSingleFile(
          values.about.aboutImage,
          "aboutImage"
        );
        dataToSubmit.about.aboutImage = aboutImageUrl;
      }

      // Upload banner images individually
      for (let i = 0; i < dataToSubmit.banners.length; i++) {
        if (dataToSubmit.banners[i].bannerImage instanceof File) {
          const bannerImageUrl = await aboutServices.uploadSingleFile(
            dataToSubmit.banners[i].bannerImage as File,
            "bannerImages"
          );
          dataToSubmit.banners[i].bannerImage = bannerImageUrl;
        }
      }

      const submittedData = {
        about: {
          aboutTitle: dataToSubmit.about.aboutTitle,
          aboutDescription: dataToSubmit.about.aboutDescription,
          aboutImage: dataToSubmit.about.aboutImage,
        },
        mission: {
          missionDescription: dataToSubmit.mission.missionDescription,
        },
        vision: {
          visionDescription: dataToSubmit.vision.visionDescription,
        },
        banners: dataToSubmit.banners,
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
        <Typography variant="h4">About Us</Typography>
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
                <FieldArray name="banners">
                  {({ push, remove }) => (
                    <>
                      {values.banners.map((banner, index) => (
                        <Paper
                          key={index}
                          sx={{ py: 3, mb: 3, position: "relative" }}
                        >
                          <Typography variant="h5" sx={{ mb: 2 }} gutterBottom>
                            Banners {index + 1}
                          </Typography>

                          <InputField
                            name={`banners[${index}].title`}
                            label="Title"
                            value={banner.title}
                            onChange={(e) =>
                              setFieldValue(
                                `banners[${index}].title`,
                                e.target.value
                              )
                            }
                          />

                          <InputField
                            name={`banners[${index}].description`}
                            label="Description"
                            multiline
                            rows={5}
                            value={banner.description}
                            onChange={(e) =>
                              setFieldValue(
                                `banners[${index}].description`,
                                e.target.value
                              )
                            }
                          />

                          <Box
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
                            {banner.bannerImage ? (
                              <Image
                                src={
                                  typeof banner.bannerImage === "string"
                                    ? getImageUrl(banner.bannerImage)
                                    : URL.createObjectURL(banner.bannerImage)
                                }
                                alt="Banner"
                                width={500}
                                height={450}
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
                            <Typography variant="body2">
                              Upload Banner Image
                            </Typography>
                            <Button
                              component="label"
                              variant="outlined"
                              sx={{
                                mt: 2,
                                color: "white",
                                borderColor: "#818181",
                                px: 4,
                                "&:hover": {
                                  borderColor: "#818181",
                                  backgroundColor: "black",
                                },
                              }}
                            >
                              Browse
                              <input
                                type="file"
                                hidden
                                accept="image/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    setFieldValue(
                                      `banners[${index}].bannerImage`,
                                      file
                                    );
                                  }
                                }}
                              />
                            </Button>
                          </Box>

                          {values.banners.length > 1 && (
                            <IconButton
                              onClick={() => remove(index)}
                              sx={{
                                position: "absolute",
                                top: -50,
                                right: 10,
                                color: "white",
                                "&:hover": {
                                  color: "white",
                                },
                              }}
                            >
                              <CloseIcon />
                            </IconButton>
                          )}
                        </Paper>
                      ))}

                      <Button
                        type="button"
                        variant="outlined"
                        onClick={() =>
                          push({
                            title: "",
                            description: "",
                            bannerImage: null,
                          })
                        }
                        sx={{
                          width: "100%",
                          color: "white",
                          borderColor: "#818181",
                          border: "1px solid #818181",
                          borderRadius: 0.5,
                          py: 2,
                        }}
                      >
                        + Add
                      </Button>
                    </>
                  )}
                </FieldArray>

                <Grid p={2}>
                  <Typography variant="h5" sx={{ mb: 2, mt: 4 }}>
                    About
                  </Typography>
                  <InputField
                    name="about.aboutTitle"
                    label="Title"
                    value={values.about.aboutTitle}
                    onChange={(e) =>
                      setFieldValue("about.aboutTitle", e.target.value)
                    }
                  />
                  <InputField
                    name="about.aboutDescription"
                    label="Description"
                    multiline
                    rows={3}
                    value={values.about.aboutDescription}
                    onChange={(e) =>
                      setFieldValue("about.aboutDescription", e.target.value)
                    }
                  />
                  <Paper sx={{ mt: 2, py: 2 }}>
                    <Box
                      sx={{
                        border: "2px dashed #818181",
                        borderRadius: 1,
                        py: 3,
                        mb: 2,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        minHeight: 250,
                      }}
                    >
                      {values.about.aboutImage ? (
                        <Image
                          src={
                            typeof values.about.aboutImage === "string"
                              ? getImageUrl(values.about.aboutImage)
                              : URL.createObjectURL(values.about.aboutImage)
                          }
                          alt="About"
                          width={500}
                          height={450}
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
                        Upload Banner Image
                      </Typography>
                      <Button
                        component="label"
                        variant="outlined"
                        sx={{
                          mt: 2,
                          color: "white",
                          borderColor: "#818181",
                          px: 4,
                          "&:hover": {
                            borderColor: "#818181",
                            backgroundColor: "black",
                          },
                        }}
                      >
                        Browse
                        <input
                          type="file"
                          hidden
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setFieldValue("about.aboutImage", file);
                            }
                          }}
                        />
                      </Button>
                    </Box>
                  </Paper>
                </Grid>

                <Grid sx={{ px: 2 }}>
                  <Typography variant="h5" sx={{ mb: 2, mt: 4 }}>
                    Our Mission
                  </Typography>
                  <InputField
                    name="mission.missionDescription"
                    label="Description"
                    multiline
                    rows={5}
                    value={values.mission.missionDescription}
                    onChange={(e) =>
                      setFieldValue(
                        "mission.missionDescription",
                        e.target.value
                      )
                    }
                  />

                  <Typography variant="h5" sx={{ mb: 2, mt: 4 }}>
                    Our Vision
                  </Typography>
                  <InputField
                    name="vision.visionDescription"
                    label="Description"
                    multiline
                    rows={5}
                    value={values.vision.visionDescription}
                    onChange={(e) =>
                      setFieldValue("vision.visionDescription", e.target.value)
                    }
                  />
                </Grid>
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

export default AboutForm;
