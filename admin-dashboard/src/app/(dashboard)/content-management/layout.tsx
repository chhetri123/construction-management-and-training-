"use client";

import { ReactNode, useState } from "react";
import {
  Box,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Collapse,
  useTheme,
} from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

const navSections = [
  {
    title: "Training",
    items: [
      { text: "Home page", path: "/content-management/training/home" },
      { text: "About Us", path: "/content-management/training/about" },
      { text: "Gallery", path: "/content-management/training/gallery" },
      { text: "Vacancies & Careers", path: "/content-management/training/career" },
      { text: "Job Application", path: "/content-management/training/job-application" },
      { text: "Testimonial", path: "/content-management/training/testimonial" },
      { text: "Terms & Conditions", path: "/content-management/training/terms-and-conditions" },
      { text: "Privacy Policy", path: "/content-management/training/privacy-policy" },
      { text: "Contact Us", path: "/content-management/training/contact-us" },
      { text: "FAQ", path: "/content-management/training/faq" },
      { text: "Latest News", path: "/content-management/training/news" },
    ],
  },
  {
    title: "Construction",
    items: [
      { text: "Home page", path: "/content-management/construction/home" },
      { text: "Who We Are", path: "/content-management/construction/who-we-are" },
      { text: "What We Offer", path: "/content-management/construction/what-we-offer" },
      { text: "Projects", path: "/content-management/construction/projects" },
      { text: "Testimonial", path: "/content-management/construction/testimonial" },
    ],
  },
];

export default function ContentManagementLayout({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const pathname = usePathname();

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100%" }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: 250,
          flexShrink: 0,
          bgcolor: "#0A111A",
          borderRight: `1px solid ${theme.palette.divider}`,
          height: "100vh",
          position: "fixed",
          left: 120,
          top: 10,
          pt: 2,
          overflowY: "auto",
          scrollbarWidth: "none", // Firefox
          msOverflowStyle: "none", // IE
          "&::-webkit-scrollbar": {
            display: "none",
          },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            px: 3,
            py: 2,
            color: theme.palette.text.primary,
            fontWeight: 600,
          }}
        >
          Content Management
        </Typography>

        <List sx={{ px: 2 }}>
          {navSections.map((section) => {
            const isOpen = openSections[section.title] || false;
            return (
              <Box key={section.title} sx={{ mb: 2 }}>
                <ListItemButton
                  onClick={() => toggleSection(section.title)}
                  sx={{ px: 1, borderRadius: 1 }}
                >
                  <ListItemText
                    primary={
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontSize: 13,
                          textTransform: "uppercase",
                          fontWeight: 600,
                          color: "#888",
                        }}
                      >
                        {section.title}
                      </Typography>
                    }
                  />
                  {isOpen ? <ExpandLess sx={{ color: "#aaa" }} /> : <ExpandMore sx={{ color: "#aaa" }} />}
                </ListItemButton>

                <Collapse in={isOpen} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {section.items.map((item) => {
                      const isActive = pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          href={item.path}
                          style={{ textDecoration: "none" }}
                        >
                          <ListItemButton
                            sx={{
                              pl: 3,
                              mb: 0.5,
                              borderRadius: 0.5,
                              bgcolor: isActive ? "#F88F21" : theme.palette.background.default,
                              "&:hover": {
                                bgcolor: isActive ? "#F88F21" : "#ffe0b2",
                              },
                            }}
                          >
                            <ListItemText
                              primary={item.text}
                              primaryTypographyProps={{
                                fontSize: 14,
                                color: theme.palette.text.primary,
                              }}
                            />
                          </ListItemButton>
                        </Link>
                      );
                    })}
                  </List>
                </Collapse>
              </Box>
            );
          })}
        </List>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          ml: "250px",
          minHeight: "100vh",
          bgcolor: theme.palette.background.default,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
