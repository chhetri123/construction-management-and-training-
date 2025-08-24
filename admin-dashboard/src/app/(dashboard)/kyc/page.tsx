"use client";

import SearchInput from "@/components/ui/SearchInput";
import {
  Box,
  Button as MuiButton,
  Tabs,
  Typography,
  useTheme,
  Tab,
  IconButton,
  Avatar,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Menu,
  Skeleton,
} from "@mui/material";
import { useCallback, useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import PrintIcon from "@mui/icons-material/Print";
import ExportIcon from "@mui/icons-material/FileDownload";
import DataTable, { Column } from "@/components/ui/DataTable";
import { useDeleteKycUser, useKycUsers } from "@/hooks";
import { KYCStatusBadge } from "@/components/ui/StatusBadge";
import { ChevronRight, Delete } from "@mui/icons-material";
import { formatDate } from "@/lib/utils";
import { MoreHoriz } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { ConfirmDialog } from "@/components/ui/Dialog";
import { toast } from "react-hot-toast";
import { useSearchParams } from "next/navigation";
import { Pagination } from "@/types/pagination.types";

const KycPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [tabValue, setTabValue] = useState(0);
  const theme = useTheme();
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const searchParams = useSearchParams();
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "10", 10);
  const status = searchParams.get("status") || "pending,rejected";
  const search = searchParams.get("search") || "";

  // Helper function to update URL params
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
      router.replace(`/kyc?${params.toString()}`);
    },
    [searchParams, router]
  );

  const { data, isLoading } = useKycUsers({
    page,
    limit,
    status,
    search,
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  useEffect(() => {
    updateURLParams({ page, limit, search });
  }, [page, limit, search, updateURLParams]);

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

  const handleSearch = useCallback(
    (value: string) => {
      updateURLParams({ search: value, page: 1 });
    },
    [updateURLParams]
  );

  const deleteKycUser = useDeleteKycUser();

  let kycUsers = data?.data.results;
  let pendingUsers = kycUsers?.filter((user: any) => user.status === "pending");
  let rejectedUsers = kycUsers?.filter(
    (user: any) => user.status === "rejected"
  );

  const totalDocs = data?.data.pagination.totalDocs;

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    userId: string
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedUser(userId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedUser(null);
  };

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
  };

  const handleDeleteConfirm = () => {
    try {
      if (selectedUser) {
        deleteKycUser.mutate(selectedUser);
        setDeleteDialogOpen(false);
        handleMenuClose();
      }
    } catch (error) {
      toast.error("Failed to delete verification");
    }
  };
  const columns: Column[] = [
    {
      id: "legal_name",
      label: "Name",
      minWidth: 170,
      format: (value: string, row: any) => (
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Avatar
            sx={{
              bgcolor: "primary.main",
              width: 40,
              height: 40,
              mr: 2,
            }}
          >
            {value.charAt(0)}
          </Avatar>
          <Typography variant="subtitle2" fontWeight={500}>
            {value}
          </Typography>
        </Box>
      ),
    },
    {
      id: "email",
      label: "Email",
      minWidth: 170,
      format: (value: string, row: any) => value,
    },
    {
      id: "phone_no",
      label: "Phone",
      minWidth: 170,
      format: (value: string, row: any) => value,
    },
    {
      id: "status",
      label: "Status",
      minWidth: 170,
      format: (value: string, row: any) => (
        <KYCStatusBadge status={row.status} />
      ),
    },
    {
      id: "createdAt",
      label: "Submitted Date",
      minWidth: 170,
      format: (value: string, row: any) => `${formatDate(value)}`,
    },
    {
      id: "hongkong_id",
      label: "HK ID Number",
      minWidth: 170,
      format: (value: string, row: any) => value,
    },
    {
      id: "actions",
      label: "Actions",
      minWidth: 170,
      format: (value: string, row: any) => (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            size="small"
            onClick={(e) => handleMenuOpen(e, row._id)}
            sx={{
              color: "text.secondary",
              backgroundColor: "background.paper",
              borderRadius: "50%",
            }}
          >
            <MoreHoriz />
          </IconButton>
          <IconButton
            onClick={() => router.push(`/kyc/${row._id}`)}
            size="small"
            sx={{
              color: "text.secondary",
              backgroundColor: "background.paper",
              borderRadius: "50%",
            }}
          >
            <ChevronRight />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <>
      <Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Typography variant="h4" fontWeight={600}>
            KYC Verification Listing
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ width: "400px", mr: 2, mb: 2 }}>
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={handleSearch}
              placeholder="Search students..."
              className="w-full md:w-auto"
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
          </Box>
        </Box>

        {isLoading ? (
          <Skeleton variant="rectangular" height={100} />
        ) : (
          <>
            <Box sx={{ mb: 3 }}>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                sx={{
                  borderBottom: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Tab
                  label={
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      All Students
                      <Box
                        sx={{
                          backgroundColor: "primary.main",
                          color: "white",
                          borderRadius: "20%",
                          padding: "5px",
                          width: "30px",
                          height: "30px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {totalDocs}
                      </Box>
                    </Box>
                  }
                />
                <Tab
                  label={
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      Pending
                      <Box
                        sx={{
                          backgroundColor: theme.palette.warning.main,
                          color: "white",
                          borderRadius: "20%",
                          padding: "5px",
                          width: "30px",
                          height: "30px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {pendingUsers?.length}
                      </Box>
                    </Box>
                  }
                />
                <Tab
                  label={
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      Rejected
                      <Box
                        sx={{
                          backgroundColor: theme.palette.error.main,
                          color: "white",
                          borderRadius: "20%",
                          padding: "5px",
                          width: "30px",
                          height: "30px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {rejectedUsers?.length}
                      </Box>
                    </Box>
                  }
                />
              </Tabs>
            </Box>
            {tabValue === 0 && (
              <DataTable
                columns={columns}
                data={kycUsers || []}
                selectable={false}
                pagination={data?.data.pagination}
                onPageChange={handlePageChange}
                onRowsPerPageChange={handleRowsPerPageChange}
              />
            )}
            {tabValue === 1 && (
              <DataTable
                columns={columns}
                data={pendingUsers || []}
                selectable={false}
                pagination={data?.data.pagination}
                onPageChange={handlePageChange}
                onRowsPerPageChange={handleRowsPerPageChange}
              />
            )}
            {tabValue === 2 && (
              <DataTable
                columns={columns}
                data={rejectedUsers || []}
                selectable={false}
                pagination={data?.data.pagination}
                onPageChange={handlePageChange}
                onRowsPerPageChange={handleRowsPerPageChange}
              />
            )}
          </>
        )}
      </Box>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <MenuItem onClick={handleDeleteClick}>
          <ListItemIcon>
            <Delete fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText sx={{ color: "error.main" }}>Delete</ListItemText>
        </MenuItem>
      </Menu>
      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete Verification?"
        message="Are you sure you want to delete this Verification? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="primary"
        // loading={deleteCourse.isPending}
      />
    </>
  );
};

export default KycPage;
