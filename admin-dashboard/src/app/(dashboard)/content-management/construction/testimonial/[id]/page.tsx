"use client";

import TestimonialForm from "@/components/content-management/TestimonialForm";
import { useRouter, useParams } from "next/navigation";
import { CircularProgress, Box, Typography } from "@mui/material";
import ConstructionTestimonial from "@/components/content-management/constructionTestimonial";
import { useGetConstructionTestimonialById, usePostConstructionTestimonials, useUpdateConstructionTestimonials } from "@/hooks/useConstructionTestimonial";
import { ConstructionTestimonialData } from "@/types/construction-testimonial.types";

const EditTestimonialPage = () => {
  const router = useRouter();
  const params = useParams();
  const { mutateAsync: createTestimonial, isPending: isCreatePending } =
    usePostConstructionTestimonials();

  const id = params.id as string;

  if (id === "add-new") {
    const handleSubmit = async (values: ConstructionTestimonialData) => {
      try {
        await createTestimonial(values);
        router.push("/content-management/construction/testimonial");
      } catch (error) {
        console.error("Error creating testimonial:", error);
      }
    };

    return (
      <TestimonialForm
        onSubmit={handleSubmit}
        isEdit={false}
        isLoading={isCreatePending}
      />
    );
  }

  const { data: testimonial, isLoading, isError } = useGetConstructionTestimonialById(id);

  const { mutateAsync: updateTestimonial, isPending } = useUpdateConstructionTestimonials();

  const handleSubmit = async (values: ConstructionTestimonialData) => {
    try {
      await updateTestimonial({ id, data: values });
      router.push("/content-management/construction/testimonial");
    } catch (error) {
      console.error("Error updating testimonial:", error);
    }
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

  if (isError || !testimonial) {
    return (
      <Box p={4}>
        <Typography color="error">Failed to load testimonial data.</Typography>
      </Box>
    );
  }

  return (
    <ConstructionTestimonial
      initialValues={testimonial}
      onSubmit={handleSubmit}
      isEdit={true}
      isLoading={isPending}
    />
  );
};

export default EditTestimonialPage;
