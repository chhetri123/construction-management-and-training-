"use client";
import {
  Box,
  Typography,
  useTheme,
  Button as MuiButton,
  Tab,
  Tabs,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  CircularProgress,
} from "@mui/material";
import Button from "@/components/ui/Button";
import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import ExportIcon from "@mui/icons-material/FileDownload";
import SearchInput from "@/components/ui/SearchInput";
import { useCallback, useEffect, useState } from "react";
import EnrolledStudentsTable from "@/components/students/EnrolledStudentsTable";
import RegisterStudentsTable from "@/components/students/RegisterStudentsTable";
import { Delete, Edit, CheckCircle } from "@mui/icons-material";
import { useEnrollments, useRegisteredStudents } from "@/hooks";
import { ConfirmDialog } from "@/components/ui/Dialog";
import { User, UserResponse, UserStatus } from "@/types/user.types";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { Pagination } from "@/types/pagination.types";
import { EnrollmentResponse } from "@/types/student.types";
import { UserService } from "@/service/user.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";

export default function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedStudent, setSelectedStudent] = useState<User | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [banDialogOpen, setBanDialogOpen] = useState(false);
  const [deactivateDialogOpen, setDeactivateDialogOpen] = useState(false);
  const [activateDialogOpen, setActivateDialogOpen] = useState(false);
  const theme = useTheme();
  const router = useRouter();
  const queryClient = useQueryClient();

  const searchParams = useSearchParams();
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "10", 10);
  const search = searchParams.get("search") || "";

  let enrollmentData: EnrollmentResponse | null = null;
  let registeredStudentsData: UserResponse | null = null;
  let isLoading: boolean = false;
  let isRegisteredStudentsLoading: boolean = false;
  if (tabValue === 0) {
    const { data, isLoading: isEnrolledLoading } = useEnrollments({
      page,
      limit,
      search,
      sortBy: "createdAt",
      sortOrder: "desc",
    });
    enrollmentData = data || null;
    isLoading = isEnrolledLoading || false;
  } else {
    const { data, isLoading } = useRegisteredStudents({
      page,
      limit,
      search,
      sortBy: "createdAt",
      sortOrder: "desc",
    });
    registeredStudentsData = data || null;
    isRegisteredStudentsLoading = isLoading || false;
  }

  const enrolledStudents = enrollmentData?.data.enrollments;
  const registeredStudents = registeredStudentsData?.data.results;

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
      router.replace(`/students?${params.toString()}`);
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

  useEffect(() => {
    updateURLParams({ page, limit, search });
  }, [page, limit, search, updateURLParams]);

  const handleSearch = useCallback(
    (value: string) => {
      updateURLParams({ search: value, page: 1 });
    },
    [updateURLParams]
  );

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    updateURLParams({ page: 1, limit: 10, search: "" });
  };

  const handleActionClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    student: User
  ) => {
    setSelectedStudent(student);
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDeleteConfirm = async () => {
    if (selectedStudent) {
      try {
        setDeleteDialogOpen(false);
      } catch (error) {
        console.error("Failed to delete enrollment:", error);
      }
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setSelectedStudent(null);
  };

  const updateUserStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: UserStatus }) =>
      UserService.updateUserStatus(id, status),
    onSuccess: (data, variables) => {
      const actionText =
        variables.status === "banned"
          ? "banned"
          : variables.status === "deactivated"
          ? "deactivated"
          : "activated";
      toast.success(`Student ${actionText} successfully`);
      queryClient.invalidateQueries({ queryKey: ["enrollments"] });
      queryClient.invalidateQueries({
        queryKey: ["registered-students", { page, limit, search }],
      });

      handleMenuClose();
    },
    onError: (error: any) => {
      const errorMessage =
        error.response?.data?.message || "Failed to update student status";
      toast.error(errorMessage);
    },
  });

  // Status action handlers
  const handleBanClick = () => {
    handleMenuClose();
    setBanDialogOpen(true);
  };

  const handleDeactivateClick = () => {
    handleMenuClose();
    setDeactivateDialogOpen(true);
  };

  const handleActivateClick = () => {
    handleMenuClose();
    setActivateDialogOpen(true);
  };

  const handleBanConfirm = async () => {
    if (selectedStudent) {
      updateUserStatusMutation.mutate({
        id: selectedStudent._id,
        status: "banned",
      });
      setBanDialogOpen(false);
    }
  };

  const handleDeactivateConfirm = async () => {
    if (selectedStudent) {
      updateUserStatusMutation.mutate({
        id: selectedStudent._id,
        status: "deactivated",
      });
      setDeactivateDialogOpen(false);
    }
  };

  const handleActivateConfirm = async () => {
    if (selectedStudent) {
      updateUserStatusMutation.mutate({
        id: selectedStudent._id,
        status: "active",
      });
      setActivateDialogOpen(false);
    }
  };

  const handleBanCancel = () => {
    setBanDialogOpen(false);
    setSelectedStudent(null);
  };

  const handleDeactivateCancel = () => {
    setDeactivateDialogOpen(false);
    setSelectedStudent(null);
  };

  const handleActivateCancel = () => {
    setActivateDialogOpen(false);
    setSelectedStudent(null);
  };

  return (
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
          Students
        </Typography>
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
            onClick={() => router.push("/students/add-new")}
          >
            Add Student
          </Button>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box sx={{ position: "relative", mr: 2 }}>
            <SearchInput
              placeholder="Search students..."
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={handleSearch}
              isLoading={isSearching}
              debounceMs={300}
            />
          </Box>
        </Box>
      </Box>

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
                Enrolled Students
                {enrollmentData?.data.pagination.totalDocs && (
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
                    {enrollmentData?.data.pagination.totalDocs}
                  </Box>
                )}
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
                Register Students
                {registeredStudentsData?.data.pagination.totalDocs && (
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
                    {registeredStudentsData?.data.pagination.totalDocs}
                  </Box>
                )}
              </Box>
            }
          />
        </Tabs>
      </Box>

      {tabValue === 0 ? (
        isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
            <CircularProgress />
          </Box>
        ) : (
          <EnrolledStudentsTable
            students={enrolledStudents || []}
            onActionClick={(student) => {
              const button = document.activeElement as HTMLButtonElement;
              handleActionClick(
                {
                  currentTarget: button,
                } as React.MouseEvent<HTMLButtonElement>,
                student
              );
            }}
            pagination={enrollmentData?.data.pagination as Pagination}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        )
      ) : isRegisteredStudentsLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
          <CircularProgress />
        </Box>
      ) : (
        <RegisterStudentsTable
          students={registeredStudents || []}
          onActionClick={(student) => {
            const button = document.activeElement as HTMLButtonElement;
            handleActionClick(
              { currentTarget: button } as React.MouseEvent<HTMLButtonElement>,
              student
            );
          }}
          pagination={registeredStudentsData?.data.pagination as Pagination}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
        />
      )}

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
        <MenuItem
          onClick={() => {
            router.push(`/students/${selectedStudent?._id}`);
          }}
        >
          <ListItemIcon>
            <Edit fontSize="small" sx={{ color: "text.primary" }} />
          </ListItemIcon>
          <ListItemText>Edit Student</ListItemText>
        </MenuItem>

        {selectedStudent?.status === "active" && [
          <MenuItem key="ban" onClick={handleBanClick}>
            <ListItemIcon>
              <Delete fontSize="small" sx={{ color: "error.main" }} />
            </ListItemIcon>
            <ListItemText sx={{ color: "error.main" }}>
              Ban Student
            </ListItemText>
          </MenuItem>,
          <MenuItem key="deactivate" onClick={handleDeactivateClick}>
            <ListItemIcon>
              <Delete fontSize="small" sx={{ color: "warning.main" }} />
            </ListItemIcon>
            <ListItemText sx={{ color: "warning.main" }}>
              Deactivate Student
            </ListItemText>
          </MenuItem>,
        ]}
        {(selectedStudent?.status === "banned" ||
          selectedStudent?.status === "deactivated") && (
          <MenuItem onClick={handleActivateClick}>
            <ListItemIcon>
              <CheckCircle fontSize="small" sx={{ color: "success.main" }} />
            </ListItemIcon>
            <ListItemText sx={{ color: "success.main" }}>
              Activate Student
            </ListItemText>
          </MenuItem>
        )}
      </Menu>

      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete Student"
        message="Are you sure you want to delete this student? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="primary"
        // loading={deleteEnrollment.isPending}
      />

      <ConfirmDialog
        open={banDialogOpen}
        onClose={handleBanCancel}
        onConfirm={handleBanConfirm}
        title="Ban Student"
        message={`Are you sure you want to ban ${selectedStudent?.first_name} ${selectedStudent?.last_name}? They will not be able to access their account.`}
        confirmText="Ban Student"
        cancelText="Cancel"
        confirmVariant="primary"
        loading={updateUserStatusMutation.isPending}
      />

      <ConfirmDialog
        open={deactivateDialogOpen}
        onClose={handleDeactivateCancel}
        onConfirm={handleDeactivateConfirm}
        title="Deactivate Student"
        message={`Are you sure you want to deactivate ${selectedStudent?.first_name} ${selectedStudent?.last_name}? They will not be able to access their account.`}
        confirmText="Deactivate Student"
        cancelText="Cancel"
        confirmVariant="primary"
        loading={updateUserStatusMutation.isPending}
      />

      <ConfirmDialog
        open={activateDialogOpen}
        onClose={handleActivateCancel}
        onConfirm={handleActivateConfirm}
        title="Activate Student"
        message={`Are you sure you want to activate ${selectedStudent?.first_name} ${selectedStudent?.last_name}? They will be able to access their account again.`}
        confirmText="Activate Student"
        cancelText="Cancel"
        confirmVariant="primary"
        loading={updateUserStatusMutation.isPending}
      />
    </Box>
  );
}
