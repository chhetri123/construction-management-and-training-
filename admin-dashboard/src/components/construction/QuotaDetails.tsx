import { Box, Typography, Grid } from "@mui/material";
import { QuotaResponse } from "@/types/quota.types";
import { formatDate } from "@/lib/utils";
import { projectTypes } from "@/types/quota.types";
interface InfoItemProps {
  label: string;
  value: string | number;
}

const InfoItem = ({ label, value }: InfoItemProps) => (
  <Box sx={{ mb: 3 }}>
    <Typography variant="body2" sx={{ color: "text.primary", mb: 1 }}>
      {label}
    </Typography>
    <Typography variant="body1" sx={{ color: "text.secondary" }}>
      {value}
    </Typography>
  </Box>
);

const QuotaDetails = ({ data }: { data: QuotaResponse }) => {
  return (
    <Box>
      <Grid container spacing={3}>
        {/* Company Info Section */}
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{
            backgroundColor: "#121B24",
            borderRadius: "16px",
            p: 3,
          }}
        >
          <Typography
            variant="h6"
            sx={{ mb: 3, color: "text.primary", fontWeight: 600 }}
          >
            Company Info
          </Typography>
          <InfoItem label="Company Name" value={data.companyName} />
          <InfoItem label="Location" value={data.companyLocation} />
          <InfoItem label="Phone Number" value={data.companyPhone} />
          <InfoItem label="Email Address" value={data.companyEmail} />
        </Grid>

        {/* Personal Info Section */}
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{
            backgroundColor: "#121B24",
            borderRadius: "16px",
            p: 3,
          }}
        >
          <Typography
            variant="h6"
            sx={{ mb: 3, color: "text.primary", fontWeight: 600 }}
          >
            Personal Info
          </Typography>
          <InfoItem label="Full Name" value={data.fullName} />
          <InfoItem
            label="Phone Number"
            value={`${data.countryCode} ${data.phoneNumber}`}
          />
          <InfoItem label="Email Address" value={data.email} />
        </Grid>

        {/* Project Info Section */}
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{
            backgroundColor: "#121B24",
            borderRadius: "16px",
            p: 3,
          }}
        >
          <Typography
            variant="h6"
            sx={{ mb: 3, color: "text.primary", fontWeight: 600 }}
          >
            Project Info
          </Typography>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 12 }}>
              <InfoItem
                label="Project Type"
                value={data.projectType
                  .map(
                    (type) => projectTypes[type as keyof typeof projectTypes]
                  )
                  .join(", ")}
              />
              <InfoItem label="Project Location" value={data.location} />
              <InfoItem
                label="Starting Date"
                value={formatDate(data.startDate)}
              />
              <InfoItem
                label="Estimated Budget"
                value={`$ ${data.estimatedBudget}`}
              />
              <InfoItem label="Description" value={data.details} />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default QuotaDetails;
