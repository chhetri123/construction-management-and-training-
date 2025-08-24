"use client";

import {
  Box,
  Typography,
  Card,
  CardContent,
  Divider,
  Chip,
  IconButton,
  Button as MuiButton,
  Tab,
  Tabs,
} from "@mui/material";
import Button from "@/components/ui/Button";
import AddIcon from "@mui/icons-material/Add";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditIcon from "@mui/icons-material/Edit";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useState } from "react";

const remindersData = [
  {
    id: 1,
    title: "Review Course Content",
    description: "Review and update the content for Web Development course",
    date: "2023-09-22",
    time: "10:00 AM",
    priority: "High",
    status: "Pending",
  },
  {
    id: 2,
    title: "Staff Meeting",
    description:
      "Monthly staff meeting to discuss progress and new initiatives",
    date: "2023-09-23",
    time: "02:30 PM",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: 3,
    title: "New Course Launch",
    description: "Prepare for the launch of the new Data Science course",
    date: "2023-09-25",
    time: "09:00 AM",
    priority: "High",
    status: "Pending",
  },
  {
    id: 4,
    title: "Student Feedback Review",
    description:
      "Go through the feedback provided by students and implement necessary changes",
    date: "2023-09-24",
    time: "11:30 AM",
    priority: "Low",
    status: "Completed",
  },
  {
    id: 5,
    title: "Content Creation Workshop",
    description: "Conduct a workshop for content creators to improve quality",
    date: "2023-09-26",
    time: "03:00 PM",
    priority: "Medium",
    status: "Completed",
  },
];

type ReminderStatus = "Pending" | "Completed";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`reminder-tabpanel-${index}`}
      aria-labelledby={`reminder-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

export default function ReminderPage() {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "error";
      case "Medium":
        return "warning";
      case "Low":
        return "success";
      default:
        return "default";
    }
  };

  const filteredReminders = (status: ReminderStatus) => {
    return remindersData.filter((reminder) => reminder.status === status);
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
          Reminders
        </Typography>
        <Button variant="primary" startIcon={<AddIcon />} size="medium">
          Add Reminder
        </Button>
      </Box>

      <Card sx={{ mb: 4, boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            aria-label="reminder tabs"
          >
            <Tab label={`Pending (${filteredReminders("Pending").length})`} />
            <Tab
              label={`Completed (${filteredReminders("Completed").length})`}
            />
          </Tabs>
        </Box>

        <TabPanel value={tabValue} index={0}>
          {filteredReminders("Pending").map((reminder) => (
            <ReminderCard key={reminder.id} reminder={reminder} />
          ))}

          {filteredReminders("Pending").length === 0 && (
            <Box sx={{ textAlign: "center", py: 4 }}>
              <Typography color="textSecondary">
                No pending reminders found.
              </Typography>
            </Box>
          )}
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          {filteredReminders("Completed").map((reminder) => (
            <ReminderCard key={reminder.id} reminder={reminder} />
          ))}

          {filteredReminders("Completed").length === 0 && (
            <Box sx={{ textAlign: "center", py: 4 }}>
              <Typography color="textSecondary">
                No completed reminders found.
              </Typography>
            </Box>
          )}
        </TabPanel>
      </Card>
    </Box>
  );
}

interface ReminderCardProps {
  reminder: {
    id: number;
    title: string;
    description: string;
    date: string;
    time: string;
    priority: string;
    status: string;
  };
}

function ReminderCard({ reminder }: ReminderCardProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "error";
      case "Medium":
        return "warning";
      case "Low":
        return "success";
      default:
        return "default";
    }
  };

  return (
    <Card
      sx={{
        mb: 2,
        boxShadow: "none",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: "8px",
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight={500} gutterBottom>
              {reminder.title}
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
              {reminder.description}
            </Typography>
          </Box>
          <Chip
            label={reminder.priority}
            size="small"
            color={getPriorityColor(reminder.priority) as any}
            sx={{ borderRadius: "4px" }}
          />
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <AccessTimeIcon
              fontSize="small"
              sx={{ color: "text.secondary", mr: 1 }}
            />
            <Typography variant="body2" color="textSecondary">
              {reminder.date} at {reminder.time}
            </Typography>
          </Box>

          <Box>
            {reminder.status === "Pending" ? (
              <>
                <IconButton size="small" sx={{ color: "success.main" }}>
                  <CheckCircleOutlineIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" sx={{ color: "primary.main" }}>
                  <EditIcon fontSize="small" />
                </IconButton>
              </>
            ) : null}
            <IconButton size="small" sx={{ color: "text.secondary" }}>
              <DeleteOutlineIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
