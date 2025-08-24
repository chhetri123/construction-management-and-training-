"use client";

import { Sidebar } from "@/components/layouts/user/SiderBar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <div className="section-width">
        <div className="flex flex-col lg:flex-row ">
          <Sidebar />
          <div className="flex-1 py-8 w-full">{children}</div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
