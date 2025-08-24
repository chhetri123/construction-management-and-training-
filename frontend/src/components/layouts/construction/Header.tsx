"use client";
import LogoSVG from "@/assets/contruction_logo.svg";
import { Button } from "@/components/ui/Button";
import { MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const NavLinks = [
  { name: "Who We Are", link: "/construction#who-we-are" },
  { name: "What We Offer", link: "/construction#what-we-offer" },
  { name: "Projects", link: "/construction#projects" },
  {
    name: "Testimonials",
    link: "/construction#testimonials",
  },
];

const Header = () => {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close mobile menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="bg-white h-20 shadow-[0px_6px_30px_0px_rgba(0,0,0,0.06)]">
        <div className="w-full section-width py-3 flex flex-row gap-3 justify-between items-center">
          <Link href="/construction" className="block w-16 h-14 relative">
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
              const isActive = usePathname() === link.link;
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
            <Button
              size="default"
              className="py-3"
              onClick={() => router.push("/construction/enquiry")}
            >
              Enquire Now
            </Button>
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
          <div
            ref={mobileMenuRef}
            className="lg:hidden bg-white absolute left-0 right-0 shadow-lg py-4 px-4 z-50"
          >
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
                <Button
                  size="default"
                  className="py-3 w-full"
                  onClick={() => {
                    setIsMenuOpen(false);
                    router.push("/construction/enquiry");
                  }}
                >
                  Enquire Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
