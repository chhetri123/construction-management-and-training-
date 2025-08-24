"use client";
import React from "react";
import {
  Box,
  Paper,
  Typography,
  Chip,
  IconButton,
  Divider,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { ArrowForward } from "@mui/icons-material";

import { Avatar } from "@/components/ui/Avatar";

import { useTutorDetails } from "@/hooks/useUsers";
import { useParams } from "next/navigation";
import {
  formatDate,
  formatTime,
  getImageUrl,
  getCourseStatus,
} from "@/lib/utils";
import { useRouter } from "next/navigation";
import { calculateCourseProgress } from "@/lib/utils";
import Image from "next/image";

export default function TutorDetailsPage() {
  const router = useRouter();

  const { id } = useParams();
  const { data: tutorDetails, isLoading } = useTutorDetails(id as string);

  const tutor = tutorDetails?.data.tutor;
  const courses = tutorDetails?.data.scheduledCourses;

  let generalInfo = {};
  if (tutor?.kyc) {
    generalInfo = {
      "Date of Birth": formatDate(tutor?.kyc?.birth_date),
      "Birth Place": tutor?.kyc?.birth_place,
      Gender: tutor?.kyc?.gender,
      Nationality: tutor?.kyc?.nationality || "N/A",
      "Residential Status": tutor?.kyc?.residential_status,
      "Phone Number": tutor?.kyc?.phone_code
        ? tutor?.kyc?.phone_code + " " + tutor?.kyc?.phone_no
        : tutor?.kyc?.phone_no,
      "Registered Date": formatDate(tutor?.createdAt),

      Country: tutor?.kyc?.current_address?.country,
      State: tutor?.kyc?.current_address?.state,
      Street: tutor?.kyc?.current_address?.street_address,
      "Permanent Address":
        tutor?.kyc?.permanent_address?.street_address +
        ", " +
        tutor?.kyc?.permanent_address?.state +
        ", " +
        tutor?.kyc?.permanent_address?.country,
      "Hong Kong ID": tutor?.kyc?.hongkong_id || "N/A",
      "Passport Number": tutor?.kyc?.passport_number || "N/A",
      Email: tutor?.email,
      Language: tutor?.language,
    };
  }

  return (
    <Box
      sx={{
        bgcolor: "background.default",
        minHeight: "100vh",
        p: 1,
        overflow: "hidden",
      }}
    >
      <Box sx={{ display: "flex", gap: 3, mb: 3 }}>
        <Paper
          sx={{
            flex: 1,
            bgcolor: "background.paper",
            p: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            borderRadius: "16px",
            minWidth: 280,
            maxWidth: 340,
          }}
        >
          <Avatar
            imageUrl={getImageUrl(tutor?.profile_url || "")}
            name={tutor?.first_name + " " + tutor?.last_name}
          />
          <Chip
            label={tutor?.language}
            sx={{
              bgcolor: "#F88F21",
              color: "#fff",
              fontWeight: 500,
              fontSize: 15,
              mt: "-15px",
              textTransform: "capitalize",
            }}
          />
          <Box sx={{ mt: "15px", display: "flex", flexDirection: "column" }}>
            <Typography
              variant="h5"
              fontWeight={600}
              color="text.primary"
              sx={{ mb: 0.5 }}
              align="center"
            >
              {tutor?.kyc?.legal_name ||
                tutor?.first_name + " " + tutor?.last_name}
            </Typography>
            <Typography color="text.secondary" align="center">
              {tutor?.kyc?.current_address?.street_address},
              {tutor?.kyc?.current_address?.state},
              {tutor?.kyc?.current_address?.country}
            </Typography>
            <Typography color="text.secondary" align="center">
              {tutor?.kyc?.phone_code
                ? tutor?.kyc?.phone_code + " " + tutor?.kyc?.phone_no
                : tutor?.kyc?.phone_no}
            </Typography>
            <Typography color="text.secondary" align="center">
              {tutor?.email}
            </Typography>
          </Box>
        </Paper>

        <Paper
          sx={{
            flex: 2,
            pt: 2,
            borderRadius: "16px",
            minWidth: 200,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            maxWidth: "calc(95vw - 400px)",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              display: "flex",
              gap: 2,
              p: 1,
              backgroundColor: "#0D1520",
              borderRadius: "12px",
              overflowX: "auto",
              "&::-webkit-scrollbar": {
                display: "none",
              },
            }}
          >
            {courses?.map((course, index) => (
              <Box
                key={index}
                sx={{
                  minWidth: "320px",

                  backgroundColor: "#273E84",
                  borderRadius: "12px",
                  p: 2,
                  cursor: "pointer",
                  transition: "transform 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                  },
                  flexShrink: 0,
                }}
                onClick={() => {
                  router.push(`/courses/${course?.course._id}/details`);
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: 2,
                    width: "350px",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      color: "white",
                      fontSize: "18px",
                      fontWeight: 600,
                      width: "280px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "wrap",
                    }}
                  >
                    {course.course.title}
                  </Typography>
                  <IconButton
                    sx={{
                      backgroundColor: "#2D3748",
                      "&:hover": { backgroundColor: "#374151" },
                    }}
                  >
                    <ArrowForward
                      sx={{
                        fontSize: 24,
                        color: "white",
                        rotate: "-45deg",
                      }}
                    />
                  </IconButton>
                </Box>
                <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
                  <Image
                    src={getImageUrl(course?.course?.thumbnail_img as string)}
                    alt="Safety Training"
                    width={100}
                    height={500}
                    style={{
                      width: "100%",
                      height: "160px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography sx={{ color: "#94A3B8", fontSize: "14px" }}>
                    {formatTime(course.time)}
                  </Typography>
                  <Typography sx={{ color: "#94A3B8", fontSize: "14px" }}>
                    {getCourseStatus(course.start_date, course.end_date)}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    mt: 2,
                    height: "4px",
                    backgroundColor: "#2D3748",
                    borderRadius: "2px",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: `${calculateCourseProgress(
                        course.start_date,
                        course.end_date
                      )}%`,
                      height: "100%",
                      backgroundColor:
                        getCourseStatus(course.start_date, course.end_date) ===
                        "Completed"
                          ? "#10B981"
                          : "#F59E0B",
                      borderRadius: "2px",
                    }}
                  />
                </Box>
              </Box>
            ))}
          </Box>
        </Paper>
      </Box>
      <Paper
        sx={{
          bgcolor: "background.paper",
          p: 4,
          borderRadius: "16px",
          mt: 1,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Typography variant="h6" fontWeight={600} color="text.primary">
            General Information
          </Typography>
          <Box flex={1} />
          <IconButton
            size="small"
            sx={{ color: "#fff" }}
            onClick={() => router.push(`/tutors/${id}`)}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 3, borderColor: "#232B36" }} />

        {Object.entries(generalInfo).length > 0 && (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
                md: "1fr 1fr 1fr",
              },
              gap: 1,
            }}
          >
            {Object.entries(generalInfo).map(([label, value]) => (
              <Box
                key={label}
                sx={{
                  mb: 2,
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <Typography sx={{ minWidth: 180 }}>{label}</Typography>
                <Typography sx={{ color: "text.secondary" }}>
                  {value as string}
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </Paper>
    </Box>
  );
}
