"use client";

import ConstructionAboutForm from "@/components/content-management/ConstructionAbout";
import { useGetConstructionAboutData, useUpdateConstructionAboutData } from "@/hooks/useConstructionAbout";
import { ConstructionAboutData } from "@/types/construction-about.types";
import { Box, CircularProgress, Typography } from "@mui/material";


const Who=()=>{
      const { data: aboutData, isLoading: isLoadingData } = useGetConstructionAboutData();
  const { mutateAsync: updateAbout, isPending: isUpdating } =
    useUpdateConstructionAboutData();

  const handleSubmit = async (formData: ConstructionAboutData) => {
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

    return(<ConstructionAboutForm  initialValues={aboutData}
      onSubmit={handleSubmit}
      isEdit={!!aboutData}
      isLoading={isUpdating}/>)
}

export default Who