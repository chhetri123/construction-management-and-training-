import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import { Career } from "@/types/career.types";
import SelectField from "../form/SelectField";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import TinyEditor from "@/components/ui/TinyEditor";
import InputField from "../form/InputField";

interface CareerFormProps {
  initialValues?: Career;
  onSubmit: (values: Career) => Promise<void> | void;
  isEdit?: boolean;
  isLoading?: boolean;
}

const CareerForm = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: CareerFormProps) => {
  const defaultValues = {
    title: "",
    description: "",
    work_field: "",
    job_requirements: "",
    salary_range: "",
    type: "",
    urgent: false,
    location: "",
    status: "",
    image: "",
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Job Title is required"),
    job_requirements: Yup.string().required("Job Requirements is required"),
    type: Yup.string().required("Job Type is required"),
    location: Yup.string().required("Location is required"),
    description: Yup.string().required("Description is required"),
    salary_range: Yup.string().required("Salary Range is required"),
    urgent: Yup.boolean().required("Urgent is required"),
    status: Yup.string().required("Status is required"),
    work_field: Yup.string().required("Work Field is required"),
  });

  const handleSubmit = async (
    values: Career,
    actions: FormikHelpers<Career>
  ) => {
    console.log(values);
    try {
      actions.setSubmitting(true);
      await onSubmit(values);
      actions.resetForm();
    } catch (error) {
      console.error("Error submitting about form:", error);
    } finally {
      actions.setSubmitting(false);
    }
  };

  return (
    <Box sx={{ p: 4, backgroundColor: "#0A111A" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 4 }}>
        <Typography variant="h4" fontWeight={600} mb={4}>
          {isEdit ? "Update Career" : "Add Career"}
        </Typography>
        <Box display="flex" alignItems="center">
          <Typography
            variant="body2"
            onClick={() => window.history.back()}
            sx={{ cursor: "pointer" }}
          >
            Dashboard
          </Typography>
          <KeyboardArrowRightIcon />
          <Typography color="text.secondary">Career</Typography>
        </Box>
      </Box>

      {!isLoading && (
        <Formik
          initialValues={initialValues || defaultValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting, errors, touched }) => (
            <Form>
              <Box sx={{ flex: 1, pr: 8 }}>
                <InputField
                  name="title"
                  label="Job Title"
                  value={values.title}
                  onChange={(e) => setFieldValue("title", e.target.value)}
                />

                <SelectField
                  label="Job Type"
                  value={values.type}
                  onChange={(e) => setFieldValue("type", e.target.value)}
                  error={Boolean(touched.type && errors.type)}
                  variant="outlined"
                  name="type"
                  options={[
                    { value: "full-time", label: "Full Time" },
                    { value: "part-time", label: "Part Time" },
                    { value: "contract", label: "Contract" },
                    { value: "temporary", label: "Temporary" },
                  ]}
                  sx={{ mb: 2 }}
                />
                <InputField
                  name="work_field"
                  label="Work Field"
                  value={values.work_field}
                  onChange={(e) => setFieldValue("work_field", e.target.value)}
                />

                <InputField
                  name="location"
                  label="Location"
                  value={values.location}
                  onChange={(e) => setFieldValue("location", e.target.value)}
                />

                <InputField
                  name="salary_range"
                  label="Salary Range"
                  value={values.salary_range}
                  onChange={(e) =>
                    setFieldValue("salary_range", e.target.value)
                  }
                  error={Boolean(touched.salary_range && errors.salary_range)}
                  helperText={touched.salary_range && errors.salary_range}
                  variant="outlined"
                  multiline
                  rows={2}
                />

                <InputField
                  name="description"
                  label="Description"
                  value={values.description}
                  onChange={(e) => setFieldValue("description", e.target.value)}
                  multiline
                  rows={4}
                />

                <TinyEditor
                  label="Job Requirement"
                  value={values.job_requirements}
                  onChange={(content) =>
                    setFieldValue("job_requirements", content)
                  }
                  error={Boolean(
                    touched.job_requirements && errors.job_requirements
                  )}
                  height={400}
                />
                <Grid container spacing={2}>
                  <Grid size={6}>
                    <SelectField
                      label="Status"
                      value={values.status}
                      name="status"
                      options={[
                        { value: "draft", label: "Draft" },
                        { value: "upcoming", label: "Upcoming" },
                        { value: "active", label: "Active" },
                      ]}
                      onChange={(e) => setFieldValue("status", e.target.value)}
                      error={Boolean(touched.status && errors.status)}
                      variant="outlined"
                    />
                  </Grid>
                  <Grid size={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        height: "100%",
                      }}
                    >
                      <Typography sx={{ mr: 2 }}>Urgent</Typography>
                      <Button
                        variant={values.urgent ? "contained" : "outlined"}
                        color={values.urgent ? "error" : "inherit"}
                        onClick={() => setFieldValue("urgent", !values.urgent)}
                        sx={{
                          minWidth: 80,
                          borderRadius: 5,
                          textTransform: "none",
                          fontWeight: 500,
                          backgroundColor: "#818181",
                        }}
                      >
                        {values.urgent ? "Yes" : "No"}
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
              <Box sx={{ textAlign: "center", mt: 1 }}>
                <Button
                  type="submit"
                  sx={{ background: "#3F6DFF" }}
                  variant="contained"
                  disabled={isSubmitting || isLoading}
                >
                  {isSubmitting || isLoading
                    ? isEdit
                      ? "Updating..."
                      : "Saving..."
                    : isEdit
                    ? "Update"
                    : "Save"}
                </Button>
              </Box>
            </Form>
          )}
        </Formik>
      )}
    </Box>
  );
};

export default CareerForm;
