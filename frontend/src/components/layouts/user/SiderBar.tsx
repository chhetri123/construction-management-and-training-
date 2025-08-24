"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { User, Book, Bell, Key } from "lucide-react";
const sidebarLinks = [
  {
    label: "My Profile",
    href: "/training/user/profile",
    icon: <User />,
  },
  {
    label: "My Course",
    href: "/training/user/course",
    icon: <Book />,
  },
  {
    label: "Notification",
    href: "/training/user/notification",
    icon: <Bell />,
  },
  {
    label: "Change Password",
    href: "/training/user/change-password",
    icon: <Key />,
  },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-64 flex flex-row lg:flex-col gap-2 xl:min-h-[80vh] lg:border-r-[0.5px] lg:border-black-20 py-4 xl:py-14 lg:pr-10 justify-between lg:justify-normal sticky top-0 bg-white">
      {sidebarLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "xl:px-6 py-3 px-4 rounded-full text-base font-semibold transition-colors flex flex-row items-center gap-2",
            pathname === link.href
              ? "bg-secondary text-white"
              : "text-black-80 hover:bg-gray-100"
          )}
        >
          <span className="lg:hidden">{link.icon}</span>
          <span className="md:block hidden">{link.label}</span>
        </Link>
      ))}
    </aside>
  );
};
