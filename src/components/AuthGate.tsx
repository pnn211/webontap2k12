"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { useAuth } from "./AuthProvider";

const PUBLIC_PATHS = [
  "/login",
  "/doi-mat-khau",
  "/dieu-khoan",
  "/quyen-rieng-tu",
  "/gioi-thieu",
];

function isPublicPath(pathname: string): boolean {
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

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-red-200 border-t-red-800" />
        <p className="text-sm font-semibold text-[var(--muted)]">
          Đang kiểm tra tài khoản...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-red-800 text-amber-300">
          <Lock className="h-6 w-6" />
        </span>
        <h2 className="text-lg font-black">Yêu cầu đăng ký / đăng nhập</h2>
        <p className="max-w-sm text-sm text-[var(--muted)]">
          Bạn cần đăng ký hoặc đăng nhập tài khoản để truy cập nội dung học tập. Đang chuyển hướng...
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
