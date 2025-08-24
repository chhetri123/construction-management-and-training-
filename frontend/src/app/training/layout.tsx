"use client";

import { QueryProvider } from "@/providers/query-provider";
import "@/styles/globals.css";
import Header from "@/components/layouts/training/Header";
import Footer from "@/components/layouts/training/Footer";
import { usePathname } from "next/navigation";
import { AuthProvider } from "@/providers/AuthContext";
import Image from "next/image";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hideLayout =
    pathname.includes("/training/register") ||
    pathname.includes("/training/signin") ||
    pathname.includes("/training/forgot-password");

  // WhatsApp contact function
  const handleWhatsAppClick = () => {
    const phoneNumber = "+85297981272";
    const url = `https://wa.me/${phoneNumber}`;
    https: window.open(url, "_blank");
  };

  return (
    <AuthProvider>
      <QueryProvider>
        {!hideLayout && <Header />}
        <main className="">{children}</main>
        {!hideLayout && <Footer />}

        {/* Floating WhatsApp Button */}
        {!hideLayout && (
          <button
            onClick={handleWhatsAppClick}
            className="fixed bottom-6 right-6 z-50  rounded-full shadow-lg transition-all duration-200 hover:scale-105"
            aria-label="Contact us on WhatsApp"
          >
            <Image src="/whatsapp.png" alt="whatsapp" width={50} height={50} />
          </button>
        )}
      </QueryProvider>
    </AuthProvider>
  );
}
