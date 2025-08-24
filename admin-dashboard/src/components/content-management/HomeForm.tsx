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
import { Cancel } from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import Image from "next/image";
import Upload from "../../assets/upload.svg";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import InputField from "../form/InputField";

import type { HomeData } from "@/types/home.types";
import { homeService } from "@/service/home.service";
import { getImageUrl } from "@/lib/utils";

interface HomeFormProps {
  initialValues?: HomeData | null;
  onSubmit: (formData: FormData) => Promise<void>;
  isEdit?: boolean;
  isLoading?: boolean;
}

const HomeForm = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: HomeFormProps) => {
  const defaultValues: HomeData = {
    about: {
      aboutTitle: "",
      aboutDescription: "",
      aboutImage: "",
    },
    banner: [
      {
        bannerImage: "",
        bannerTitle: "",
        bannerDescription: "",
        bannerSubtitle: "",
      },
    ],
    clients: [],
  };

  const validationSchema = Yup.object({
    banner: Yup.array()
      .min(1, "At least one banner is required")
      .of(
        Yup.object({
          bannerImage: Yup.mixed()
            .nullable()
            .test(
              "file-required",
              "Banner Image is required",
              (value) =>
                value instanceof File ||
                (typeof value === "string" && value !== "")
            ),
          bannerTitle: Yup.string().required("Banner Title is required"),
          bannerDescription: Yup.string().required(
            "Banner Description is required"
          ),
          bannerSubtitle: Yup.string().required("Banner Subtitle is required"),
        })
      ),
    about: Yup.object({
      aboutTitle: Yup.string().required("About Title is required"),
      aboutDescription: Yup.string().required("About Description is required"),
      aboutImage: Yup.mixed()
        .nullable()
        .test(
          "file-required",
          "About Image is required",
          (value) =>
            value instanceof File || (typeof value === "string" && value !== "")
        ),
    }),
    clients: Yup.array().of(
      Yup.mixed()
        .nullable()
        .test(
          "file-required",
          "Client image required",
          (value) =>
            value instanceof File || (typeof value === "string" && value !== "")
        )
    ),
  });
  const handleSubmit = async (
    values: HomeData,
    actions: FormikHelpers<HomeData>
  ) => {
    try {
      actions.setSubmitting(true);

      // Clone values to avoid mutation
      const dataToSubmit = { ...values };

      // Upload about image if it's a file
      if (values.about.aboutImage instanceof File) {
        const aboutImageUrl = await homeService.uploadSingleFile(
          values.about.aboutImage,
          "aboutImage"
        );
        dataToSubmit.about.aboutImage = aboutImageUrl;
      }

      // Upload banner images individually
      for (let i = 0; i < dataToSubmit.banner.length; i++) {
        if (dataToSubmit.banner[i].bannerImage instanceof File) {
          const bannerImageUrl = await homeService.uploadSingleFile(
            dataToSubmit.banner[i].bannerImage as File,
            "bannerImages"
          );
          dataToSubmit.banner[i].bannerImage = bannerImageUrl;
        }
      }

      // Upload client images individually
      for (let i = 0; i < dataToSubmit.clients.length; i++) {
        if (dataToSubmit.clients[i] instanceof File) {
          const clientImageUrl = await homeService.uploadSingleFile(
            dataToSubmit.clients[i] as File,
            "clients"
          );
          dataToSubmit.clients[i] = clientImageUrl;
        }
      }

      // Submit the form data with URLs
      const formData = new FormData();

      // About section
      formData.append("aboutTitle", dataToSubmit.about.aboutTitle);
      formData.append("aboutDescription", dataToSubmit.about.aboutDescription);
      formData.append("aboutImage", dataToSubmit.about.aboutImage as string);

      // Banner section
      dataToSubmit.banner.forEach((item, idx) => {
        formData.append(`bannerTitles[${idx}]`, item.bannerTitle);
        formData.append(`bannerDescriptions[${idx}]`, item.bannerDescription);
        formData.append(`bannerImages[${idx}]`, item.bannerImage as string);
        formData.append(`bannerSubtitle[${idx}]`, item.bannerSubtitle);
      });

      // Clients section
      dataToSubmit.clients.forEach((client, idx) => {
        formData.append(`clients[${idx}]`, client as string);
      });

      await onSubmit(formData);

      // Reset the form after successful submission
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
    <Box sx={{ top: -10, backgroundColor: "#0A111A" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h4" sx={{ px: 6 }}>
          Home Page
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Typography variant="body2" onClick={() => window.history.back()}>
            Dashboard
          </Typography>
          <KeyboardArrowRightIcon />
          <Typography color="text.secondary">Clients</Typography>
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
                padding: 4,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ flex: 1, pr: 8 }}>
                <Grid sx={{ p: 2 }}>
                  {values.banner.map((banner, index) => (
                    <Paper
                      key={index}
                      sx={{ p: 3, mb: 3, position: "relative" }}
                    >
                      <Typography variant="h5" sx={{ px: 1, py: 1 }}>
                        Banner {index + 1}
                      </Typography>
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
                            className="object-fit"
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
                                setFieldValue(
                                  `banner[${index}].bannerImage`,
                                  file
                                );
                              }
                            }}
                          />
                        </Button>
                      </Grid>
                      <InputField
                        name={`banner[${index}].bannerSubtitle`}
                        label="Subtitle"
                        value={banner.bannerSubtitle}
                        onChange={(e) =>
                          setFieldValue(
                            `banner[${index}].bannerSubtitle`,
                            e.target.value
                          )
                        }
                      />

                      <InputField
                        name={`banner[${index}].bannerTitle`}
                        label="Title"
                        value={banner.bannerTitle}
                        onChange={(e) =>
                          setFieldValue(
                            `banner[${index}].bannerTitle`,
                            e.target.value
                          )
                        }
                      />
                      <InputField
                        name={`banner[${index}].bannerDescription`}
                        label="Description"
                        value={banner.bannerDescription}
                        multiline
                        rows={5}
                        onChange={(e) =>
                          setFieldValue(
                            `banner[${index}].bannerDescription`,
                            e.target.value
                          )
                        }
                      />
                      {values.banner.length > 1 && (
                        <IconButton
                          onClick={() =>
                            setFieldValue(
                              "banner",
                              values.banner.filter((_, i) => i !== index)
                            )
                          }
                          sx={{
                            position: "absolute",
                            top: 10,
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
                    onClick={() =>
                      setFieldValue("banner", [
                        ...values.banner,
                        {
                          bannerImage: "",
                          bannerTitle: "",
                          bannerDescription: "",
                        },
                      ])
                    }
                    sx={{
                      width: "95%",
                      mb: 2,
                      mx: 3,
                      color: "white",
                      borderColor: "#818181",
                      border: "1px solid #818181",
                      borderRadius: 0.5,
                      p: 2,
                    }}
                  >
                    + Add
                  </Button>
                </Grid>

                <Grid sx={{ p: 2 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-start",
                      alignItems: "center",
                      mb: 2,
                      px: 3,
                    }}
                  >
                    <Typography variant="h5">Clients</Typography>
                    <Button
                      onClick={() =>
                        setFieldValue("clients", [...values.clients, ""])
                      }
                      sx={{
                        color: "white",
                        borderColor: "#818181",
                        border: "1px solid #818181",
                        borderRadius: 0.4,
                        px: 2,
                        display: "flex",
                        alignItems: "center",
                        fontSize: "0.875rem",
                        ml: 2,
                      }}
                    >
                      + Add
                    </Button>
                  </Box>
                  <Grid container spacing={4}>
                    {values.clients.map((client, idx) => (
                      <Grid key={idx}>
                        <Card
                          sx={{
                            width: 250,
                            height: 200,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            position: "relative",
                            border: "2px dashed #818181",
                          }}
                        >
                          {client ? (
                            <>
                              <Image
                                src={
                                  typeof client === "string"
                                    ? getImageUrl(client)
                                    : URL.createObjectURL(client)
                                }
                                alt="client"
                                width={150}
                                height={150}
                                className="object-fit"
                              />
                              <Button
                                component="label"
                                size="small"
                                sx={{
                                  position: "absolute",
                                  bottom: -4,
                                  left: "50%",
                                  transform: "translateX(-50%)",

                                  color: "white",
                                  fontSize: "10px",
                                }}
                              >
                                Change
                                <input
                                  type="file"
                                  hidden
                                  accept="image/*"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      const updated = [...values.clients];
                                      updated[idx] = file;
                                      setFieldValue("clients", updated);
                                    }
                                  }}
                                />
                              </Button>
                            </>
                          ) : (
                            <Button
                              sx={{
                                color: "white",
                                border: "1px solid #818181",
                                px: 5,
                                py: 1,
                              }}
                              component="label"
                            >
                              +
                              <input
                                type="file"
                                hidden
                                accept="image/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    const updated = [...values.clients];
                                    updated[idx] = file;
                                    setFieldValue("clients", updated);
                                  }
                                }}
                              />
                            </Button>
                          )}
                          <IconButton
                            onClick={() =>
                              setFieldValue(
                                "clients",
                                values.clients.filter((_, i) => i !== idx)
                              )
                            }
                            sx={{
                              position: "absolute",
                              top: -8,
                              right: -8,
                              color: "white",
                            }}
                          >
                            <CloseIcon />
                          </IconButton>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>

                <Grid sx={{ p: 5 }}>
                  <Typography variant="h5" sx={{ mb: 2 }}>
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
                    rows={5}
                    value={values.about.aboutDescription}
                    onChange={(e) =>
                      setFieldValue("about.aboutDescription", e.target.value)
                    }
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
                    {values.about.aboutImage ? (
                      <Image
                        src={
                          typeof values.about.aboutImage === "string"
                            ? getImageUrl(values.about.aboutImage)
                            : URL.createObjectURL(values.about.aboutImage)
                        }
                        alt="about"
                        width={500}
                        height={450}
                        className="object-fit"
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
                  </Grid>
                </Grid>
              </Box>
              <Box sx={{ textAlign: "center", mt: 3 }}>
                <Button
                  type="submit"
                  sx={{ background: "#3F6DFF" }}
                  variant="contained"
                  disabled={isSubmitting}
                >
                  {isEdit ? "Update & Save" : "Save & Update"}
                </Button>
              </Box>
            </Form>
          )}
        </Formik>
      )}
    </Box>
  );
};

export default HomeForm;
