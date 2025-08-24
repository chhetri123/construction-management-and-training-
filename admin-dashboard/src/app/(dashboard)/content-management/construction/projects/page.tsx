"use client";

import ConstructionProject from "@/components/content-management/constructionProject";
import { useGetConstructionProjectData, useUpdateConstructionProjectData } from "@/hooks/useConstructionProject";
import { ConstructionProjectData } from "@/types/construction-project.types";
import { Box, CircularProgress, Typography } from "@mui/material";

 const Project=()=>{
    const { data: offerData, isLoading: isLoadingData } = useGetConstructionProjectData();
  const { mutateAsync: updateAbout, isPending: isUpdating } =
    useUpdateConstructionProjectData();

  const handleSubmit = async (formData: ConstructionProjectData) => {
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

    return(<ConstructionProject initialValues={offerData}
      onSubmit={handleSubmit}
      isEdit={!!offerData}
      isLoading={isUpdating}/>)
}

export default Project