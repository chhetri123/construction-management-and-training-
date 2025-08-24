"use client";

import { useRouter, useParams } from "next/navigation";
import { CircularProgress, Box, Typography } from "@mui/material";
import NewsForm from "@/components/content-management/NewsForm";
import { useGetNewsById, usePostNews, useUpdateNews } from "@/hooks/useNews";
import { News } from "@/types/news.types";

const EditNewsPage = () => {
  const router = useRouter();
  const params = useParams();
  const { mutateAsync: createNews, isPending: isCreatePending } =
    usePostNews();

  const id = params.id as string;

  if (id === "add-new") {
    const handleSubmit = async (values: News) => {
      try {
        await createNews(values);
      } catch (error) {
        console.error("Error creating news:", error);
      }
    };

    return (
      <NewsForm
        onSubmit={handleSubmit}
        isEdit={false}
        isLoading={isCreatePending}
      />
    );
  }

  const { data: news, isLoading, isError } = useGetNewsById(id);

  const { mutateAsync: updateNews, isPending } = useUpdateNews();

  const handleSubmit = async (values: News) => {
    try {
      await updateNews({ id, data: values });
      router.push("/content-management/training/news");
    } catch (error) {
      console.error("Error updating news:", error);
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

  if (isError || !news) {
    return (
      <Box p={4}>
        <Typography color="error">Failed to load News data.</Typography>
      </Box>
    );
  }

  return (
    <NewsForm
      initialValues={news}
      onSubmit={handleSubmit}
      isEdit={true}
      isLoading={isPending}
    />
  );
};

export default EditNewsPage;
