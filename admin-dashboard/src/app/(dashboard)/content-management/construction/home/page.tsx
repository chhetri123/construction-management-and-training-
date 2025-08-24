"use client";

import ConstructionHome from "@/components/content-management/ConstructionHome";
import { useGetConstructionHome, useUpdateConstructionHome } from "@/hooks/useConstructionHome";
import { ConstructionHomeData } from "@/types/construction-home.types";
import { Box, CircularProgress, Typography } from "@mui/material";

const HomePage=()=>{
      const { data: homeData, isLoading: isLoadingData } = useGetConstructionHome();
        const { mutateAsync: updateHome, isPending: isUpdating } =
          useUpdateConstructionHome();
      

const handleSubmit = async (formData: ConstructionHomeData) => {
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

    return(<ConstructionHome initialValues={homeData} onSubmit={handleSubmit}
      isEdit={!!homeData}
      isLoading={isUpdating}/>)
}

export default  HomePage