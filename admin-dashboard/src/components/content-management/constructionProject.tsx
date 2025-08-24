"use client";
import {
  Box,
  Button,
  Typography,
  Paper,
  IconButton,
  Grid,
  TextField,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import Image from "next/image";
import Upload from "../../assets/upload.svg";
import { Formik, Form, FormikHelpers, FieldArray } from "formik";
import * as Yup from "yup";
import InputField from "../form/InputField";
import { getImageUrl } from "@/lib/utils";
import { ConstructionProjectData } from "@/types/construction-project.types";
import { constructionOfferService } from "@/service/constructionOffer.service";
import { constructionProjectService } from "@/service/constructionProject.service";
import SelectField from "../form/SelectField";

interface ConstructionProjectProps {
  initialValues?: ConstructionProjectData | null;
  onSubmit: (formData: ConstructionProjectData) => Promise<void>;
  isEdit?: boolean;
  isLoading?: boolean;
}

const ConstructionProject = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: ConstructionProjectProps) => {
  const defaultValues: ConstructionProjectData = {
    title: "",
    banners: [
      {
        image_name: "",
        project_image: null,
        tag: [],
      },
    ],
  };

  const validationSchema = Yup.object({
    title: Yup.string().required(" Title is required"),
    banners: Yup.array().of(
      Yup.object({
        image_name: Yup.string().required("Image name is required"),
        project_image: Yup.mixed().required("Project image is required"),
        tag: Yup.array()
          .of(Yup.string().required("Each tag must be a string"))
          .min(1, "At least one tag is required")
          .required("Tags are required"),
      })
    ),
  });

  const tagOptions = [
    { value: "commercial", label: "Commercial" },
    { value: "new", label: "New" },
  ];
  const handleSubmit = async (
    values: ConstructionProjectData,
    actions: FormikHelpers<ConstructionProjectData>
  ) => {
    try {
      actions.setSubmitting(true);

      const dataToSubmit = { ...values };

      for (let i = 0; i < dataToSubmit.banners.length; i++) {
        if (dataToSubmit.banners[i].project_image instanceof File) {
          const bannerImageUrl = await constructionProjectService.uploadFile(
            dataToSubmit.banners[i].project_image as File,
            "constructionProject_image"
          );
          dataToSubmit.banners[i].project_image = bannerImageUrl;
        }
      }

      const submittedData = {
        title: dataToSubmit.title,
        banners: dataToSubmit.banners,
      };

      await onSubmit(submittedData);
      actions.resetForm({ values: initialValues || defaultValues });
    } catch (err) {
      console.error("Upload error:", err);
      console.error("Failed to save Project page data. Please try again.");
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
          {isEdit
            ? "Edit Construction Project Page "
            : "Add Construction Project Page"}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" onClick={() => window.history.back()}>
            Dashboard
          </Typography>
          <KeyboardArrowRightIcon />
          <Typography color="text.secondary">Construction Project</Typography>
        </Box>
      </Box>

      <Formik
        enableReinitialize
        initialValues={initialValues || defaultValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue, isSubmitting }) => (
          <Form style={{ display: "flex", justifyContent: "space-between" }}>
            <Box sx={{ flex: 1, pr: 12 }}>
              <Typography variant="h5" mb={2} gutterBottom>
                Project Page Construction
              </Typography>

              <InputField
                label="Title"
                name="title"
                value={values.title}
                onChange={(e) => setFieldValue("title", e.target.value)}
              />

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
                          name={`banners[${index}].image_name`}
                          label="Image Name"
                          value={banner.image_name}
                          onChange={(e) =>
                            setFieldValue(
                              `banners[${index}].image_name`,
                              e.target.value
                            )
                          }
                        />
                        <TextField
                          fullWidth
                          label="Tags"
                          name={`banners[${index}].tag`}
                          value={
                            Array.isArray(values.banners[index].tag)
                              ? values.banners[index].tag.join(", ")
                              : values.banners[index].tag
                          }
                          onChange={(e) => {
                            const inputValue = e.target.value;
                            setFieldValue(`banners[${index}].tag`, inputValue);
                          }}
                          onBlur={(e) => {
                            const inputValue = e.target.value;
                            const parsedTags = inputValue
                              .split(",")
                              .map((tag) => tag.trim())
                              .filter((tag) => tag !== "");
                            setFieldValue(`banners[${index}].tag`, parsedTags);
                          }}
                           sx={{
          ".MuiInputBase-root": {
            borderRadius: "10px",
            backgroundColor: "background.paper",
          },
          ".MuiInputLabel-root": {
            color: "text.secondary",
          },
          "& .MuiInputBase-input": {
            "&:-webkit-autofill": {
              WebkitBoxShadow: "0 0 0 100px #121B24 inset !important",
              WebkitTextFillColor: "#fff !important",
              caretColor: "#fff",
            },
            "&:-webkit-autofill:hover": {
              WebkitBoxShadow: "0 0 0 100px #121B24 inset !important",
            },
            "&:-webkit-autofill:focus": {
              WebkitBoxShadow: "0 0 0 100px #121B24 inset !important",
            },
            "&:-webkit-autofill:active": {
              WebkitBoxShadow: "0 0 0 100px #121B24 inset !important",
            },
          },

          "& .MuiInputAdornment-root .MuiSvgIcon-root": {
            color: "text.secondary",
          },
          "& .MuiSvgIcon-root": {
            color: "text.secondary",
          },

         
        }}
                        />

                        <Box
                          sx={{
                            border: "2px dashed #818181",
                            borderRadius: 1,
                            p: 3,
                            mb: 2,
                            mt:3,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                            minHeight: 250,
                          }}
                        >
                          {banner.project_image ? (
                            <Image
                              src={
                                typeof banner.project_image === "string"
                                  ? getImageUrl(banner.project_image)
                                  : URL.createObjectURL(banner.project_image)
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
                                    `banners[${index}].project_image`,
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
                              top: 0,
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
                          image_name: "",
                          project_image: null,
                          tag: [],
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

export default ConstructionProject;
