"use client";

import { Box, CircularProgress, Typography } from "@mui/material";
import { useGetFAQ, usePostFAQ } from "@/hooks/useFAQ";
import { FAQ } from "@/types/faq.types";
import FAQForm from "@/components/content-management/FAQForm";

const FAQPage = () => {
  const { data: faq, isLoading, isError } = useGetFAQ();
  const { mutateAsync: updateFAQ, isPending } = usePostFAQ();

  const handleSubmit = async (values: FAQ) => {
    await updateFAQ(values);
  };

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="400px"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box p={4}>
        <Typography color="error">Failed to load FAQ data.</Typography>
      </Box>
    );
  }

  return (
    <FAQForm
      initialValues={faq}
      onSubmit={handleSubmit}
      isEdit={true}
      isLoading={isPending}
    />
  );
};

export default FAQPage;
