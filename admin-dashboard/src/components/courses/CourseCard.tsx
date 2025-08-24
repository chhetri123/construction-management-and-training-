"use client";

import { Box, Typography, Divider } from "@mui/material";
import Image from "next/image";
import { ClockIcon, LessonIcon } from "@/assets/icons";
import image from "@/assets/image.png";
import { Course } from "@/types/course.types";
import { useRouter } from "next/navigation";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const router = useRouter();
  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        borderRadius: 2,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
        cursor: "pointer",
      }}
      onClick={() => router.push(`/courses/${course._id}/details`)}
    >
      {/* Image Container */}
      <Box sx={{ p: 2, cursor: "pointer" }}>
        <Box
          sx={{
            height: 180,
            width: "100%",
            overflow: "hidden",
            borderRadius: "8px 8px 0 0",
          }}
        >
          <Image
            src={image}
            alt={course.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Box>

        {/* Content */}
        <Box
          sx={{
            p: 2,
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box sx={{ display: "flex", mb: 2, gap: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                component="span"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  color: "text.secondary",
                }}
              >
                <LessonIcon stroke="currentColor" />
              </Box>
              <Typography variant="body2" color="text.secondary">
                {course.syllabus.length} Lessons
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                component="span"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  color: "text.secondary",
                }}
              >
                <ClockIcon stroke="currentColor" />
              </Box>
              <Typography variant="body2" color="text.secondary">
                {course.duration || 2} days
              </Typography>
            </Box>
          </Box>

          {/* Course title */}
          <Typography
            variant="h6"
            sx={{
              mb: 2,
              fontWeight: 500,
              minHeight: 30,
              lineHeight: 1.4,
              display: "-webkit-box",
              overflow: "hidden",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
            }}
          >
            {course.title}
          </Typography>
          <Divider />
          <Box
            sx={{
              mt: "auto",
              pt: 2,
              borderTop: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography
              variant="h5"
              color="primary.main"
              sx={{
                fontWeight: 700,
                color: "#F88F21",
              }}
            >
              ${course.price || 300}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
