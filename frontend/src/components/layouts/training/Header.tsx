"use client";
import LogoSVG from "@/assets/logo.svg";
import { Button } from "@/components/ui/Button";
import { MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers/AuthContext";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/Avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/Dropdown-menu";
import { ChevronDown, User, LogOut } from "lucide-react";
import { getImageUrl } from "@/lib/utils";
import { cn } from "@/lib/utils";

const NavLinks = [
  // { name: "Who We Are", link: "/training/who-we-are" },
  // { name: "What We Do", link: "/training/what-we-do" },
  { name: "About Us", link: "/training/about-us" },

  {
    name: "Courses",
    link: "/training/courses",
    sublink: [],
  },
  { name: "Gallery", link: "/training/gallery" },
  { name: "Career", link: "/training/career" },
  { name: "Contact Us", link: "/training/contact-us" },
];

const Header = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push("/training/signin");
  };

  return (
    <>
      {pathname !== "/courses" && (
        <div className="bg-secondary px-1 py-2">
          <div className="flex flex-row items-center gap-4 justify-between section-width">
            <Button
              variant="transparent"
              className="py-1 text-xs px-3 font-light"
            >
              Staff Login
            </Button>
          </div>
        </div>
      )}
      <header className="bg-white h-20 shadow-[0px_6px_30px_0px_rgba(0,0,0,0.06)]">
        <div className="w-full section-width py-3 flex flex-row gap-3 justify-between items-center">
          <Link href="/training" className="block w-16 h-14 relative">
            <Image
              src={LogoSVG}
              alt="Company Logo"
              fill
              className="object-contain"
              priority={true}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex flex-row gap-10 items-center justify-center">
            {NavLinks.map((link) => {
              const pathname = usePathname();
              const isActive = pathname === link.link;

              return (
                <Link
                  key={link.name}
                  href={link.link}
                  className={cn(
                    "text-sm transition-colors font-medium",
                    isActive ? "text-orange-500" : "text-black-80"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          <div className="hidden lg:flex flex-row gap-3 items-center justify-center">
            {!isAuthenticated && !user ? (
              <>
                <Button
                  variant="outline"
                  onClick={() => router.push("/training/register")}
                >
                  Sign Up
                </Button>
                <Button
                  size="default"
                  className="py-3"
                  onClick={() => router.push("/training/signin")}
                >
                  Sign In
                </Button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-2 bg-[#E5F2FF] py-[9px] px-4 rounded-full">
                    {user?.profile_url ? (
                      <Image
                        src={getImageUrl(user?.profile_url || "") || ""}
                        alt="Profile"
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                    ) : (
                      <Avatar>
                        <AvatarFallback className="bg-[#1A446C] text-white font-bold text-sm">
                          {user?.first_name?.charAt(0)}
                          {user?.last_name?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <div className="flex flex-col items-start">
                      <span className="font-medium">
                        {user?.first_name} {user?.last_name}
                      </span>
                    </div>
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-48 bg-white border-none "
                  >
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => router.push("/training/user/profile")}
                    >
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-red-600"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <Button
            variant="outline"
            className="lg:hidden p-2 border-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <MenuIcon className="w-10 h-10" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white absolute left-0 right-0 shadow-lg py-4 px-4 z-50">
            <div className="flex flex-col gap-4">
              {NavLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.link}
                  className="text-sm text-black-80 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
                {!isAuthenticated ? (
                  <>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => router.push("/training/register")}
                    >
                      Sign Up
                    </Button>
                    <Button
                      size="default"
                      className="py-3 w-full"
                      onClick={() => router.push("/training/signin")}
                    >
                      Sign In
                    </Button>
                  </>
                ) : (
                  <div className="flex flex-col items-start justify-start gap-4">
                    <Button
                      variant="outline"
                      className="w-[180px]"
                      onClick={handleLogout}
                    >
                      Logout
                    </Button>
                    <DropdownMenu>
                      <div className="flex  bg-[#E5F2FF] py-[9px] px-4 rounded-full">
                        <DropdownMenuTrigger className="flex items-center gap-2 w-full">
                          {user?.profile_url ? (
                            <Image
                              src={getImageUrl(user?.profile_url || "") || ""}
                              alt="Profile"
                              width={32}
                              height={32}
                              className="rounded-full"
                            />
                          ) : (
                            <Avatar>
                              <AvatarFallback className="bg-[#1A446C] text-white font-bold text-sm">
                                {user?.first_name?.charAt(0)}
                                {user?.last_name?.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                          )}

                          <div className="flex flex-col items-start">
                            <span className="font-medium">
                              {user?.first_name} {user?.last_name}
                            </span>
                          </div>
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        </DropdownMenuTrigger>
                      </div>
                    </DropdownMenu>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
