"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

const PUBLIC_PATHS = [
  "/login",
  "/doi-mat-khau",
  "/dieu-khoan",
  "/quyen-rieng-tu",
  "/gioi-thieu",
];

function isPublicPath(pathname: string): boolean {
  if (pathname === "/") return true;
  return PUBLIC_PATHS.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );
}

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname() || "/";
  const router = useRouter();
  const isPublic = isPublicPath(pathname);

  useEffect(() => {
    if (!loading && !user && !isPublic) {
      const nextParam =
        pathname && pathname !== "/"
          ? `&next=${encodeURIComponent(pathname)}`
          : "";
      router.replace(`/login?mode=signup${nextParam}`);
    }
  }, [loading, user, isPublic, pathname, router]);

  if (isPublic) {
    return <>{children}</>;
  }

  if (loading || !user) {
    return null;
  }

  return <>{children}</>;
}
