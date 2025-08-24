"use client";

import { useEffect, useRef } from "react";
import CourseHero from "@/components/sections/training/course/CourseHero";
import CourseCard from "@/components/ui/CourseCard";

import { useCourses } from "@/hooks/useCourses";
import Loading from "@/components/ui/Loading";

export default function Courses() {
  const { useGetCourses } = useCourses();
  const {
    data,
    isLoading,
    isError,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useGetCourses();

  const observerTarget = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const allCourses = data?.pages.flatMap((page) => page.data.courses) ?? [];

  return (
    <>
      <CourseHero />
      <section className="bg-white">
        <div className="section-width py-10">
          {isLoading && <Loading />}
          {isError && <div>Error loading courses</div>}
          {allCourses.length > 0 && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:px-9">
                {allCourses.map((course, index) => (
                  <CourseCard
                    key={course._id + index}
                    thumbnail_img={course.thumbnail_img}
                    title={course.title}
                    lession={course.syllabus.length}
                    duration={course.duration}
                    slug={course.slug}
                    price={course.price}
                  />
                ))}
              </div>
              <div
                ref={observerTarget}
                className="w-full h-10 flex items-center justify-center mt-8"
              >
                {isFetchingNextPage && <Loading />}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
