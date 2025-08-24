"use client";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Divider,
  Link,
  Paper,
} from "@mui/material";
import { JobApplication } from "@/types/job-application.types";
import { Career } from "@/types/career.types";
import { getImageUrl, formatDate } from "@/lib/utils";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import WorkIcon from "@mui/icons-material/Work";
import DescriptionIcon from "@mui/icons-material/Description";
import PersonIcon from "@mui/icons-material/Person";

interface ApplicantDetailsModalProps {
  open: boolean;
  onClose: () => void;
  applicant: JobApplication | null;
}

const ApplicantDetailsModal = ({
  open,
  onClose,
  applicant,
}: ApplicantDetailsModalProps) => {
  if (!applicant) return null;

  const jobDetails = applicant.job as Career;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          bgcolor: "#0A111A",
          color: "white",
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>Applicant Details</DialogTitle>

      <DialogContent>
        <Box sx={{ mt: 1 }}>
          {/* Personal Information */}
          <Paper sx={{ p: 3, mb: 3, bgcolor: "#121B24" }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <PersonIcon sx={{ mr: 1, color: "primary.main" }} />
              <Typography variant="h6" fontWeight={600}>
                Personal Information
              </Typography>
            </Box>
            <Divider sx={{ mb: 2, borderColor: "#333" }} />

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ minWidth: 80 }}
                >
                  Name:
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {applicant.full_name}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center" }}>
                <EmailIcon
                  sx={{ mr: 1, color: "primary.main", fontSize: 20 }}
                />
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ minWidth: 60 }}
                >
                  Email:
                </Typography>
                <Link
                  href={`mailto:${applicant.email}`}
                  sx={{ ml: 1, color: "primary.main" }}
                >
                  {applicant.email}
                </Link>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center" }}>
                <PhoneIcon
                  sx={{ mr: 1, color: "primary.main", fontSize: 20 }}
                />
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ minWidth: 60 }}
                >
                  Phone:
                </Typography>
                <Link
                  href={`tel:${applicant.phone}`}
                  sx={{ ml: 1, color: "primary.main" }}
                >
                  {applicant.phone}
                </Link>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ minWidth: 80 }}
                >
                  Applied:
                </Typography>
                <Typography variant="body2">
                  {applicant.createdAt
                    ? formatDate(applicant.createdAt)
                    : "N/A"}
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* Job Information */}
          <Paper sx={{ p: 3, mb: 3, bgcolor: "#121B24" }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <WorkIcon sx={{ mr: 1, color: "primary.main" }} />
              <Typography variant="h6" fontWeight={600}>
                Job Information
              </Typography>
            </Box>
            <Divider sx={{ mb: 2, borderColor: "#333" }} />

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Position:
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {typeof jobDetails === "object" ? jobDetails.title : "N/A"}
                </Typography>
              </Box>

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Job Type:
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ textTransform: "capitalize" }}
                >
                  {typeof jobDetails === "object" ? jobDetails.type : "N/A"}
                </Typography>
              </Box>

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Location:
                </Typography>
                <Typography variant="body1">
                  {typeof jobDetails === "object" ? jobDetails.location : "N/A"}
                </Typography>
              </Box>

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Salary Range:
                </Typography>
                <Typography variant="body1">
                  {typeof jobDetails === "object"
                    ? jobDetails.salary_range
                    : "N/A"}
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* CV Information */}
          <Paper sx={{ p: 3, bgcolor: "#121B24" }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <DescriptionIcon sx={{ mr: 1, color: "primary.main" }} />
              <Typography variant="h6" fontWeight={600}>
                Resume/CV
              </Typography>
            </Box>
            <Divider sx={{ mb: 2, borderColor: "#333" }} />

            {applicant.cv ? (
              <Box sx={{ textAlign: "center" }}>
                <Button
                  variant="contained"
                  color="primary"
                  href={getImageUrl(applicant.cv)}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<DescriptionIcon />}
                  sx={{ mt: 1 }}
                >
                  View CV/Resume
                </Button>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  Click to download or view the applicant's CV
                </Typography>
              </Box>
            ) : (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ textAlign: "center", py: 2 }}
              >
                No CV uploaded
              </Typography>
            )}
          </Paper>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose}    sx={{ background: "#3F6DFF" }}
                  variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ApplicantDetailsModal;
