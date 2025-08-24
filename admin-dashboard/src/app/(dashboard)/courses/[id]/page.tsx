"use client";

import CourseForm from "@/components/courses/CourseForm";
import { useParams, useRouter } from "next/navigation";
import { Course, CourseCreateData } from "@/types/course.types";
import {
  useCourseById,
  useCreateCourse,
  useUpdateCourse,
} from "@/hooks/useCourses";

const CoursePage = () => {
  const { id } = useParams();
  const router = useRouter();

  const createCourse = useCreateCourse();
  const editCourse = useUpdateCourse();

  let course: Course | null = null;
  if (id !== "add-new") {
    const { data: courseData } = useCourseById(id as string);
    course = courseData?.data.course as Course;
  }
  const handleSubmit = async (values: CourseCreateData) => {
    if (id === "add-new") {
      try {
        await createCourse.mutateAsync(values);
        return router.push("/courses");
      } catch (error) {
        console.error("Failed to create course:", error);
        return;
      }
    }
    try {
      await editCourse.mutateAsync({ id: id as string, data: values });
      return router.push("/courses");
    } catch (error) {
      console.error("Failed to update course:", error);
      return;
    }
  };

  if (id === "add-new") {
    return (
      <CourseForm
        onSubmit={handleSubmit}
        isEdit={false}
        isLoading={createCourse.isPending}
      />
    );
  }
  return (
    <CourseForm
      onSubmit={handleSubmit}
      isEdit={true}
      initialValues={{
        title: course?.title,
        description: course?.description,
        code: course?.code,
        overview: course?.overview,
        duration: course?.duration,
        price: course?.price,
        language: Array.isArray(course?.language)
          ? course.language
          : course?.language
          ? [course.language]
          : [],
        isCertificateProvided: course?.isCertificateProvided,
        benefits: course?.benefits,
        syllabus: course?.syllabus,
        thumbnail_img: course?.thumbnail_img,
      }}
      isLoading={editCourse.isPending}
    />
  );
};

export default CoursePage;
