"use client";

import Image from "next/image";
import { LessonIcon, ClockIcon } from "@/assets/icons";
import { useUser } from "@/hooks/useUser";
import { getImageUrl } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

const EnrolledCoursesPage = () => {
  const { useGetEnrolledCourses } = useUser();
  const { data: enrolledCourses, isLoading } = useGetEnrolledCourses();
  const router = useRouter();

  const enrolledCoursesData = enrolledCourses?.data.enrolledCourses;

  return (
    <div className="flex flex-col gap-2">
      <div className="px-4 lg:px-0 lg:pl-8">
        <h1 className="text-2xl lg:text-3xl font-bold mb-4 lg:mb-8">
          My Courses
        </h1>
        {isLoading ? (
          <div className="flex justify-center items-center h-full">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : enrolledCoursesData && enrolledCoursesData.length > 0 ? (
          enrolledCoursesData.map((course, index) => (
            <div
              className="rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col max-w-3xl p-3 lg:p-4 cursor-pointer mb-4"
              key={course.course.id + index}
              onClick={() =>
                router.push(`/training/courses/${course.course.slug}`)
              }
            >
              <div className="flex flex-col lg:flex-row">
                <div className="relative w-full lg:w-[250px] aspect-video lg:aspect-[4/3] min-h-[180px]">
                  <Image
                    src={getImageUrl(course.course.thumbnail_img) || ""}
                    alt="Course Image"
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    className="object-cover rounded-lg lg:rounded-none"
                    priority={index < 2}
                  />
                </div>

                <div className="p-2 lg:p-4 space-y-2 lg:space-y-4 flex-1">
                  {/* Status Badge */}
                  <div className="flex justify-start">
                    <span className="px-3 lg:px-4 py-1 rounded-full text-xs lg:text-sm font-medium bg-[#FFE4D6] text-[#FF6B00]">
                      {course.status}
                    </span>
                  </div>

                  {/* Course Info */}
                  <div className="flex items-center gap-4 lg:gap-6 text-gray-600">
                    <div className="flex items-center gap-1 lg:gap-2">
                      <LessonIcon className="w-4 h-4 lg:w-5 lg:h-5" />
                      <span className="text-xs lg:text-sm">
                        {course.course.syllabus} Lessons
                      </span>
                    </div>
                    <div className="flex items-center gap-1 lg:gap-2">
                      <ClockIcon className="w-4 h-4 lg:w-5 lg:h-5" />
                      <span className="text-xs lg:text-sm">
                        {course.course.duration}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg lg:text-xl font-semibold text-gray-900 line-clamp-2">
                    {course.course.title}
                  </h3>
                </div>
              </div>
              <div className="flex justify-end mt-2 lg:mt-0">
                <span className="text-xl lg:text-2xl font-bold text-[#14456A]">
                  ${course.course.price}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="flex items-center h-full">
            <p className="text-gray-500">No enrolled courses found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnrolledCoursesPage;
