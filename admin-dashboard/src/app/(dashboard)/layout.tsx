"use client";

import { ReactNode } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { dashboardTheme } from "@/config/theme";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { usePathname } from "next/navigation";
export default function Layout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isSignInPage = pathname === "/signin";

  if (isSignInPage) {
    return (
      <ThemeProvider theme={dashboardTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    );
  }

  const content = (
    <ThemeProvider theme={dashboardTheme}>
      <CssBaseline />
      <DashboardLayout>{children}</DashboardLayout>
    </ThemeProvider>
  );

  return <ProtectedRoute>{content}</ProtectedRoute>;
}
