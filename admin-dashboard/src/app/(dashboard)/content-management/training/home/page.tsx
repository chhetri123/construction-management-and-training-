"use client";
import HomeForm from "@/components/content-management/HomeForm";
import { useUpdateHomeData, useHomeData } from "@/hooks/useHome";
import { Box, CircularProgress, Typography } from "@mui/material";

const ContentManagementHomePage = () => {
  const { data: homeData, isLoading: isLoadingData } = useHomeData();
  const { mutateAsync: updateHome, isPending: isUpdating } =
    useUpdateHomeData();

  const handleSubmit = async (formData: FormData) => {
    try {
      await updateHome(formData);
    } catch (error) {
      console.error("Error updating home data:", error);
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
        <Typography sx={{ ml: 2 }}>Loading home page data...</Typography>
      </Box>
    );
  }

  return (
    <HomeForm
      initialValues={homeData}
      onSubmit={handleSubmit}
      isEdit={!!homeData}
      isLoading={isUpdating}
    />
  );
};

export default ContentManagementHomePage;
