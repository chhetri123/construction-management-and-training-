import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { config } from "@/config/env";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getImageUrl(image_url: string) {
  if (!image_url) return null;

  if (image_url.startsWith("http://") || image_url.startsWith("https://")) {
    return image_url;
  }

  const baseUrl = config.api.baseUrlImage;
  return `${baseUrl}${image_url}`;
}
