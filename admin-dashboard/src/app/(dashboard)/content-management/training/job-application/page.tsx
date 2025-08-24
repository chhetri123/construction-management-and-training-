"use client";

import { useCallback, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";
import DataTable, { Column } from "@/components/ui/DataTable";
import { useGetAllJobApplications } from "@/hooks/useJobApplication";
import { JobApplication } from "@/types/job-application.types";
import { Career } from "@/types/career.types";
import ApplicantDetailsModal from "@/components/content-management/ApplicantDetailsModal";
import VisibilityIcon from "@mui/icons-material/Visibility";
import RefreshIcon from "@mui/icons-material/Refresh";
import { formatDate } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

export default function JobApplicationPage() {
  const [selectedApplicant, setSelectedApplicant] =
    useState<JobApplication | null>(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const router = useRouter();

  const searchParams = useSearchParams();
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "10", 10);

  const {
    data: applicationsData,
    isLoading,
    error,
    refetch,
  } = useGetAllJobApplications({ page, limit });

  const updateURLParams = useCallback(
    (newParams: { page?: number; limit?: number; search?: string }) => {
      const params = new URLSearchParams(searchParams.toString());

      if (newParams.page !== undefined) {
        params.set("page", newParams.page.toString());
      }
      if (newParams.limit !== undefined) {
        params.set("limit", newParams.limit.toString());
      }
      if (newParams.search !== undefined) {
        if (newParams.search) {
          params.set("search", newParams.search);
        } else {
          params.delete("search");
        }
      }
      router.replace(
        `/content-management/job-application?${params.toString()}`
      );
    },
    [searchParams, router]
  );
  const handlePageChange = useCallback(
    (newPage: number) => {
      updateURLParams({ page: newPage });
    },
    [updateURLParams]
  );

  const handleRowsPerPageChange = useCallback(
    (newLimit: number) => {
      updateURLParams({ limit: newLimit, page: 1 });
    },
    [updateURLParams]
  );
  const handleViewApplicant = (applicant: JobApplication) => {
    setSelectedApplicant(applicant);
    setDetailsModalOpen(true);
  };

  const handleCloseModal = () => {
    setDetailsModalOpen(false);
    setSelectedApplicant(null);
  };

  const columns: Column[] = [
    {
      id: "full_name",
      label: "Full Name",
      minWidth: 150,
      format: (value: string) => (
        <Typography variant="body2" fontWeight={600}>
          {value}
        </Typography>
      ),
    },
    {
      id: "email",
      label: "Email",
      minWidth: 150,
      format: (value: string) => (
        <Typography variant="body2" color="text.secondary">
          {value}
        </Typography>
      ),
    },
    {
      id: "phone",
      label: "Phone",
      minWidth: 150,
      format: (value: string) => (
        <Typography variant="body2" color="text.secondary">
          {value}
        </Typography>
      ),
    },
    {
      id: "job",
      label: "Job Position",
      minWidth: 200,
      format: (value: Career | string) => {
        const jobTitle = typeof value === "object" ? value.title : "N/A";
        return (
          <Chip
            label={jobTitle}
            variant="outlined"
            size="small"
            sx={{
              borderColor: "primary.main",
              color: "primary.main",
              fontWeight: 500,
            }}
          />
        );
      },
    },
    {
      id: "createdAt",
      label: "Applied Date",
      minWidth: 150,
      format: (value: string) => {
        if (!value) return "N/A";
        return formatDate(value);
      },
    },
    {
      id: "actions",
      label: "Actions",
      minWidth: 100,
      align: "center" as const,
      format: (value: any, row: JobApplication) => (
        <Tooltip title="View Details">
          <IconButton
            onClick={() => handleViewApplicant(row)}
            size="small"
            sx={{
              color: "primary.main",
              "&:hover": {
                bgcolor: "primary.main",
                color: "white",
              },
            }}
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  if (isLoading) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Loading job applications...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography color="error">
          Error loading job applications. Please try again.
        </Typography>
        <Button
          onClick={() => refetch()}
          startIcon={<RefreshIcon />}
          sx={{ mt: 2 }}
        >
          Retry
        </Button>
      </Box>
    );
  }

  const applications = applicationsData?.data?.data || [];
  const pagination = applicationsData?.data?.pagination;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1,
          }}
        >
          <Typography variant="h4" fontWeight={700}>
            Job Applications
          </Typography>
          <Button
            onClick={() => refetch()}
            startIcon={<RefreshIcon />}
            variant="outlined"
            size="small"
          >
            Refresh
          </Button>
        </Box>
        <Typography variant="body1" color="text.secondary">
          Manage and review job applications from candidates
        </Typography>
      </Box>

      {/* Applications Count */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" color="text.secondary">
          Total Applications: {applications.length}
        </Typography>
      </Box>

      {/* Applications Table */}
      {applications.length > 0 ? (
        <DataTable
          columns={columns}
          data={applications}
          selectable={false}
          pagination={pagination}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
        />
      ) : (
        <Box
          sx={{
            textAlign: "center",
            py: 8,
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No Job Applications Found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            There are currently no job applications to display.
          </Typography>
        </Box>
      )}

      {/* Applicant Details Modal */}
      <ApplicantDetailsModal
        open={detailsModalOpen}
        onClose={handleCloseModal}
        applicant={selectedApplicant}
      />
    </Box>
  );
}
