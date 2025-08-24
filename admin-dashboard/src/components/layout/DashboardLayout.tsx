"use client";

import React, { ReactNode, useState } from "react";
import logo from "@/assets/logo.png";
import Image from "next/image";
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Avatar,
  useTheme,
  useMediaQuery,
  Menu,
  MenuItem,
  Divider,
} from "@mui/material";
import MessageIcon from "@mui/icons-material/Message";
import Sidebar from "./Sidebar";

import DashboardIcon from "@mui/icons-material/Dashboard";
import { CourseIcon, TutorIcon, UserIcon } from "@/assets/icons";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AddIcon from "@mui/icons-material/Add";
import SecurityIcon from "@mui/icons-material/Security";
import LogoutIcon from "@mui/icons-material/Logout";
import Button from "../ui/Button";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/AuthContext";
import { toast } from "react-hot-toast";

const drawerWidth = 100;

type NavItem = {
  text: string;
  icon: React.ReactElement<{ stroke?: string }>;
  path: string;
  children?: { text: string; path: string }[];
};

const navItems: NavItem[] = [
  {
    text: "Dashboard",
    icon: <DashboardIcon sx={{ fontSize: 24 }} />,
    path: "/dashboard",
  },
  {
    text: "Students",
    icon: <UserIcon className="w-6 h-6" />,
    path: "/students",
  },
  {
    text: "Courses",
    icon: <CourseIcon className="w-6 h-6" />,
    path: "/courses",
    children: [
      { text: "All Courses", path: "/courses" },
      { text: "Add Course", path: "/courses/add" },
      { text: "Categories", path: "/courses/categories" },
    ],
  },
  {
    text: "KYC",
    icon: <SecurityIcon sx={{ fontSize: 24 }} />,
    path: "/kyc",
  },
  {
    text: "Tutor",
    icon: <TutorIcon className="w-6 h-6" />,
    path: "/tutors",
  },
];

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [open, setOpen] = useState(true);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  useState(() => {
    if (isMobile) {
      setOpen(false);
    }
  });

  const handleDrawerToggle = () => {
    setOpen(!open);
  };

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    router.push("/signin");
    handleProfileMenuClose();
  };

  return (
    <Box
      sx={{
        display: "flex",
        bgcolor: theme.palette.background.default,
        zIndex: 2,
      }}
    >
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${open ? drawerWidth : 0}px)` },
          ml: { sm: `${open ? drawerWidth : 0}px` },
          bgcolor: theme.palette.background.default,
          boxShadow: "none",
          zIndex: 10,
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between", padding: "10px 0px" }}>
          {/* <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton> */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 3,
              height: "auto",
            }}
          >
            {navItems.map((item) => {
              const isActive =
                pathname === item.path || pathname?.startsWith(`${item.path}/`);
              return (
                <Button
                  key={item.text}
                  variant={isActive ? "primary" : "secondary"}
                  color="inherit"
                  sx={{ height: "auto" }}
                  onClick={() => router.push(item.path)}
                >
                  <Typography
                    variant="h6"
                    noWrap
                    component="div"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: isActive
                        ? theme.palette.text.primary
                        : theme.palette.text.secondary,
                      fontSize: 14,
                      padding: "6px 6px",
                    }}
                  >
                    {React.cloneElement(item.icon, {
                      stroke: isActive ? "#fff" : undefined,
                    })}
                    {item.text}
                  </Typography>
                </Button>
              );
            })}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 1 }}>
            {/* <Button
              variant={"secondary"}
              color="inherit"
              sx={{ height: "auto" }}
              // onClick={() => router.push(item.path)}
            >
              <Typography
                variant="h6"
                noWrap
                component="div"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  color: theme.palette.text.secondary,
                  fontSize: 14,
                  padding: "8px 6px",
                }}
              >
                <AddIcon />
                Add New
              </Typography>
            </Button> */}
            {/* }

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <IconButton sx={{ color: theme.palette.text.secondary }}>
                <Badge badgeContent={3} color="error">
                  <MessageIcon />
                </Badge>
              </IconButton>
              <IconButton sx={{ color: theme.palette.text.secondary }}>
                <Badge badgeContent={1} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Box> */}

            <Box sx={{ display: "flex", alignItems: "center", ml: 2 }}>
              <IconButton sx={{ p: 0 }} onClick={handleProfileMenuOpen}>
                <Avatar
                  alt={`${user?.first_name} ${user?.last_name}`}
                  sx={{
                    bgcolor: theme.palette.primary.main,
                    fontSize: "1rem",
                    fontWeight: 500,
                    color: "#fff",
                    width: 50,
                    height: 50,
                  }}
                >
                  {user?.first_name?.[0]}
                  {user?.last_name?.[0]}
                </Avatar>
              </IconButton>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleProfileMenuClose}
        onClick={handleProfileMenuClose}
        PaperProps={{
          sx: {
            mt: 1.5,
            minWidth: 200,
            backgroundColor: "#1B212D",
            border: "1px solid #282E38",
            "& .MuiMenuItem-root": {
              typography: "body2",
              borderRadius: 0,
              mx: 1,
              my: 0.5,
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.05)",
              },
            },
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <MenuItem
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "start",
            alignItems: "start",
          }}
        >
          <Typography variant="body1" noWrap component="div">
            {user?.first_name} {user?.last_name}
          </Typography>
          <Typography variant="subtitle2" noWrap component="div">
            {user?.email}
          </Typography>
        </MenuItem>
        {/* <Divider sx={{ my: 1, borderColor: "#282E38" }} /> */}
        <MenuItem onClick={handleLogout} sx={{ color: "#FF4842" }}>
          <LogoutIcon sx={{ mr: 2, fontSize: 20 }} />
          Logout
        </MenuItem>
      </Menu>

      <Drawer
        variant={isMobile ? "temporary" : "persistent"}
        open={open}
        onClose={handleDrawerToggle}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            bgcolor: theme.palette.background.default,
          },
        }}
      >
        <Toolbar sx={{ justifyContent: "center", mt: 1 }}>
          <Box
            sx={{
              width: "200px",
            }}
          >
            <Image src={logo} alt="AV Logo" width={150} height={150} />
          </Box>
        </Toolbar>
        <Sidebar />
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        {children}
      </Box>
    </Box>
  );
}
