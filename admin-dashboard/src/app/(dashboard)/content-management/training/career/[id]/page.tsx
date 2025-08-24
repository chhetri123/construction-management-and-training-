"use client";
import CareerForm from "@/components/content-management/CareerForm";
import {
  useCareerById,
  usePostCareer,
  useUpdateCareer,
} from "@/hooks/useCareer";
import { Career } from "@/types/career.types";
import { CircularProgress } from "@mui/material";
import { useParams, useRouter } from "next/navigation";

const CareerPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const { mutateAsync: updateCareer } = useUpdateCareer();

  const handleEdit = async (values: Career) => {
    await updateCareer({ ...values, _id: id as string });
    router.push("/content-management/training/career");
  };

  const { mutateAsync: createCareer } = usePostCareer();

  const handleSubmit = async (values: Career) => {
    await createCareer(values);
    router.push("/content-management/training/career");
  };
  if (id === "add-new") {
    return <CareerForm onSubmit={handleSubmit} isEdit={false} />;
  }
  const { data: career, isLoading, isError } = useCareerById(id as string);

  if (isLoading || !career?.data) {
    return <CircularProgress />;
  }
  if (isError) {
    return router.push("/content-management/career");
  }

  return (
    <CareerForm
      onSubmit={handleEdit}
      isEdit={true}
      initialValues={career?.data as unknown as Career}
    />
  );
};

export default CareerPage;
