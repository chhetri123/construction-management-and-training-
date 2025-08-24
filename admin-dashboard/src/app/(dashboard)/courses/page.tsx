"use client";

import {
  Box,
  Typography,
  ToggleButtonGroup,
  ToggleButton,
  InputBase,
  styled,
  useTheme,
  Tab,
  Tabs,
  IconButton,
  Skeleton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";
import Button from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/Dialog";
import AddIcon from "@mui/icons-material/Add";
import ViewListIcon from "@mui/icons-material/ViewList";
import GridViewIcon from "@mui/icons-material/GridView";
import { useState, useEffect, useCallback } from "react";
import DataTable, { Column } from "@/components/ui/DataTable";
import CoursesGrid from "@/components/courses/CoursesGrid";
import { MoreHoriz, Edit, Delete, Publish, Archive } from "@mui/icons-material";
import { ChevronRight } from "@mui/icons-material";
import { useRouter, useSearchParams } from "next/navigation";
import { useCourses, useDeleteCourse, useUpdateCourseStatus } from "@/hooks";
import { Course } from "@/types/course.types";
import { CourseStatusBadge } from "@/components/ui";
import SearchInput from "@/components/ui/SearchInput";

export default function CoursesPage() {
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const theme = useTheme();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const updateCourseStatus = useUpdateCourseStatus();
  // Get state from URL params
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "10", 10);
  const [searchQuery, setSearchQuery] = useState("");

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
      router.replace(`/courses?${params.toString()}`);
    },
    [searchParams, router]
  );

  // Use search from URL params for API call
  const urlSearchQuery = searchParams.get("search") || "";

  const { data: coursesDate, isLoading } = useCourses({
    page,
    limit,
    search: urlSearchQuery,
    sortBy: "createdAt",
  });

  const deleteCourse = useDeleteCourse();

  const courses: Course[] = coursesDate?.data?.courses || [];
  const activeCourses = coursesDate?.data?.activeCourses || 0;
  const pagination = coursesDate?.data?.pagination;

  const archivedCourses = pagination?.totalPages
    ? Math.max(0, (pagination.totalDocs || 0) - (activeCourses || 0))
    : 0;

  const handleViewModeChange = (
    event: React.MouseEvent<HTMLElement>,
    newMode: "list" | "grid"
  ) => {
    if (newMode !== null) {
      setViewMode(newMode);
    }
  };

  const handleViewCourse = (course: any) => {};

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    courseId: string,
    status: string
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedCourse(courseId);
    setSelectedStatus(status);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEdit = () => {
    if (selectedCourse) {
      router.push(`/courses/${selectedCourse}`);
    }
    handleMenuClose();
  };

  const handleDeleteClick = () => {
    handleMenuClose();
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    console.log("selectedCourse", selectedCourse);
    if (selectedCourse) {
      try {
        await deleteCourse.mutateAsync(selectedCourse);
        setDeleteDialogOpen(false);
      } catch (error) {
        console.error("Failed to delete course:", error);
      }
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
  };

  const handleStatusChange = async (newStatus: "draft" | "active") => {
    if (selectedCourse) {
      try {
        await updateCourseStatus.mutateAsync({
          id: selectedCourse,
          status: newStatus,
        });
        handleMenuClose();
        setSelectedStatus(null);
      } catch (error) {
        console.error("Failed to update course status:", error);
      }
    }
    handleMenuClose();
  };

  const columns: Column[] = [
    {
      id: "title",
      label: "Course Name",
      minWidth: 250,
      format: (value: string, row: any) => value,
    },
    {
      id: "createdAt",
      label: "Created Date",
      minWidth: 170,
      format: (value: string) =>
        new Date(value).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
    },
    {
      id: "status",
      label: "Status",
      minWidth: 130,
      format: (value: string) => (
        <CourseStatusBadge status={value as Course["status"]} />
      ),
    },
    {
      id: "price",
      label: "Course Fee",
      minWidth: 100,
      align: "right",
      format: (value: number) => `$ ${value}`,
    },
    {
      id: "totalEnrolled",
      label: "Enrolled",
      minWidth: 100,
      align: "center",
    },
    {
      id: "actions",
      label: "Actions",
      format: (value: any, row: any) => (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            size="small"
            onClick={(e) => handleMenuOpen(e, row._id, row.status)}
            sx={{
              color: "text.secondary",
              backgroundColor: "background.paper",
              borderRadius: "50%",
            }}
          >
            <MoreHoriz />
          </IconButton>
          <IconButton
            onClick={() => router.push(`/courses/${row._id}/details`)}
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

  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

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

  // Sync local search state with URL params on mount only
  useEffect(() => {
    const urlSearch = searchParams.get("search") || "";
    setSearchQuery(urlSearch);
  }, []);

  // Handle search explicitly when user presses Enter or clicks search
  const handleSearch = useCallback(
    (value: string) => {
      updateURLParams({ search: value, page: 1 });
    },
    [updateURLParams]
  );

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
          Courses
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "start",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
          <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
            <Box sx={{ width: "60%", mr: 2 }}>
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={handleSearch}
                placeholder="Search courses..."
                className="w-full md:w-auto"
              />
            </Box>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={handleViewModeChange}
              aria-label="view mode"
              size="small"
            >
              <ToggleButton value="list" aria-label="list view">
                <ViewListIcon
                  sx={{
                    color:
                      viewMode === "list"
                        ? theme.palette.text.primary
                        : theme.palette.text.secondary,
                  }}
                />
              </ToggleButton>
              <ToggleButton value="grid" aria-label="grid view">
                <GridViewIcon
                  sx={{
                    color:
                      viewMode === "grid"
                        ? theme.palette.text.primary
                        : theme.palette.text.secondary,
                  }}
                />
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            width: "100%",
          }}
        >
          <Button
            variant="secondary"
            color="primary"
            sx={{
              padding: "10px 16px",
              borderRadius: "10px",
              width: "fit-content",
              gap: 1,
              display: "flex",
              backgroundColor: "#003DFE",
            }}
            onClick={() => router.push("/courses/add-new")}
          >
            <AddIcon />
            <Typography
              variant="body1"
              fontWeight={500}
              sx={{ cursor: "pointer" }}
            >
              Add Course
            </Typography>
          </Button>
        </Box>
      </Box>

      {/* Tabs in MUI */}
      <Box>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          sx={{
            borderBottom: `1px solid ${theme.palette.text.secondary}`,
          }}
        >
          <Tab
            label={
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  width: "fit-content",
                }}
              >
                All Courses
                <Box
                  sx={{
                    backgroundColor: "primary.main",
                    color: "white",
                    borderRadius: "20%",
                    padding: "5px",
                  }}
                >
                  {activeCourses}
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
                  width: "fit-content",
                }}
              >
                Archived Courses
                <Box
                  sx={{
                    backgroundColor: "primary.main",
                    color: "white",
                    borderRadius: "20%",
                    padding: "5px",
                  }}
                >
                  {archivedCourses}
                </Box>
              </Box>
            }
          />
        </Tabs>
      </Box>

      <Box sx={{ mt: 1 }}>
        {isLoading ? (
          <Skeleton variant="rectangular" height={500} />
        ) : (
          <>
            {tabValue === 0 && viewMode === "list" && (
              <DataTable
                columns={columns}
                data={courses || []}
                onViewItem={handleViewCourse}
                pagination={pagination}
                onPageChange={handlePageChange}
                onRowsPerPageChange={handleRowsPerPageChange}
              />
            )}
            {tabValue === 0 && viewMode === "grid" && (
              <CoursesGrid courses={courses || []} />
            )}
            {tabValue === 1 && (
              <DataTable
                columns={columns}
                data={
                  courses.filter(
                    (course) =>
                      course.status === "draft" || course.status === "upcoming"
                  ) || []
                }
                onViewItem={handleViewCourse}
                pagination={pagination}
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
        <MenuItem onClick={handleEdit}>
          <ListItemIcon>
            <Edit fontSize="small" sx={{ color: "text.primary" }} />
          </ListItemIcon>
          <ListItemText>Edit Course</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleDeleteClick}>
          <ListItemIcon>
            <Delete fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText sx={{ color: "error.main" }}>Delete</ListItemText>
        </MenuItem>

        <Divider />

        <MenuItem
          onClick={() =>
            handleStatusChange(selectedStatus === "draft" ? "active" : "draft")
          }
        >
          <ListItemIcon>
            {selectedStatus === "draft" ? (
              <Publish fontSize="small" sx={{ color: "text.primary" }} />
            ) : (
              <Archive fontSize="small" sx={{ color: "text.primary" }} />
            )}
          </ListItemIcon>
          <ListItemText>
            Move to {selectedStatus === "draft" ? "Published" : "Daft"}
          </ListItemText>
        </MenuItem>
      </Menu>

      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete Course?"
        message="Are you sure you want to delete this course? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="primary"
        loading={deleteCourse.isPending}
      />
    </Box>
  );
}
