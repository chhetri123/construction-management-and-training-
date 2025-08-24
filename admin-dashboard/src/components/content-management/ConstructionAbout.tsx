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
import { ConstructionAboutData } from "@/types/construction-about.types";
import { title } from "process";

interface constuctionAboutFormProps {
  initialValues?: ConstructionAboutData | null;
  onSubmit: (formData: ConstructionAboutData) => Promise<void>;
  isEdit?: boolean;
  isLoading?: boolean;
}

const ConstructionAboutForm = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: constuctionAboutFormProps) => {
  const defaultValues: ConstructionAboutData = {
title:"",
vision:"",
mission:""
  };

  const validationSchema = Yup.object({
title:Yup.string().required("Title is required"),
vision:Yup.string().required("Vision is required"),
mission:Yup.string().required("Mission is required"),

  });

  const handleSubmit = async (
    values: ConstructionAboutData,
    actions: FormikHelpers<ConstructionAboutData>
  ) => {
    try {
      actions.setSubmitting(true);
   
      await onSubmit(values);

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
            console.log("FORM Submitted", values);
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
           
              <InputField
                    name="title"
                    label="Title"
                    multiline
                    rows={2}
                    value={values.title}
                    onChange={(e) =>
                      setFieldValue(
                        "title",
                        e.target.value
                      )
                    }
                  />

                <Grid sx={{ px: 2 }}>
                  <Typography variant="h5" sx={{ mb: 2, mt: 4 }}>
                    Our Mission
                  </Typography>
                  <InputField
                    name="mission"
                    label="Mission"
                    multiline
                    rows={5}
                    value={values.mission}
                    onChange={(e) =>
                      setFieldValue(
                        "mission",
                        e.target.value
                      )
                    }
                  />

                  <Typography variant="h5" sx={{ mb: 2, mt: 4 }}>
                    Our Vision
                  </Typography>
                  <InputField
                    name="vision"
                    label="Vision"
                    multiline
                    rows={5}
                    value={values.vision}
                    onChange={(e) =>
                      setFieldValue("vision", e.target.value)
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

export default ConstructionAboutForm;
