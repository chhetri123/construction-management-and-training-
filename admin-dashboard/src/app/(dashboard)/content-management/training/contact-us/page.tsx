"use client";

import ContactForm from "@/components/content-management/ContactUsForm";
import { useGetContactUs, usePostContactUs } from "@/hooks/useContactUs";
import { ContactUsData } from "@/types/contact-us.types";
import { Box, Typography } from "@mui/material";

const ContactPage = () => {
  const { data: contactData, isLoading, isError } = useGetContactUs();
  const { mutateAsync: updateContactUs, isPending } = usePostContactUs();
  const handleSubmit = async (values: ContactUsData) => {
    await updateContactUs(values);
  };

  if (isError) {
    return (
      <Box p={4}>
        <Typography color="error">Failed to load Contact Us data.</Typography>
      </Box>
    );
  }

  return (
    <ContactForm
      initialValues={contactData}
      onSubmit={handleSubmit}
      isEdit={true}
      isLoading={isPending}
    />
  );
};

export default ContactPage;
