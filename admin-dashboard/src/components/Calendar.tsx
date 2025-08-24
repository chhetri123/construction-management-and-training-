"use client";

import {
  Box,
  Grid,
  Typography,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Tooltip,
  Link,
} from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  addMonths,
  subMonths,
  parseISO,
} from "date-fns";
import { useState } from "react";
import { useDashboardCalendar } from "@/hooks/useDashboard";
import { CalendarEvent } from "@/types/dashboard.types";
import { getImageUrl } from "@/lib/utils";
import Image from "next/image";

const getStatusColor = (scheduleCount: number): string => {
  if (scheduleCount === 0) return "transparent";
  if (scheduleCount === 1) return "#243D7D"; // green
  if (scheduleCount === 2) return "#FF7E22"; // orange
  if (scheduleCount === 3) return "#2A9436"; // green
  return "#9A2929"; // red for 4 or more
};

const getInitialsFromTitle = (title: string): string => {
  return title
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
};

const Calendar = () => {
  const [date, setDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<CalendarEvent | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const { data: calendarData } = useDashboardCalendar(date);
  const schedules = calendarData?.data || [];

  const start = startOfMonth(date);
  const end = endOfMonth(date);
  const days = eachDayOfInterval({ start, end });

  const handlePrevMonth = () => setDate(subMonths(date, 1));
  const handleNextMonth = () => setDate(addMonths(date, 1));

  const handleDayClick = (daySchedule: CalendarEvent | null) => {
    if (daySchedule && daySchedule.schedules.length > 0) {
      setSelectedDay(daySchedule);
      setDialogOpen(true);
    }
  };

  return (
    <Box sx={{ color: "white", p: 1 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 500 }}>
          {format(date, "MMMM yyyy")}
        </Typography>
        <Box sx={{ display: "flex", gap: 2 }}>
          <IconButton
            onClick={handlePrevMonth}
            sx={{
              color: "#818181",
              backgroundColor: "transparent",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.1)",
              },
            }}
          >
            <ChevronLeft sx={{ fontSize: 32 }} />
          </IconButton>
          <IconButton
            onClick={handleNextMonth}
            sx={{
              color: "#818181",
              backgroundColor: "transparent",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.1)",
              },
            }}
          >
            <ChevronRight sx={{ fontSize: 32 }} />
          </IconButton>
        </Box>
      </Box>

      <Grid container spacing={1} columns={7} sx={{ mb: 2 }}>
        {Array.from({ length: start.getDay() }).map((_, index) => (
          <Grid size={{ xs: 1 }} key={`empty-${index}`}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            />
          </Grid>
        ))}

        {days.map((day) => {
          const formattedDate = format(day, "yyyy-MM-dd");
          const daySchedule = schedules.find((s) => s.date === formattedDate);
          const isCurrentMonth = isSameMonth(day, date);

          return (
            <Grid size={{ xs: 1 }} key={day.toISOString()}>
              <Box
                sx={{
                  height: 70,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Box
                  onClick={() => handleDayClick(daySchedule || null)}
                  sx={{
                    position: "relative",
                    width: "100%",
                    maxWidth: 100,
                    height: 70,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: daySchedule?.schedules.length
                      ? "pointer"
                      : "default",
                    opacity: isCurrentMonth ? 1 : 0.3,
                    border: `2px solid ${getStatusColor(
                      daySchedule?.schedules.length || 0
                    )}`,
                    borderRadius: "20px",
                    bgcolor: "#1E292D",
                    p: 1,
                  }}
                >
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 500,
                      mb: 1,
                      zIndex: 1,
                      fontSize: "0.9rem",
                      position: "absolute",
                      top: "20%",
                      left: "25%",
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    {format(day, "d")}
                  </Typography>
                  {daySchedule && daySchedule.schedules.length > 0 && (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        alignItems: "flex-end",
                        height: "100%",
                        gap: 0.5,
                        zIndex: 1,
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        {daySchedule.schedules
                          .slice(0, 3)
                          .map((schedule, index) => (
                            <Image
                              key={`${schedule._id}-${index}`}
                              src={getImageUrl(schedule.profile)}
                              alt={schedule.courseTitle}
                              width={16}
                              height={16}
                              className={` w-5 h-5 rounded-full object-cover border-[0.5px] border-white ${
                                index > 0 ? "-ml-2" : ""
                              }`}
                            />
                          ))}
                      </Box>
                    </Box>
                  )}
                </Box>
              </Box>
            </Grid>
          );
        })}
      </Grid>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        PaperProps={{
          sx: {
            backgroundColor: "#1B212D",
            color: "white",
            borderRadius: "16px",
            minWidth: "300px",
          },
        }}
      >
        <DialogTitle>
          Schedule for{" "}
          {selectedDay && format(parseISO(selectedDay.date), "MMMM d, yyyy")}
        </DialogTitle>
        <DialogContent>
          <List>
            {selectedDay?.schedules.map((schedule, index) => (
              <ListItem key={`${schedule._id}-${index}`}>
                <Link href={`/tutors/${schedule.tutorId}/details`}>
                  <ListItemAvatar>
                    {schedule.profile ? (
                      <Box sx={{ position: "relative", width: 40, height: 40 }}>
                        <Image
                          width={40}
                          height={40}
                          className="rounded-full object-cover"
                          alt={schedule.courseTitle}
                          src={getImageUrl(schedule.profile)}
                          style={{
                            border: "2px solid rgba(255, 255, 255, 0.1)",
                            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
                          }}
                        />
                      </Box>
                    ) : (
                      <Avatar
                        sx={{ bgcolor: "#666", width: 30, height: 30 }}
                        alt={schedule.courseTitle}
                      >
                        {getInitialsFromTitle(schedule.courseTitle)}
                      </Avatar>
                    )}
                  </ListItemAvatar>
                </Link>

                <Link
                  href={`/courses/${schedule.courseId}/details`}
                  sx={{ textDecoration: "none" }}
                >
                  <ListItemText
                    primary={schedule.courseTitle}
                    sx={{
                      color: "white",
                    }}
                    secondary={
                      <Typography sx={{ color: "rgba(255,255,255,0.7)" }}>
                        {schedule.time}
                      </Typography>
                    }
                  />
                </Link>
              </ListItem>
            ))}
          </List>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Calendar;
