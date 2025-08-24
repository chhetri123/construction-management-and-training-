"use client";

import { useAuth } from "@/providers/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import Loading from "@/assets/loading_animation.gif";
import Image from "next/image";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      sessionStorage.setItem("redirectAfterLogin", pathname);
      router.push("/training/signin");
    }
  }, [isAuthenticated, isLoading, router, pathname]);
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Image src={Loading} alt="Loading" width={100} height={100} />
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : null;
}
