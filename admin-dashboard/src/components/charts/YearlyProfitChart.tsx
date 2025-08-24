"use client";

import { Box, Typography } from "@mui/material";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import { MonthlyRevenue } from "@/types/dashboard.types";
interface YearlyProfitChartProps {
  data: MonthlyRevenue[];
}

const YearlyProfitChart = ({ data }: YearlyProfitChartProps) => {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const chartData = data.map((item) => ({
    month: months[item.month - 1],
    revenue: item.totalRevenue,
    students: item.totalEnrolled,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const { revenue, students } = payload[0].payload;
      return (
        <Box
          sx={{
            bgcolor: "#1A2027",
            p: 2,
            borderRadius: "10px",
            border: "none",
          }}
        >
          <Typography sx={{ mb: 1 }}>{label}</Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Typography sx={{ color: "#F5A524", fontSize: "0.875rem" }}>
              Revenue: $ {revenue}
            </Typography>
            <Typography sx={{ color: "#4B5EAA", fontSize: "0.875rem" }}>
              Students: {students}
            </Typography>
          </Box>
        </Box>
      );
    }
    return null;
  };

  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: "#0F1419",
        borderRadius: "24px",
      }}
    >
      <Box sx={{ height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={chartData} barGap={0}>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "white" }}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "rgba(255, 255, 255, 0.05)" }}
            />
            <Bar
              dataKey="revenue"
              fill="#3E65DA"
              radius={[8, 8, 8, 8]}
              maxBarSize={50}
              yAxisId="revenue"
            />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
};

export default YearlyProfitChart;
