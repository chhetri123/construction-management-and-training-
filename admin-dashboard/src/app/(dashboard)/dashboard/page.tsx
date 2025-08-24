"use client";

import { Card, Grid, Typography, Box, IconButton, Avatar } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import AddIcon from "@mui/icons-material/Add";
import { useEffect, useState } from "react";
import Calendar from "@/components/Calendar";
import CourseCard from "@/components/dashboard/CourseCard";
import YearlyProfitChart from "@/components/charts/YearlyProfitChart";
import Button from "@/components/ui/Button";
import DataTable from "@/components/ui/DataTable";
import { StudentStatusBadge } from "@/components/ui/StatusBadge";
import { formatDate } from "@/lib/utils";
import MetricCard from "@/components/dashboard/MetricCard";
import {
  useDashboardCourses,
  useDashboardYearlyRevenue,
  useDashboardStudentsMetrics,
} from "@/hooks/useDashboard";
import { useRouter } from "next/navigation";
import { useEnrollments } from "@/hooks/useEnrollments";

const projects = [
  { id: 1, logo: "🔵", color: "#4285F4" },
  { id: 2, logo: "🔴", color: "#EA4335" },
  { id: 3, logo: "🟣", color: "#9C27B0" },
  { id: 4, logo: "🟢", color: "#34A853" },
];

const columns = [
  {
    id: "name",
    label: "Name",
    format: (value: any, row: any) => (
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Avatar
          sx={{
            bgcolor: "primary.main",
            width: 30,
            height: 30,
            mr: 2,
          }}
        >
          {row.user.first_name.charAt(0)}
        </Avatar>
        <Typography variant="subtitle2" fontWeight={500}>
          {row.user.first_name} {row.user.last_name}
        </Typography>
      </Box>
    ),
  },

  {
    id: "createdAt",
    label: "Date of Admission",
    accessorKey: "createdAt",
    format: (value: any, row: any) => formatDate(value),
  },
  {
    id: "courseName",
    label: "Course Name",
    format: (value: any, row: any) => row.course.title,
  },
  {
    id: "language",
    label: "Language",
    format: (value: any, row: any) => row.course.language,
  },
  {
    id: "fee",
    label: "Fee",
    format: (value: any, row: any) => row.course.price,
  },
  {
    id: "status",
    label: "Status",
    format: (value: any, row: any) => (
      <StudentStatusBadge status={row.course.status} />
    ),
  },
];

