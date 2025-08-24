import React from "react";
import { Course } from "@/types/course.types";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const statusBadgeVariants = cva(
  "inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        // Course statuses
        active: "bg-[#D9F7EF] text-[#219E7A] border border-emerald-200",
        draft: "bg-gray-100 text-gray-800 border border-gray-200",
        upcoming: "bg-blue-100 text-blue-800 border border-blue-200",
        banned: "bg-red-100 text-red-800 border border-red-200",
        deactivated: "bg-gray-100 text-gray-800 border border-gray-200",

        // Published/Unpublished statuses (from your image)
        published: "bg-emerald-100 text-green-800 border border-emerald-200",
        unpublished: "bg-orange-100 text-orange-800 border border-orange-200",

        running: "bg-[#FEE3CD] text-[#FE6D2C] border border-[#FE6D2C]",
        completed: "bg-[#D9F7EF] text-[#219E7A] border border-[#219E7A]",

        // Additional common statuses
        success: "bg-green-100 text-green-800 border border-green-200",
        warning: "bg-yellow-100 text-yellow-800 border border-yellow-200",
        error: "bg-red-100 text-red-800 border border-red-200",
        info: "bg-blue-100 text-blue-800 border border-blue-200",
        registered: "bg-[#D9F7EF] text-[#219E7A] border border-emerald-200",
        notRegistered: "bg-[#FEE3CD] text-[#FFAA16] border border-[#FE6D2C]",

        pending: "bg-yellow-100 text-yellow-800 border border-yellow-200",
        rejected: "bg-red-100 text-red-800 border border-red-200",
        verified: "bg-green-100 text-green-800 border border-green-200",

        // Material UI style alternatives
        primary: "bg-blue-50 text-blue-700 border border-blue-200",
        secondary: "bg-purple-50 text-purple-700 border border-purple-200",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
        lg: "px-4 py-2 text-base",
      },
    },
    defaultVariants: {
      variant: "draft",
      size: "md",
    },
  }
);

export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusBadgeVariants> {
  status?: string;
  children?: React.ReactNode;
}

// Map course statuses to appropriate variants
const getVariantFromStatus = (
  status: string
): VariantProps<typeof statusBadgeVariants>["variant"] => {
  const statusMap: Record<
    string,
    VariantProps<typeof statusBadgeVariants>["variant"]
  > = {
    active: "active",
    draft: "draft",
    upcoming: "upcoming",
    published: "published",
    unpublished: "unpublished",
    running: "running",
    completed: "completed",
    success: "success",
    warning: "warning",
    error: "error",
    info: "info",
    primary: "primary",
    secondary: "secondary",
    registered: "registered",
    notRegistered: "notRegistered",
    pending: "pending",
    rejected: "rejected",
    verified: "verified",
  };

  return statusMap[status.toLowerCase()] || "draft";
};

// Format status text for display
const formatStatusText = (status: string): string => {
  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
};

const StatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ className, variant, size, status, children, ...props }, ref) => {
    const displayVariant =
      variant || (status ? getVariantFromStatus(status) : "draft");
    const displayText = children || (status ? formatStatusText(status) : "");

    return (
      <span
        className={cn(
          statusBadgeVariants({ variant: displayVariant, size, className })
        )}
        ref={ref}
        {...props}
      >
        {displayText}
      </span>
    );
  }
);

StatusBadge.displayName = "StatusBadge";

export { StatusBadge, statusBadgeVariants };

export interface CourseStatusBadgeProps
  extends Omit<StatusBadgeProps, "status" | "children"> {
  status: Course["status"];
  showIcon?: boolean;
}

// Status icons (optional)
const StatusIcons = {
  active: "●",
  draft: "○",
  upcoming: "◐",
} as const;

// Status display text mapping
const StatusLabels = {
  active: "Published",
  draft: "Draft",
  upcoming: "Upcoming",
} as const;

const CourseStatusBadge = React.forwardRef<
  HTMLSpanElement,
  CourseStatusBadgeProps
>(({ status, showIcon = false, ...props }, ref) => {
  const displayText = StatusLabels[status];
  const icon = showIcon ? StatusIcons[status] : "";

  // Map course status to badge variant
  const getStatusVariant = (courseStatus: Course["status"]) => {
    switch (courseStatus) {
      case "active":
        return "published";
      case "draft":
        return "unpublished";
      case "upcoming":
        return "upcoming";
      default:
        return "draft";
    }
  };

  return (
    <StatusBadge ref={ref} variant={getStatusVariant(status)} {...props}>
      {showIcon && <span className="mr-1">{icon}</span>}
      {displayText}
    </StatusBadge>
  );
});
const CourseScheduleStatusBadge = React.forwardRef<
  HTMLSpanElement,
  CourseStatusBadgeProps
>(({ status, showIcon = false, ...props }, ref) => {
  return <StatusBadge ref={ref} status={status} {...props} />;
});

const StudentStatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ status, ...props }, ref) => {
    return <StatusBadge ref={ref} status={status} {...props} />;
  }
);

const KYCStatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ status, ...props }, ref) => {
    return <StatusBadge ref={ref} status={status} {...props} />;
  }
);

CourseStatusBadge.displayName = "CourseStatusBadge";
CourseScheduleStatusBadge.displayName = "CourseScheduleStatusBadge";
StudentStatusBadge.displayName = "StudentStatusBadge";
KYCStatusBadge.displayName = "KYCStatusBadge";
export {
  CourseStatusBadge,
  CourseScheduleStatusBadge,
  StudentStatusBadge,
  KYCStatusBadge,
};
