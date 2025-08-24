"use client";

import TestimonialForm from "@/components/content-management/TestimonialForm";
import {
  useGetTestimonialById,
  usePostTestimonials,
  useUpdateTestimonials,
} from "@/hooks/useTestimonial";
import { Testimonial } from "@/types/testimonials.types";
import { useRouter, useParams } from "next/navigation";
import { CircularProgress, Box, Typography } from "@mui/material";

const EditTestimonialPage = () => {
  const router = useRouter();
  const params = useParams();
  const { mutateAsync: createTestimonial, isPending: isCreatePending } =
    usePostTestimonials();

  const id = params.id as string;

  if (id === "add-new") {
    const handleSubmit = async (values: Testimonial) => {
      try {
        await createTestimonial(values);
        router.push("/content-management/training/testimonial");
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

  const { data: testimonial, isLoading, isError } = useGetTestimonialById(id);

  const { mutateAsync: updateTestimonial, isPending } = useUpdateTestimonials();

  const handleSubmit = async (values: Testimonial) => {
    try {
      await updateTestimonial({ id, data: values });
      router.push("/content-management/training/testimonial");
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
    <TestimonialForm
      initialValues={testimonial}
      onSubmit={handleSubmit}
      isEdit={true}
      isLoading={isPending}
    />
  );
};

export default EditTestimonialPage;
