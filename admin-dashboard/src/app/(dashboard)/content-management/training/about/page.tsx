"use client";
import AboutForm from "@/components/content-management/AboutForm";
import { useUpdateAboutData, useGetAboutData } from "@/hooks/useAbout";
import { AboutData } from "@/types/about.types";
import { Box, CircularProgress, Typography } from "@mui/material";

const AboutPage = () => {
  const { data: aboutData, isLoading: isLoadingData } = useGetAboutData();
  const { mutateAsync: updateAbout, isPending: isUpdating } =
    useUpdateAboutData();

  const handleSubmit = async (formData: AboutData) => {
    try {
      await updateAbout(formData);
    } catch (error) {
      console.error("Error updating about data:", error);
    }
  };

  if (isLoadingData) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "400px",
        }}
      >
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading about page data...</Typography>
      </Box>
    );
  }

  return (
    <AboutForm
      initialValues={aboutData}
      onSubmit={handleSubmit}
      isEdit={!!aboutData}
      isLoading={isUpdating}
    />
  );
};

export default AboutPage;
