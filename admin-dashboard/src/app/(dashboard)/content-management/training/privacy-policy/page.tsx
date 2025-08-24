"use client";

import { Box, CircularProgress, Typography } from "@mui/material";
import { useGetPolicies, usePostPolicies } from "@/hooks/usePolicies";
import { Policies } from "@/types/policies.types";
import PoliciesForm from "@/components/content-management/PoliciesForm";

const PoliciesPage = () => {
  const { data: policies, isLoading, isError } = useGetPolicies();
  const { mutateAsync: updatePolicies, isPending } = usePostPolicies();

  const handleSubmit = async (values: Policies) => {
    await updatePolicies(values);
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
        <Typography color="error">Failed to load policies.</Typography>
      </Box>
    );
  }

  return (
    <PoliciesForm
      initialValues={policies}
      onSubmit={handleSubmit}
      isEdit={true}
      isLoading={isPending}
    />
  );
};

export default PoliciesPage;
