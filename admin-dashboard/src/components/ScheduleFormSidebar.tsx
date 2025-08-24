import React from "react";
import {
  Box,
  Typography,
  Drawer,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import Button from "@/components/ui/Button";
import { Close } from "@mui/icons-material";
import { Formik, Form, Field, FormikHelpers } from "formik";
import * as Yup from "yup";

import English from "@/assets/english.png";
import Chinese from "@/assets/chinese.png";
import Image from "next/image";

import InputField from "./form/InputField";
import SelectField from "./form/SelectField";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { useTutors } from "@/hooks/useUsers";
import { useCreateSchedule, useUpdateSchedule } from "@/hooks/useSchedules";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";

interface ScheduleFormSidebarProps {
  open: boolean;
  onClose: () => void;
  initialData?: ScheduleFormValues;
  isEdit: boolean;
}

interface ScheduleFormValues {
  language: string;
  startDate: Date | null;
  endDate: Date | null;
  time: string;
  tutorId: string;
  capacity: string;
  scheduleId: string;
}

const ScheduleSchema = Yup.object().shape({
  language: Yup.string().required("Language is required"),
  startDate: Yup.date()
    .required("Start date is required")
    .min(new Date(), "Start date cannot be in the past"),
  endDate: Yup.date()
    .required("End date is required")
    .min(Yup.ref("startDate"), "End date must be after start date"),
  time: Yup.string().required("Time is required"),
  tutorId: Yup.string().required("Tutor assignment is required"),
  capacity: Yup.number()
    .typeError("Capacity must be a number")
    .required("Capacity is required")
    .positive("Capacity must be positive")
    .integer("Capacity must be an integer"),
});

export const ScheduleFormSidebar = ({
  open,
  onClose,
  initialData,
  isEdit,
}: ScheduleFormSidebarProps) => {
  const { id: courseId } = useParams();
  const { data: tutorsData } = useTutors();
  const createSchedule = useCreateSchedule();

  const updateSchedule = useUpdateSchedule();
  const router = useRouter();
  const initialValues: ScheduleFormValues = {
    language: initialData?.language || "",
    startDate: initialData?.startDate || null,
    endDate: initialData?.endDate || null,
    time: initialData?.time || "",
    tutorId: initialData?.tutorId || "",
    capacity: initialData?.capacity || "",
    scheduleId: initialData?.scheduleId || "",
  };

  const handleSubmit = async (
    values: ScheduleFormValues,
    { setSubmitting }: FormikHelpers<ScheduleFormValues>
  ) => {
    if (isEdit) {
      await updateSchedule.mutateAsync({
        id: initialData?.scheduleId as string,
        data: {
          start_date: values.startDate as Date,
          end_date: values.endDate as Date,
          time: values.time,
          capacity: parseInt(values.capacity),
          language: values.language.toLowerCase(),
          tutor: values.tutorId,
        },
      });

      router.refresh();
      onClose();
    } else {
      try {
        await createSchedule.mutateAsync({
          course: courseId as string,
          start_date: values.startDate as Date,
          end_date: values.endDate as Date,
          time: values.time,
          capacity: parseInt(values.capacity),
          language: values.language.toLowerCase(),
          tutor: values.tutorId,
        });
        router.refresh();
        onClose();
      } catch (error) {
        console.error("Failed to create schedule:", error);
      } finally {
        setSubmitting(false);
      }
    }
  };

  const tutorOptions =
    tutorsData?.data.results.map((tutor: any) => ({
      value: tutor._id,
      label: `${tutor.first_name} ${tutor.last_name}`,
    })) || [];

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: "400px",
          backgroundColor: "#0F1A2A",
          color: "white",
          p: 3,
          zIndex: 1000,
        },
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h5" component="h2">
            {isEdit ? "Edit Schedule" : "Add Schedule"}
          </Typography>
          <IconButton onClick={onClose} sx={{ color: "white" }}>
            <Close />
          </IconButton>
        </Box>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <Formik
            initialValues={initialValues}
            validationSchema={ScheduleSchema}
            enableReinitialize
            onSubmit={handleSubmit}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              setFieldValue,
              isSubmitting,
            }) => (
              <Form
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                  flex: 1,
                }}
              >
                {/* Language Selection */}
                <Box>
                  <Typography variant="subtitle1" sx={{ mb: 1 }}>
                    Select Language
                  </Typography>
                  <ToggleButtonGroup
                    value={values.language}
                    exclusive
                    onChange={(e, newValue) => {
                      if (newValue) setFieldValue("language", newValue);
                    }}
                    aria-label="language selection"
                    sx={{
                      width: "100%",
                      gap: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      "& .MuiToggleButton-root": {
                        border: "1px solid rgba(255,255,255,0.2)",
                        color: "white",
                        flex: 1,
                        borderRadius: 1,
                        "&.Mui-selected": {
                          backgroundColor: "primary.main",
                          color: "white",
                        },
                      },
                    }}
                  >
                    <ToggleButton value="english" aria-label="English">
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Image
                          src={English}
                          alt="UK flag"
                          width={24}
                          height={24}
                        />
                        English
                      </Box>
                    </ToggleButton>
                    <ToggleButton value="chinese" aria-label="Chinese">
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Image
                          src={Chinese}
                          alt="China flag"
                          width={24}
                          height={24}
                        />
                        Chinese
                      </Box>
                    </ToggleButton>
                  </ToggleButtonGroup>
                  {errors.language && touched.language && (
                    <Typography color="error" variant="caption" sx={{ mt: 1 }}>
                      {errors.language}
                    </Typography>
                  )}
                </Box>

                {/* Class Duration - Date Range Picker */}
                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle1" sx={{ mb: 3 }}>
                    Class Duration
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      gap: 2,
                      alignItems: "center",
                      justifyContent: "center",
                      flexDirection: "row",
                    }}
                  >
                    <DatePicker
                      label="Start Date"
                      value={values.startDate}
                      onChange={(newValue) => {
                        setFieldValue("startDate", newValue);
                      }}
                      slotProps={{
                        textField: {
                          error: !!(errors.startDate && touched.startDate),
                          fullWidth: true,
                        },
                        calendarHeader: {
                          sx: {
                            "& .MuiIconButton-root": {
                              color: "white",
                            },
                          },
                        },
                        openPickerButton: {
                          sx: {
                            color: "text.secondary",
                          },
                        },
                      }}
                      sx={{
                        backgroundColor: "background.paper",
                        borderRadius: "5px",
                      }}
                    />
                    <DatePicker
                      label="End Date"
                      value={values.endDate}
                      onChange={(newValue) => {
                        setFieldValue("endDate", newValue);
                      }}
                      sx={{
                        backgroundColor: "background.paper",
                        borderRadius: "5px",
                      }}
                      slotProps={{
                        textField: {
                          error: !!(errors.endDate && touched.endDate),
                          fullWidth: true,
                        },
                        calendarHeader: {
                          sx: {
                            "& .MuiIconButton-root": {
                              color: "white",
                            },
                          },
                        },
                        openPickerButton: {
                          sx: {
                            color: "text.secondary",
                          },
                        },
                      }}
                    />
                  </Box>
                </Box>

                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle1" sx={{ mb: 2 }}>
                    Time
                  </Typography>
                  <InputField
                    fullWidth
                    label="Select Time"
                    name="time"
                    type="time"
                    value={values.time}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={!!(errors.time && touched.time)}
                  />
                </Box>

                <Box>
                  <Typography variant="subtitle1" sx={{ mb: 2 }}>
                    Assign Tutor
                  </Typography>
                  <SelectField
                    fullWidth
                    label="Assign Tutor"
                    name="tutorId"
                    value={values.tutorId}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={!!(errors.tutorId && touched.tutorId)}
                    options={tutorOptions}
                  />
                </Box>

                {/* Class Capacity */}
                <Box>
                  <Typography variant="subtitle1" sx={{ mb: 2 }}>
                    Class Capacity
                  </Typography>
                  <InputField
                    fullWidth
                    label="Class Capacity"
                    name="capacity"
                    type="number"
                    value={values.capacity}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={!!(errors.capacity && touched.capacity)}
                    sx={{
                      "& .MuiInputBase-input": {
                        mozAppearance: "textfield",
                      },
                    }}
                  />
                </Box>

                <Box sx={{ flex: 1 }} />

                {/* Actions */}
                <Box sx={{ display: "flex", gap: 2, mt: 4 }}>
                  <Button
                    type="submit"
                    variant="primary"
                    color="primary"
                    fullWidth
                    disabled={isSubmitting || createSchedule.isPending}
                    sx={{
                      padding: "10px 3px",
                      borderRadius: "10px",
                    }}
                  >
                    {isSubmitting || createSchedule.isPending
                      ? "Submitting..."
                      : isEdit
                      ? "Update"
                      : "Publish"}
                  </Button>
                  <Button
                    type="button"
                    variant="outlined"
                    fullWidth
                    onClick={() => onClose()}
                  >
                    Cancel
                  </Button>
                </Box>
              </Form>
            )}
          </Formik>
        </LocalizationProvider>
      </Box>
    </Drawer>
  );
};
