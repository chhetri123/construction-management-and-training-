"use client";

import ConstructionOffer from "@/components/content-management/constructionOffer";
import { useGetConstructionOfferData, useUpdateConstructionOfferData } from "@/hooks/useConstructionOffer";
import { ConstructionOfferData } from "@/types/construction-offer.types";
import { Box, CircularProgress, Typography } from "@mui/material";

const Offer=()=>{
  const { data: offerData, isLoading: isLoadingData } = useGetConstructionOfferData();
  const { mutateAsync: updateOffer, isPending: isUpdating } =
    useUpdateConstructionOfferData();

  const handleSubmit = async (formData: ConstructionOfferData) => {
    try {
      await updateOffer(formData);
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



    return(<ConstructionOffer  initialValues={offerData}
      onSubmit={handleSubmit}
      isEdit={!!offerData}
      isLoading={isUpdating}/>)
}

export default Offer