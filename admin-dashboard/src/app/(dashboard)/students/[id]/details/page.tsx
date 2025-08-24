"use client";
import React from "react";
import {
  Box,
  Paper,
  Typography,
  Chip,
  IconButton,
  Divider,
  CircularProgress,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import FilesCard from "@/components/students/FilesCard";

import { Avatar } from "@/components/ui/Avatar";

import { useStudentDetails } from "@/hooks/useUsers";
import { useParams } from "next/navigation";
import { formatDate, getImageUrl } from "@/lib/utils";
import { useRouter } from "next/navigation";

export default function StudentDetailsPage() {
  const { id } = useParams();
  const { data, isLoading } = useStudentDetails(id as string);
  const router = useRouter();

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <CircularProgress />
      </div>
    );
  if (!data)
    return (
      <div className="flex justify-center items-center h-screen">
        <Typography variant="h6">No data found</Typography>
      </div>
    );

  const student = data.data.user;

  const { kyc } = student;
  const enrollements = data.data.enrollments;

  const files = [];
  let generalInfo = {};
  if (kyc) {
    generalInfo = {
      "Date of Birth": formatDate(kyc.birth_date),
      "Birth Place": kyc.birth_place,
      Gender: kyc.gender,
      Nationality: kyc.nationality || "N/A",
      "Residential Status": kyc.residential_status,
      "Phone Number": kyc.phone_code
        ? kyc.phone_code + " " + kyc.phone_no
        : kyc.phone_no,
      "Emergency Contact": kyc.emergency_no || "N/A",
      "Home Number": kyc.home_no || "N/A",
      "Current Address":
        kyc.current_address.street_address +
        ", " +
        kyc.current_address.state +
        ", " +
        kyc.current_address.country,
      "Permanent Address":
        kyc.permanent_address.street_address +
        ", " +
        kyc.permanent_address.state +
        ", " +
        kyc.permanent_address.country,
      "Hong Kong ID": kyc.hongkong_id || "N/A",
      "Passport Number": kyc.passport_number || "N/A",
    };

    if (kyc.passport_doc) {
      files.push({
        name: "Passport Document",
        url: kyc.passport_doc,
      });
    }
    if (kyc.proof_address_doc) {
      files.push({
        name: "Address Proof",
        url: kyc.proof_address_doc,
      });
    }
    if (kyc.passport_profile) {
      files.push({
        name: "profile.png",
        url: kyc.passport_profile,
      });
    }
    if (kyc.additional_documents && kyc.additional_documents.length > 0) {
      kyc.additional_documents.forEach((doc) => {
        if (doc.doc_url) {
          files.push({
            name: doc?.doc_url?.split("/").pop() || "Additional Document",
            url: doc.doc_url,
          });
        }
      });
    }
  }

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", p: 1 }}>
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
            imageUrl={getImageUrl(
              student.kyc?.passport_profile || student.profile_url
            )}
            name={student.first_name + " " + student.last_name}
          />

          <Chip
            label={student.kyc_verified ? "Verified" : "Not Verified"}
            sx={{
              bgcolor: "#F88F21",
              color: "#fff",
              fontWeight: 500,
              fontSize: 15,
              mt: "-15px",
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
              {student.first_name + " " + student.last_name}
            </Typography>
            <Typography color="text.secondary" align="center">
              {student.kyc?.current_address.street_address}
            </Typography>
            <Typography color="text.secondary" align="center">
              {student.kyc?.phone_code
                ? student.kyc?.phone_code + " " + student.kyc?.phone_no
                : student.kyc?.phone_no}
            </Typography>
            <Typography color="text.secondary" align="center">
              {student.email}
            </Typography>
          </Box>
        </Paper>

        <Paper
          sx={{
            flex: 2,
            bgcolor: "background.paper",
            p: 4,
            borderRadius: "16px",
            minWidth: 200,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Typography variant="h6" fontWeight={600} color="text.primary">
              Running Courses
            </Typography>
            <Box flex={1} />
            <IconButton size="small" sx={{ color: "#fff" }}>
              {/* <EditIcon fontSize="small" /> */}
            </IconButton>
          </Box>
          <Box
            sx={{
              maxHeight: "280px",
              overflowY: "auto",
              "&::-webkit-scrollbar": {
                width: "8px",
              },
              "&::-webkit-scrollbar-track": {
                background: "#f1f1f1",
                borderRadius: "4px",
              },
              "&::-webkit-scrollbar-thumb": {
                background: "#888",
                borderRadius: "4px",
              },
              "&::-webkit-scrollbar-thumb:hover": {
                background: "#555",
              },
            }}
          >
            {enrollements.length === 0 && (
              <Typography color="#B3B3B3" fontSize={14}>
                No running courses
              </Typography>
            )}
            {enrollements.map((enrollment, idx) => (
              <Box
                key={idx}
                sx={{
                  bgcolor: "#181F29",
                  borderRadius: "10px",
                  borderLeft: "2px solid #1A446C",
                  mb: 1.5,
                  p: 2,
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    width: "40%",
                  }}
                >
                  <Typography fontWeight={500} color="#fff" sx={{ mb: 1 }}>
                    {enrollment.course.title}
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1.5, mb: 1 }}>
                    <Chip
                      label={enrollment.course.duration}
                      sx={{
                        bgcolor: Math.random() < 0.5 ? "#F7A3A3" : "#A3F7B5",
                        color: "#222",
                        fontWeight: 500,
                        fontSize: 14,
                      }}
                    />
                    {enrollment.schedule?.language && (
                      <Chip
                        label={enrollment.schedule.language}
                        sx={{
                          bgcolor:
                            enrollment.schedule.language === "chinese"
                              ? "#B3C7F7"
                              : "#A3F7B5",
                          color: "#222",
                          fontWeight: 500,
                          fontSize: 14,
                        }}
                      />
                    )}
                  </Box>
                </Box>
                {enrollment?.schedule && (
                  <Box sx={{ display: "flex", gap: 4 }}>
                    <Typography color="#B3B3B3" fontSize={14}>
                      <b>Joining Date</b> <br />{" "}
                      {formatDate(enrollment.schedule.start_date)}
                    </Typography>
                    <Typography color="#B3B3B3" fontSize={14}>
                      <b>Ending Date</b> <br />{" "}
                      {formatDate(enrollment.schedule.end_date)}
                    </Typography>
                  </Box>
                )}
              </Box>
            ))}
          </Box>
        </Paper>

        <FilesCard files={files} />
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
          <IconButton size="small" sx={{ color: "#fff" }}>
            <EditIcon
              fontSize="small"
              onClick={() => {
                router.push(`/students/${id}`);
              }}
            />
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
                <Typography sx={{ minWidth: 150 }}>{label}</Typography>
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
