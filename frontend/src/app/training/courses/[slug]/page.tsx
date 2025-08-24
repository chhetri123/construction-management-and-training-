"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { CourseHero } from "@/components/course/CourseHero";
import { CourseOverview } from "@/components/course/CourseOverview";
import { CourseSchedule } from "@/components/course/CourseSchedule";
import { useRouter } from "next/navigation";
import { useCourses } from "@/hooks/useCourses";
import LoadingUI from "@/components/ui/Loading";

interface Schedule {
  _id: string;
  start_date: string;
  end_date?: string;
  time?: string;
  language: string;
  tutor: {
    _id: string;
    first_name: string;
    last_name: string;
    profile_url?: string;
  };
  course: string | string[];
}

export default function CourseDetail() {
  const params = useParams();
  const slug = params.slug as string;
  const { useGetCourse } = useCourses();
  const { data: courseData, isLoading, isError } = useGetCourse(slug);
  const course = courseData?.data.course;
  const router = useRouter();

  const [selectedLanguage, setSelectedLanguage] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedScheduleId, setSelectedScheduleId] = useState<string>("");
  const schedules = (course?.schedules || []) as unknown as Schedule[];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const futureSchedules = schedules.filter((schedule) => {
    const scheduleDate = new Date(schedule.start_date);
    scheduleDate.setHours(0, 0, 0, 0);
    return scheduleDate >= today;
  });

  const uniqueLanguages = [
    ...new Set(futureSchedules.map((schedule) => schedule.language)),
  ];

  const filteredSchedules = schedules.filter((schedule) => {
    const scheduleDate = new Date(schedule.start_date);
    scheduleDate.setHours(0, 0, 0, 0);
    return schedule.language === selectedLanguage && scheduleDate >= today;
  });

  const uniqueDates = [
    ...new Set(
      filteredSchedules.map((schedule) => {
        return {
          date: new Date(schedule.start_date).toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
          scheduleId: schedule._id,
        };
      })
    ),
  ];

  const tutorsForDate = filteredSchedules
    .filter(
      (schedule) =>
        new Date(schedule.start_date).toLocaleDateString("en-US", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }) === selectedDate
    )
    .map((schedule) => ({
      id: schedule.tutor._id,
      name: `${schedule.tutor.first_name} ${schedule.tutor.last_name}`,
      section: schedule.language,
      time: new Date(schedule.start_date).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      scheduleId: schedule._id,
      profile_url: schedule.tutor.profile_url || "",
    }));

  // Reset selections when language changes
  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setSelectedDate("");
    setSelectedScheduleId("");
  };

  const handleScheduleSelect = (scheduleId: string) => {
    setSelectedScheduleId(scheduleId);
  };

  const handleEnrollClick = () => {
    if (selectedScheduleId) {
      router.push(`/training/courses/${slug}/checkout/${selectedScheduleId}`);
    }
  };

  // Set initial language if available
  useEffect(() => {
    if (uniqueLanguages.length > 0 && !selectedLanguage) {
      setSelectedLanguage(uniqueLanguages[0]);
    }
  }, [uniqueLanguages, selectedLanguage]);

  if (isLoading) return <LoadingUI />;
  if (isError) return router.push("/courses");
  if (!course) return router.push("/courses");

  return (
    <div className="w-full">
      <CourseHero
        title={course.title}
        description={course.description}
        lessons={course.syllabus.length}
        updatedAt={course.updatedAt}
        duration={course.duration}
        imageUrl={course.thumbnail_img}
      />

      <div className="section-width mx-auto py-10 md:py-16 flex flex-col lg:flex-row gap-10 md:gap-2">
        <CourseOverview
          overview={course.overview}
          benefits={course.benefits}
          syllabus={course.syllabus}
          features={{
            duration: course.duration,
            language: course.language,
            isCertificateProvided: course.isCertificateProvided,
          }}
        />
        <CourseSchedule
          languages={uniqueLanguages}
          selectedLanguage={selectedLanguage}
          onLanguageSelect={handleLanguageSelect}
          dates={uniqueDates}
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          tutors={tutorsForDate}
          onScheduleSelect={handleScheduleSelect}
          onEnrollClick={handleEnrollClick}
        />
      </div>
    </div>
  );
}
