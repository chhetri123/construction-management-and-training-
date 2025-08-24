"use client";

import { Avatar } from "@mui/material";

import { AvatarGroup } from "@mui/material";

import { Card, IconButton, Typography } from "@mui/material";
import { Box } from "@mui/system";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { CourseStats } from "@/types/dashboard.types";
import { getImageUrl } from "@/lib/utils";
import Image from "next/image";
import { useRouter } from "next/navigation";

const courseCardBg = [
  "#273E84",
  "#A74A11",
  "#8F3F98",
  "#216B4A",
  "#973236",
  "#02708B",
];

const CourseCard = ({ course }: { course: CourseStats }) => {
  const router = useRouter();

  return (
    <Card
      sx={{
        p: 2,
        bgcolor: courseCardBg[Math.floor(Math.random() * courseCardBg.length)],
        borderRadius: "20px",
        position: "relative",
        minHeight: "140px",
        width: "360px",
        flexShrink: 0,
        gap: 2,
      }}
    >
      <IconButton
        size="small"
        sx={{
          position: "absolute",
          top: 20,
          right: 15,
          color: "white",
          backgroundColor: "rgba(255, 255, 255, 0.1)",
        }}
        onClick={() => router.push(`/courses/${course.courseId}/details`)}
      >
        <ArrowOutwardIcon />
      </IconButton>

      <Typography
        variant="h6"
        sx={{ mb: 2, fontWeight: 500, maxWidth: "280px" }}
      >
        {course.courseTitle}
      </Typography>
      <Typography variant="body1" sx={{ mb: 1 }}>
        Completed Course : {course.totalEnrollments}
      </Typography>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: "bold", color: "text.secondary" }}
        >
          ${" "}
          <span
            style={{
              fontSize: "1.8rem",
              fontWeight: "bold",
              color: "white",
            }}
          >
            {course.coursePrice}
          </span>
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          {course.enrolledUserImages.map((image, i) => (
            <Image
              key={`avatar-${i}`}
              src={getImageUrl(image)}
              alt={`Student ${i + 1}`}
              width={32}
              height={32}
              className={`
            w-8 h-8 rounded-full object-cover border-2 border-white
            ${i > 0 ? "-ml-3" : ""}
          `}
            />
          ))}
          {course.enrolledUserImages.length > 3 && (
            <Typography
              variant="body1"
              sx={{
                color: "white",
                width: "30px",
                height: "30px",
                backgroundColor: "#3A3A3A",
                borderRadius: "50%",
                padding: "4px 8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "10px",
                mt: -1,
                ml: -1,
              }}
            >
              + {course.enrolledUserImages.length - 3}
            </Typography>
          )}
        </Box>
      </Box>
    </Card>
  );
};

export default CourseCard;
