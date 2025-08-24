"use client";

import { Box, Grid, Typography } from "@mui/material";
import Button from "@/components/ui/Button";
import ExportIcon from "@mui/icons-material/FileDownload";
import PrintIcon from "@mui/icons-material/Print";
import AddIcon from "@mui/icons-material/Add";
import { useRouter } from "next/navigation";
import SearchInput from "@/components/ui/SearchInput";
import { useState } from "react";
import { ProfileCard } from "@/components/ProfileCard";
import { useAllTutors } from "@/hooks/useUsers";

const TutorsPage = () => {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const { data: tutorData, isLoading } = useAllTutors();
  const tutors = tutorData?.data.results;

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setIsSearching(true);
  };
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Typography variant="h4" fontWeight={600}>
        Trainers
      </Typography>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          mb: 4,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <SearchInput
            placeholder="Search tutors..."
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={handleSearch}
            // isLoading={isSearching}
            debounceMs={300}
          />
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant="outlined"
            endIcon={<ExportIcon />}
            size="medium"
            sx={{ color: "text.primary", borderColor: "#3A3A3A" }}
          >
            Export
          </Button>
          <Button
            variant="outlined"
            startIcon={<PrintIcon />}
            size="medium"
            sx={{ color: "text.primary", borderColor: "#3A3A3A" }}
          >
            Print
          </Button>
          <Button
            variant="primary"
            startIcon={<AddIcon />}
            size="medium"
            sx={{
              color: "text.primary",
              borderRadius: "10px",
              backgroundColor: "blue.main",
            }}
            onClick={() => router.push("/tutors/add-new")}
          >
            Add New
          </Button>
        </Box>
      </Box>

      <Box sx={{ width: "100%" }}>
        <Grid container spacing={2}>
          {tutors?.map((tutor, index) => (
            <Grid size={{ xs: 4 }} key={tutor._id + index}>
              <Box
                key={tutor._id + index}
                sx={{
                  backgroundColor: "#0A111A",
                  p: 2,
                  borderRadius: "10px",
                  height: "100%",
                  cursor: "pointer",
                }}
                onClick={() => router.push(`/tutors/${tutor._id}/details`)}
              >
                <ProfileCard
                  email={tutor.email}
                  name={`${tutor.first_name} ${tutor.last_name}`}
                  language={tutor.language}
                  avatarUrl={tutor.profile_url}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default TutorsPage;
