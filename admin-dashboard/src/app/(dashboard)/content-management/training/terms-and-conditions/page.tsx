"use client";

import { Box, CircularProgress, Typography } from "@mui/material";
import { useGetTerms, usePostTerms } from "@/hooks/useTerms";
import { Terms } from "@/types/terms.types";
import TermsForm from "@/components/content-management/TermsForm";

const TermsAndConditionsPage = () => {
  const { data: terms, isLoading, isError } = useGetTerms();
  const { mutateAsync: updateTerms, isPending } = usePostTerms();

  const handleSubmit = async (values: Terms) => {
    await updateTerms(values);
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
        <Typography color="error">
          Failed to load terms and conditions.
        </Typography>
      </Box>
    );
  }

  return (
    <TermsForm
      initialValues={terms}
      onSubmit={handleSubmit}
      isEdit={true}
      isLoading={isPending}
    />
  );
};

export default TermsAndConditionsPage;