const DashboardPage = () => {
  const [chartType, setChartType] = useState("courses");
  const router = useRouter();
  const { data: courseStats } = useDashboardCourses();
  const { data: yearlyRevenue } = useDashboardYearlyRevenue(new Date());
  const { data: studentsMetrics } = useDashboardStudentsMetrics(30);
  const { data: enrollments } = useEnrollments({
    page: 1,
    limit: 10,
    sortBy: "createdAt",
    sortOrder: "desc",
  });
  const courses = courseStats?.data || [];
  const yearlyRevenueData = yearlyRevenue?.data.monthlyBreakdown || [];
  const studentsMetricsData = studentsMetrics?.data;
  const data = enrollments?.data.enrollments || [];
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Courses Section */}
        <Grid
          size={{ xs: 12, md: 7 }}
          component="div"
          sx={{
            backgroundColor: "#0A111A",
            p: 3,
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 3,
                width: "100%",
              }}
            >
              <Typography
                variant="h6"
                sx={{ display: "flex", alignItems: "center" }}
              >
                Courses
                <Typography
                  component="span"
                  color="text.secondary"
                  sx={{ ml: 1 }}
                >
                  ({courses.length})
                </Typography>
              </Typography>
              <Box sx={{ display: "flex", gap: 2, flexShrink: 0 }}>
                <IconButton
                  size="small"
                  sx={{
                    width: 40,
                    height: 40,
                    color: "#818181",
                    backgroundColor: "#1B212D",
                  }}
                  onClick={() => router.push("/courses")}
                >
                  <ArrowOutwardIcon />
                </IconButton>
                <IconButton
                  sx={{
                    width: 40,
                    height: 40,
                    color: "#818181",
                    backgroundColor: "#1B212D",
                  }}
                >
                  <AddIcon />
                </IconButton>
              </Box>
            </Box>
            <Box
              sx={{
                width: "100%",
                maxWidth: `${width > 768 ? `${width * 0.5}px` : `700px`}`,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  width: "100%",
                  maxWidth: "100%",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    gap: 2,
                    height: "180px",
                    minWidth: "80px",
                    width: "80px",
                    flexShrink: 0,
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#1B212D",
                    borderRadius: 5,
                    cursor: "pointer",
                  }}
                  onClick={() => router.push("/courses/add-new")}
                >
                  <AddIcon sx={{ fontSize: 30, color: "#F88F21" }} />
                </Box>
                <Box
                  sx={{
                    mb: 2,
                    display: "flex",
                    gap: 2,
                    overflowX: "auto",
                    pb: 2,
                    flex: 1,
                    minWidth: 0,
                    "&::-webkit-scrollbar": {
                      display: "none",
                    },
                    msOverflowStyle: "none", // Hide scrollbar for IE and Edge
                    scrollbarWidth: "none", // Hide scrollbar for Firefox
                    "& > *": {
                      flexShrink: 0,
                    },
                  }}
                >
                  {courses
                    .slice(0, Math.ceil(courses.length / 2))
                    .map((course, index) => (
                      <CourseCard key={index} course={course} />
                    ))}
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  overflowX: "auto",
                  pb: 2,
                  width: "100%",
                  "&::-webkit-scrollbar": {
                    display: "none",
                  },
                  msOverflowStyle: "none", // Hide scrollbar for IE and Edge
                  scrollbarWidth: "none", // Hide scrollbar for Firefox
                  "& > *": {
                    flexShrink: 0,
                  },
                }}
              >
                {courses
                  .slice(Math.ceil(courses.length / 2))
                  .map((course, index) => (
                    <CourseCard key={index} course={course} />
                  ))}
              </Box>
            </Box>
          </Box>
        </Grid>

        {/* Calendar Section */}
        <Grid
          size={{ xs: 12, md: 5 }}
          component="div"
          sx={{ bgcolor: "#0A111A", borderRadius: 2 }}
        >
          <Card sx={{ p: 2, bgcolor: "#0A111A", borderRadius: 2 }}>
            <Calendar />
          </Card>
        </Grid>

        {/* Recent Construction Projects */}
        <Grid
          size={{ xs: 12, md: 5 }}
          component="div"
          sx={{ bgcolor: "#0A111A", borderRadius: 2, p: 2 }}
        >
          <Typography variant="h6" sx={{ mb: 2 }}>
            Recent Construction Projects
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {projects.map((project) => (
              <Card
                key={project.id}
                sx={{
                  p: 2,
                  display: "flex",
                  alignItems: "center",
                  color: "white",
                  justifyContent: "space-between",
                  borderBottom: "1px solid #282E38",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: project.color,
                      fontSize: "1.5rem",
                    }}
                  >
                    {project.logo}
                  </Box>
                  <Box>
                    <Typography variant="body1">
                      XYZ Company Pvt. Ltd
                    </Typography>
                    <Typography variant="caption">
                      Hong Kong Island, Hongkong
                    </Typography>
                  </Box>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ bgcolor: "#F9A825", px: 1, borderRadius: 1 }}
                  >
                    23
                  </Typography>
                  <Typography variant="caption">No. of Workers</Typography>
                </Box>
              </Card>
            ))}
          </Box>
        </Grid>

        <Grid
          size={{ xs: 12, md: 7 }}
          component="div"
          sx={{
            bgcolor: "#0A111A",
            borderRadius: 2,
            p: 2,
            px: 4,
          }}
        >
          <Typography variant="h6" sx={{ mb: 2 }}>
            Yearly Profit
          </Typography>
          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <Button
              color="primary"
              sx={{
                padding: "10px 20px",
                borderRadius: 4,
                backgroundColor:
                  chartType === "courses" ? "#F88F21" : "#1B212D",
              }}
              onClick={() => setChartType("courses")}
            >
              Courses
            </Button>
            <Button
              color="primary"
              sx={{
                padding: "10px 20px",
                borderRadius: 4,
                backgroundColor:
                  chartType === "construction" ? "#F88F21" : "#1B212D",
              }}
              onClick={() => setChartType("construction")}
            >
              Construction
            </Button>
          </Box>

          {
            chartType === "courses" ? (
              <YearlyProfitChart data={yearlyRevenueData || []} />
            ) : null
            // <YearlyProfitChart data={profitData} />
          }
        </Grid>
        <Grid size={{ xs: 12 }} container sx={{ gap: 2 }}>
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{
              bgcolor: "#0A111A",
            }}
          >
            <MetricCard
              title="Total Students"
              value={studentsMetricsData?.metrices?.totalStudents || 0}
              percentageIncrease={`${
                studentsMetricsData?.metrices?.totalStudentPercentIncrease || 0
              }%`}
              daysText={`${studentsMetricsData?.days} Days`}
              progressColor="#F88F21"
              progressPercentage={
                studentsMetricsData?.metrices?.totalStudentPercentIncrease || 0
              }
            />
          </Grid>
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{
              bgcolor: "#0A111A",
            }}
          >
            <MetricCard
              title="New Students"
              value={studentsMetricsData?.metrices?.totalNewStudent || 0}
              percentageIncrease={`${
                studentsMetricsData?.metrices?.newStudentsPercentIncrease || 0
              }%`}
              daysText={`${studentsMetricsData?.days} Days`}
              progressColor="#3E65DA"
              progressPercentage={
                studentsMetricsData?.metrices?.newStudentsPercentIncrease || 0
              }
            />
          </Grid>
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{
              bgcolor: "#0A111A",
            }}
          >
            <MetricCard
              title="Total Courses"
              value={studentsMetricsData?.metrices?.totalCourses || 0}
              percentageIncrease={`${
                studentsMetricsData?.metrices?.coursePercentIncrease || 0
              }%`}
              daysText={`${studentsMetricsData?.days} Days`}
              progressColor="#4CAF50"
              progressPercentage={
                studentsMetricsData?.metrices?.coursePercentIncrease || 0
              }
            />
          </Grid>
          <Grid size={{ xs: 12, md: 3 }} sx={{ bgcolor: "#0A111A" }}>
            <MetricCard
              title="Fees Collection"
              value={`$ ${
                studentsMetricsData?.metrices?.totalfeeCollection || 0
              }`}
              percentageIncrease={`${
                studentsMetricsData?.metrices?.feeCollectionPercentIncrease || 0
              }%`}
              daysText={`${studentsMetricsData?.days} Days`}
              progressColor="#00BCD4"
              progressPercentage={
                studentsMetricsData?.metrices?.feeCollectionPercentIncrease || 0
              }
            />
          </Grid>
        </Grid>

        <Grid
          size={{ xs: 12 }}
          component="div"
          sx={{ bgcolor: "#0A111A", borderRadius: 2, p: 4 }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h5" sx={{ mb: 2 }}>
              New Students
            </Typography>
            <IconButton
              size="small"
              sx={{
                width: 40,
                height: 40,
                color: "#818181",
                backgroundColor: "#1B212D",
              }}
              onClick={() => router.push("/students")}
            >
              <ArrowOutwardIcon />
            </IconButton>
          </Box>

          {data && data.length > 0 ? (
            <DataTable
              columns={columns}
              data={data}
              withActions={true}
              selectable={false}
            />
          ) : (
            <Typography variant="body1" sx={{ textAlign: "center" }}>
              No data found
            </Typography>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
