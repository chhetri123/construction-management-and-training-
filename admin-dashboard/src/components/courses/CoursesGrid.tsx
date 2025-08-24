"use client";

import { Box } from "@mui/material";
import CourseCard from "./CourseCard";
import { Course } from "@/types/course.types";

interface CoursesGridProps {
  courses: Course[];
}

export default function CoursesGrid({ courses }: CoursesGridProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))",
        gap: 3,
      }}
    >
      {courses.map((course) => (
        <CourseCard key={course._id} course={course} />
      ))}
    </Box>
  );
}
