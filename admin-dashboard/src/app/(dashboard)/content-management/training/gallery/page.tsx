"use client";
import Gallery from "@/components/content-management/GalleryForm";
import { useUpdateGalleryData, useGetGalleryData } from "@/hooks/useGallery";
import { GalleryForm } from "@/types/gallery.types";
import { Box, CircularProgress, Typography } from "@mui/material";

const GalleryPage = () => {
  const { data: galleryData, isLoading: isLoadingData } = useGetGalleryData();
  const { mutateAsync: updateGallery, isPending: isUpdating } =
    useUpdateGalleryData();

  const handleSubmit = async (values: GalleryForm) => {
    try {
      await updateGallery(values);
    } catch (error) {
      console.error("Error updating gallery data:", error);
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
        <Typography sx={{ ml: 2 }}>Loading gallery data...</Typography>
      </Box>
    );
  }

  return (
    <Gallery
      initialValues={galleryData}
      onSubmit={handleSubmit}
      isEdit={!!galleryData}
      isLoading={isUpdating}
    />
  );
};

export default GalleryPage;
