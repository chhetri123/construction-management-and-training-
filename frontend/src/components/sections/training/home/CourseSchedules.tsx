"use client";

import Title from "@/components/ui/Title";
import { courseData } from "@/constraint/courseData";
import CourseCard from "@/components/ui/CourseCard";
import { useCourses } from "@/hooks/useCourses";
import { Loader2 } from "lucide-react";

const CourseSchedules = () => {
  const { useGetCourses } = useCourses();
  const {
    data: courses,
    isLoading,
    isError,
  } = useGetCourses({
    sortBy: "createdAt",
    limit: 6,
  });
  const coursesData = courses?.pages[0]?.data?.courses;
  return (
    <section className="w-full course_schedules_gradient min-h-fit">
      <div className="section-width py-8 md:py-20 flex flex-col gap-7">
        <Title title="Course Schedules" />

        <div className="flex flex-col md:flex-row gap-5 xl:gap-36">
          <div className="flex-1 flex flex-col gap-2 max-w-lg">
            <h2 className="text-secondary heading-text xl:text-[2.45rem] font-extrabold uppercase !leading-none">
              PLAN YOUR LEARNING,
            </h2>
            <h3 className="text-black heading-text xl:text-[2.45rem] font-extrabold uppercase !leading-slug">
              SHAPE YOUR FUTURE
            </h3>
          </div>

          <div className="flex-1 flex flex-col gap-2 max-w-lg justify-start items-center">
            <p className="paragraph-text leading-normal xl:!leading-8">
              Stay ahead with a well-structured schedule that aligns with your
              goals. Explore our courses and take the next step in your journey.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8 md:px-9">
          {isLoading && (
            <div className="flex justify-center items-center">
              <Loader2 className="w-10 h-10 animate-spin" />
            </div>
          )}

          {isError && (
            <div className="flex justify-center items-center">
              <p>Error loading courses</p>
            </div>
          )}

          {coursesData?.map((course, index) => (
            <CourseCard
              key={index}
              thumbnail_img={course.thumbnail_img}
              title={course.title}
              slug={course.slug}
              lession={course.syllabus.length}
              duration={course.duration}
              price={course.price}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseSchedules;
