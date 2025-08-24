import { config } from "@/config/env";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { differenceInDays, parseISO } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
export function formatTime(time: string) {
  const formatSingleTime = (timeStr: string) => {
    timeStr = timeStr.trim();
    const [hours, minutes] = timeStr.split(":").map(Number);
    const date = new Date();
    date.setHours(hours);
    date.setMinutes(minutes);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  if (time.includes("-")) {
    const [startTime, endTime] = time.split("-");
    return `${formatSingleTime(startTime)} - ${formatSingleTime(endTime)}`;
  }
  return formatSingleTime(time);
}

export function getImageUrl(url: string) {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return `${config.api.imageUrl}${url}`;
}

export const calculateCourseProgress = (
  startDate: string,
  endDate: string
): number => {
  try {
    const start = parseISO(startDate);
    const end = parseISO(endDate);
    const today = new Date();

    if (today < start) return 0;

    if (today > end) return 100;

    const totalDuration = differenceInDays(end, start);
    const elapsedDuration = differenceInDays(today, start);

    const progress = (elapsedDuration / totalDuration) * 100;
    return Math.min(Math.max(progress, 0), 100);
  } catch (error) {
    console.error("Error calculating course progress:", error);
    return 0;
  }
};

export const getCourseStatus = (startDate: string, endDate: string): string => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const today = new Date();

  // Reset hours to compare just the dates
  today.setHours(0, 0, 0, 0);
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  if (today > end) {
    return "Completed";
  }

  if (start.getTime() === today.getTime()) {
    return "Today";
  }

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (start.getTime() === tomorrow.getTime()) {
    return "Tomorrow";
  }

  return formatDate(startDate);
};
