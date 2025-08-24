import React from "react";
import Image from "next/image";
import { Box, Typography, Chip, Avatar } from "@mui/material";
import { getImageUrl } from "@/lib/utils";

interface ProfileCardProps {
  name: string;
  completedCourses?: number;
  language: string;
  avatarUrl: string;
  email?: string;
}

export const ProfileCard = ({
  name = "Safety",
  completedCourses,
  email,
  language = "English",
  avatarUrl = "/images/avatar.jpg",
}: ProfileCardProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        p: 2,
        width: "fit-content",
      }}
    >
      {/* Profile Image */}
      <Avatar
        sx={{
          width: 60,
          height: 60,
          border: "2px solid #E8922B",
        }}
      >
        {avatarUrl ? (
          <Image
            src={getImageUrl(avatarUrl || "")}
            alt={name}
            width={100}
            height={100}
            style={{ objectFit: "cover" }}
          />
        ) : (
          name.charAt(0)
        )}
      </Avatar>

      {/* Content */}
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Typography
          variant="h6"
          component="h4"
          sx={{ fontWeight: 500, color: "text.primary", fontSize: 16 }}
        >
          {name}
        </Typography>

        {completedCourses && (
          <Typography
            variant="h6"
            component="p"
            sx={{ fontWeight: 400, color: "text.secondary", fontSize: 12 }}
          >
            Completed Courses: {completedCourses}
          </Typography>
        )}

        {email && (
          <Typography
            variant="h6"
            component="p"
            sx={{ fontWeight: 400, color: "text.secondary", fontSize: 16 }}
          >
            {email}
          </Typography>
        )}

        <Box sx={{ mt: 1 }}>
          <Chip
            label={language}
            sx={{
              textTransform: "capitalize",
              bgcolor: "#F18926",
              color: "white",
              fontWeight: 500,
              px: 1,
              borderRadius: "100px",
              fontSize: 14,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};
