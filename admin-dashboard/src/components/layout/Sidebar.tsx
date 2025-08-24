"use client";

import { useState } from "react";
import { List, ListItemIcon, Box } from "@mui/material";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useTheme } from "@mui/material/styles";
import {
  DocumentIcon,
  FileIcon,
  HeplIcon,
  People3Icon,
  RolesIcon,
  UserSearchIcon,
  WorkIcon,
  WorkProfile2Icon,
} from "@/assets/icons";

type NavItem = {
  text: string;
  icon: React.ReactNode;
  path: string;
  children?: { text: string; path: string }[];
};

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const theme = useTheme();
  const handleClick = (text: string) => {
    setOpen((prev) => ({ ...prev, [text]: !prev[text] }));
  };

  const navItems: NavItem[] = [
    {
      text: "Quotas",
      icon: <WorkIcon className="w-6 h-6" />,
      path: "/construction/quotas",
    },
    {
      text: "Content Management",
      icon: <DocumentIcon className="w-6 h-6" />,
      path: "/content-management/training/home",
    },
    // {
    //   text: "Profile",
    //   icon: <WorkProfile2Icon className="w-6 h-6" />,
    //   path: "",
    // },
    // {
    //   text: "Courses",
    //   icon: <People3Icon className="w-6 h-6" />,
    //   path: "",
    //   children: [
    //     { text: "All Courses", path: "/courses" },
    //     { text: "Add Course", path: "/courses/add" },
    //     { text: "Categories", path: "/courses/categories" },
    //   ],
    // },
    // {
    //   text: "Reminder",
    //   icon: <DocumentIcon className="w-6 h-6" />,
    //   path: "",
    // },
    // {
    //   text: "Documentation",
    //   icon: <FileIcon className="w-6 h-6" />,
    //   path: "",
    // },
    // {
    //   text: "Settings",
    //   icon: <UserSearchIcon className="w-6 h-6" />,
    //   path: "",
    // },
  ];

  const navItems2: NavItem[] = [
    // {
    //   text: "Users",
    //   icon: <RolesIcon className="w-6 h-6" />,
    //   path: "",
    // },
    {
      text: "Help",
      icon: <HeplIcon className="w-6 h-6" />,
      path: "",
    },
  ];

  return (
    <List
      sx={{
        p: 0,
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        mt: 2,
        justifyContent: "space-between",
        alignItems: "center",
        "& > :first-of-type": {
          flex: "0 0 auto",
        },
        "& > :last-child": {
          marginTop: "auto",
          pb: 4,
        },
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {navItems.map((item) => {
          const isActive =
            pathname === item.path || pathname?.startsWith(`${item.path}/`);

          return (
            <Box
              key={item.text}
              style={{
                width: "55px",
                height: "55px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: "50%",
                backgroundColor: theme.palette.primary.light,
              }}
            >
              <Link
                href={item.path}
                style={{
                  textDecoration: "none",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? "#ff9800" : theme.palette.text.secondary,
                    height: 60,
                    margin: "auto",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {item.icon}
                </ListItemIcon>
              </Link>

              {/* {hasChildren && (
              <Collapse in={open[item.text]} timeout="auto" unmountOnExit>
                <List disablePadding>
                  {item.children!.map((child) => {
                    const isChildActive = pathname === child.path;

                    return (
                      <Link
                        key={child.text}
                        href={child.path}
                        style={{
                          textDecoration: "none",
                          width: "100%",
                          color: "inherit",
                        }}
                      >
                        <ListItemButton
                          sx={{
                            pl: 7,
                            bgcolor: isChildActive
                              ? "rgba(255,255,255,0.1)"
                              : "transparent",
                            "&:hover": {
                              bgcolor: "rgba(255,255,255,0.05)",
                            },
                          }}
                        >
                          <ListItemText
                            primary={child.text}
                            primaryTypographyProps={{ fontSize: 14 }}
                          />
                        </ListItemButton>
                      </Link>
                    );
                  })}
                </List>
              </Collapse>
            )} */}
            </Box>
          );
        })}
      </Box>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {navItems2.map((item) => {
          const isActive =
            pathname === item.path || pathname?.startsWith(`${item.path}/`);

          return (
            <Box
              key={item.text}
              style={{
                width: "55px",
                height: "55px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: "50%",
                backgroundColor: theme.palette.primary.light,
              }}
            >
              <Link
                href={item.path}
                style={{
                  textDecoration: "none",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? "#ff9800" : theme.palette.text.secondary,
                    height: 60,
                    margin: "auto",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {item.icon}
                </ListItemIcon>
              </Link>
            </Box>
          );
        })}
      </Box>
    </List>
  );
}
