"use client";
import { useCallback, useState } from "react";
import {
  Box,
  Grid,
  IconButton,
  Link,
  Skeleton,
  Typography,
} from "@mui/material";
import {
  BorderColorOutlined,
  ChevronRight,
  KeyboardArrowLeft,
  KeyboardArrowRight,
  MoreHoriz,
  Add,
  Tune,
  CallMade,
  Edit,
  Delete,
} from "@mui/icons-material";
import DataTable, { Column } from "@/components/ui/DataTable";
import { ConfirmDialog } from "@/components/ui/Dialog";
import SubMenu, { useSubMenu, SubMenuItem } from "@/components/ui/SubMenu";
import { PeopleIcon } from "@/assets/icons";
import { ProfileCard } from "@/components/ProfileCard";
import { ScheduleFormSidebar } from "@/components/ScheduleFormSidebar";
import { useParams } from "next/navigation";
import { useCourseById, useDeleteSchedule } from "@/hooks";
import { CourseScheduleStatusBadge } from "@/components/ui";
import { useRouter } from "next/navigation";
import { ScheduleFormValues } from "@/types/schedule.types";
import { useSearchParams } from "next/navigation";
import { useSchedulesByCourse, useTutorsByCourse } from "@/hooks/useSchedule";

const CourseDetailsPage = () => {
  const { id } = useParams();

  const searchParams = useSearchParams();
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "10", 10);

  const { data: courseDetailsData, isLoading } = useCourseById(id as string);

  const { data: schedulesData, isLoading: isSchedulesLoading } =
    useSchedulesByCourse(id as string, { page, limit, sortBy: "start_date" });

  const { data: tutorsData, isLoading: isTutorsLoading } = useTutorsByCourse(
    id as string
  );

  const deleteSchedule = useDeleteSchedule();
  const router = useRouter();
  const course = courseDetailsData?.data.course;
  const courseStats = courseDetailsData?.data;
  const { anchorEl, open, handleOpen, handleClose } = useSubMenu();
  const [selectedSchedule, setSelectedSchedule] = useState<string | null>(null);
  const [scheduleData, setScheduleData] = useState<ScheduleFormValues | null>(
    null
  );
  const [isEdit, setIsEdit] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const updateURLParams = useCallback(
    (newParams: { page?: number; limit?: number; search?: string }) => {
      const params = new URLSearchParams(searchParams.toString());

      if (newParams.page !== undefined) {
        params.set("page", newParams.page.toString());
      }
      if (newParams.limit !== undefined) {
        params.set("limit", newParams.limit.toString());
      }

      router.replace(`/courses/${id}/details?${params.toString()}`);
    },
    [searchParams, router, id]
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

  const handleOpenSidebar = () => {
    setSidebarOpen(true);
  };

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
    setScheduleData(null);
    setIsEdit(false);
  };

  const handleEditSchedule = () => {
    const schedule = schedulesData?.data.schedules.find(
      (schedule) => schedule._id === selectedSchedule
    );
    setScheduleData({
      language: schedule?.language || "",
      startDate: schedule?.start_date ? new Date(schedule.start_date) : null,
      endDate: schedule?.end_date ? new Date(schedule.end_date) : null,
      time: schedule?.time || "",
      tutorId: schedule?.tutor || "",
      capacity: schedule?.capacity.toString() || "",
      scheduleId: selectedSchedule as string,
    });
    setSidebarOpen(true);
    setIsEdit(true);
    handleClose();
  };

  const handleDeleteClick = () => {
    handleClose();
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    deleteSchedule.mutate(selectedSchedule as string);
    setDeleteDialogOpen(false);
    setSelectedSchedule(null);
    setScheduleData(null);
    setIsEdit(false);
    router.refresh();
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    // setSelectedSchedule(null);
  };

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    scheduleId: string
  ) => {
    handleOpen(event);
    setSelectedSchedule(scheduleId);
  };

  // Define submenu items
  const menuItems: SubMenuItem[] = [
    {
      id: "edit",
      label: "Edit Schedule",
      icon: <Edit fontSize="small" sx={{ color: "text.secondary" }} />,
      onClick: handleEditSchedule,
    },
    {
      id: "delete",
      label: "Delete",
      icon: <Delete fontSize="small" color="error" />,
      onClick: handleDeleteClick,
    },
  ];

  const columns: Column[] = [
    {
      id: "start_date",
      label: "Start Date",
      format: (value: string, row: any) => (
        <Typography
          variant="body1"
          fontWeight={400}
          sx={{ color: "text.primary", fontSize: "14px" }}
        >
          {new Date(value).toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })}
        </Typography>
      ),
    },
    {
      id: "end_date",
      label: "End Date",

      format: (value: string, row: any) => (
        <Typography
          variant="body1"
          fontWeight={400}
          sx={{ color: "text.primary", fontSize: "14px" }}
        >
          {new Date(value).toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })}
        </Typography>
      ),
    },
    {
      id: "time",
      label: "Time",
      format: (value: string, row: any) => (
        <Typography
          variant="body1"
          fontWeight={400}
          sx={{ color: "text.primary", fontSize: "14px" }}
        >
          {new Date(`2000-01-01T${value}`).toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "numeric",
            hour12: true,
          })}
        </Typography>
      ),
    },
    {
      id: "enroll",
      label: "Enrolled",
      format: (_, row: any) => (
        <Typography
          variant="body1"
          fontWeight={400}
          sx={{ color: "text.primary", fontSize: "14px" }}
        >
          {row.enroll.length}
        </Typography>
      ),
    },
    {
      id: "capacity",
      label: "Capacity",
      format: (value: number, row: any) => (
        <Typography
          variant="body1"
          fontWeight={400}
          sx={{ color: "text.primary", fontSize: "14px" }}
        >
          {value}
        </Typography>
      ),
    },
    {
      id: "language",
      label: "Language",
      format: (value: string, row: any) => (
        <Typography
          variant="body1"
          fontWeight={400}
          sx={{
            color: "text.primary",
            fontSize: "14px",
            textTransform: "capitalize",
          }}
        >
          {value}
        </Typography>
      ),
    },
    {
      id: "tutor",
      label: "Mentor",
      format: (
        value: {
          first_name: string;
          last_name: string;
        },
        row: any
      ) => (
        <Typography
          variant="body1"
          fontWeight={400}
          sx={{ color: "text.primary", fontSize: "14px" }}
        >
          {value.first_name} {value.last_name}
        </Typography>
      ),
    },
    {
      id: "status",
      label: "Status",
      format: (value: string, row: any) => {
        const startDate = new Date(row.start_date);
        const endDate = new Date(row.end_date);
        const today = new Date();

        let status = "Upcoming";
        if (today >= startDate && today <= endDate) {
          status = "Running";
        } else if (today > endDate) {
          status = "Completed";
        }

        return <CourseScheduleStatusBadge status={status as any} />;
      },
    },
    {
      id: "actions",
      label: "Actions",
      format: (value: any, row: any) => (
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

  //
  return (
    <>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {isLoading ? (
          <Skeleton variant="rectangular" height={500} />
        ) : (
          <>
            {/* Schedule Form Sidebar */}
            <ScheduleFormSidebar
              open={sidebarOpen}
              onClose={handleCloseSidebar}
              initialData={scheduleData || undefined}
              isEdit={isEdit}
            />

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <KeyboardArrowLeft
                  onClick={() => router.back()}
                  sx={{ cursor: "pointer" }}
                />
                <Typography variant="h4">
                  Course Details{" "}
                  <span
                    style={{
                      fontSize: "1.1rem",
                      maxWidth: 400,
                      display: "inline-block",
                      verticalAlign: "bottom",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    ({course?.title})
                  </span>
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0 }}>
                <Typography
                  variant="body2"
                  onClick={() => window.history.back()}
                >
                  Dashboard
                </Typography>
                <KeyboardArrowRight />
                <Typography> Course</Typography>
                <KeyboardArrowRight />
                <Typography color="text.secondary"> Details</Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 8 }}>
              <Grid
                container
                size={{ xs: 5 }}
                sx={{
                  flexDirection: "row",
                  gap: 8,
                  pl: 4,
                  py: 4,
                  backgroundColor: "#0A111A",
                  borderRadius: "20px",
                }}
              >
                <Grid size={{ xs: 12, sm: 4, md: 3 }} sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                    <Box
                      sx={{
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        borderRadius: "20%",
                      }}
                    >
                      <PeopleIcon stroke="#fff" />
                    </Box>
                    <Box>
                      <Typography
                        variant="h6"
                        fontWeight={600}
                        color="text.secondary"
                        noWrap
                      >
                        Total Enrolled
                      </Typography>
                      <Typography variant="h4" fontWeight={600}>
                        {courseStats?.totalEnrolled}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 4, md: 3 }} sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                    <Box
                      sx={{
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        p: 1.5,
                        borderRadius: "20%",
                      }}
                    >
                      <PeopleIcon stroke="#fff" />
                    </Box>
                    <Box>
                      <Typography
                        variant="h6"
                        fontWeight={600}
                        color="text.secondary"
                        noWrap
                      >
                        Total Running
                      </Typography>
                      <Typography variant="h4" fontWeight={600}>
                        {courseStats?.totalRunning}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 4, md: 3 }} sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                    <Box
                      sx={{
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        p: 1.5,
                        borderRadius: "20%",
                      }}
                    >
                      <PeopleIcon stroke="#fff" />
                    </Box>
                    <Box>
                      <Typography
                        variant="h6"
                        fontWeight={600}
                        color="text.secondary"
                        noWrap
                      >
                        Fee Collection
                      </Typography>
                      <Typography variant="h4" fontWeight={600}>
                        {courseStats?.feeCollection &&
                        courseStats?.feeCollection >= 1000000
                          ? `$ ${(courseStats.feeCollection / 1000000).toFixed(
                              1
                            )}M`
                          : courseStats?.feeCollection &&
                            courseStats?.feeCollection >= 1000
                          ? `$ ${(courseStats.feeCollection / 1000).toFixed(
                              1
                            )}K`
                          : `$ ${courseStats?.feeCollection}`}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
              <Grid
                container
                spacing={4}
                size={{ xs: 7 }}
                sx={{
                  flex: 1,
                  p: 6,
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "#0A111A",
                  gap: 2,
                  cursor: "pointer",
                  borderRadius: "20px",
                }}
              >
                <BorderColorOutlined sx={{ color: "#fff", fontSize: 20 }} />
                <Typography
                  variant="body2"
                  onClick={() => {
                    router.push(`/courses/${id}`);
                  }}
                >
                  Edit Course
                </Typography>
              </Grid>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                py: 4,
                px: 2,
                gap: 2,
                backgroundColor: "#0A111A",
                borderRadius: "20px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography variant="h5">Available Class Batches</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      backgroundColor: "primary.light",
                      borderRadius: "50%",
                      p: 1,
                      cursor: "pointer",
                    }}
                  >
                    <Tune sx={{ color: "text.secondary", fontSize: 24 }} />
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      backgroundColor: "primary.light",
                      borderRadius: "50%",
                      p: 1,
                      cursor: "pointer",
                    }}
                    onClick={handleOpenSidebar}
                  >
                    <Add sx={{ color: "text.secondary", fontSize: 24 }} />
                  </Box>
                </Box>
              </Box>
              {isSchedulesLoading ? (
                <Skeleton variant="rectangular" height={500} />
              ) : (
                <DataTable
                  columns={columns}
                  data={schedulesData?.data.schedules || []}
                  selectable={false}
                  withActions={true}
                  pagination={schedulesData?.data.pagination}
                  onPageChange={handlePageChange}
                  onRowsPerPageChange={handleRowsPerPageChange}
                  onViewItem={() => {}}
                />
              )}
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                backgroundColor: "#0A111A",
                p: 4,
                borderRadius: "20px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1,
                }}
              >
                <Typography variant="h5">Instructors</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      backgroundColor: "primary.light",
                      borderRadius: "50%",
                      p: 1,
                      cursor: "pointer",
                    }}
                  >
                    <Tune sx={{ color: "text.secondary", fontSize: 24 }} />
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      backgroundColor: "primary.light",
                      borderRadius: "50%",
                      p: 1,
                      cursor: "pointer",
                    }}
                  >
                    <CallMade sx={{ color: "text.secondary", fontSize: 24 }} />
                  </Box>
                </Box>
              </Box>
              {isTutorsLoading ? (
                <Skeleton variant="rectangular" height={500} />
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 4,
                  }}
                >
                  {tutorsData?.data &&
                    tutorsData?.data.map((tutor: any, index) => (
                      <Link
                        href={`/tutors/${tutor._id}/details`}
                        key={tutor._id + index}
                        sx={{ textDecoration: "none", underline: "none" }}
                      >
                        <ProfileCard
                          key={tutor._id + index}
                          name={`${tutor.first_name} ${tutor.last_name}`}
                          completedCourses={70}
                          language={tutor.languages.join(", ")}
                          avatarUrl={tutor.profile_url}
                        />
                      </Link>
                    ))}
                </Box>
              )}
            </Box>
          </>
        )}
      </Box>
      <SubMenu
        items={menuItems}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      />

      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete Course?"
        message="Are you sure you want to delete this schedule? This action cannot be undone."
      />
    </>
  );
};

export default CourseDetailsPage;
