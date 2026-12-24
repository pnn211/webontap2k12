"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Bell,
  BookOpen,
  BookOpenCheck,
  Calculator,
  GraduationCap,
  Home,
  KeyRound,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  School,
  Sun,
  Timer,
  TrendingUp,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "./AuthProvider";
import { SITE_CONFIG } from "@/lib/siteConfig";

const TABS = [
  { href: "/", label: "Trang chủ", icon: Home, match: ["/"] },
  { href: "/toan", label: "Toán", icon: Calculator, match: ["/toan"] },
  {
    href: "/tieng-anh",
    label: "Tiếng Anh",
    icon: BookOpenCheck,
    match: ["/tieng-anh", "/flashcards", "/kiem-tra-anh"],
  },
  { href: "/de-thuc-chien", label: "Đề thực chiến", icon: Timer, match: ["/de-thuc-chien"] },
  { href: "/cong-dong", label: "Cộng đồng", icon: MessageSquare, match: ["/cong-dong"] },
  { href: "/tuyen-sinh", label: "Tuyển sinh", icon: School, match: ["/tuyen-sinh"] },
  { href: "/tien-do", label: "Tiến độ", icon: TrendingUp, match: ["/tien-do"] },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  const isActive = (match: string[]) =>
    match.some((p) => (p === "/" ? pathname === "/" : pathname.startsWith(p)));

  const initials = user?.fullName
    ? user.fullName.trim().split(/\s+/).slice(-1)[0][0].toUpperCase()
    : "?";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-2 px-3 sm:px-4">
        {/* Left Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 font-black tracking-tight text-red-800 dark:text-red-400"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-red-800 text-amber-300 shadow-sm dark:bg-red-700">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="text-[16px] leading-none">
            {SITE_CONFIG.cohort} <span className="hidden 2xl:inline">TPHCM</span>
          </span>
        </Link>

        {/* Center Pill Navigation (fits cleanly 1024px+ with zero clipping) */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden min-w-0 items-center gap-0.5 rounded-full border border-[var(--line)] bg-[var(--pill-bg)] p-1 lg:flex"
        >
          {TABS.map(({ href, label, icon: Icon, match }) => {
            const active = isActive(match);
            return (
              <Link
                key={href}
                href={href}
                className={`flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] font-semibold transition-all duration-200 xl:gap-1.5 xl:px-3 xl:py-2 xl:text-[13px] ${
                  active
                    ? "bg-[var(--surface)] text-red-800 shadow-sm dark:text-amber-300"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 shrink-0 xl:h-4 xl:w-4 ${active ? "text-amber-500" : ""}`} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 xl:gap-2">
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-[var(--pill-bg)] text-[var(--ink)] transition hover:border-red-300"
            title="Chuyển Sáng / Tối"
            aria-label="Chuyển giao diện Sáng / Tối"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-600" />
            )}
          </button>

          <Link
            href="/cong-dong"
            className="relative hidden h-9 w-9 place-items-center rounded-full border border-[var(--line)] bg-[var(--pill-bg)] text-[var(--ink)] transition hover:border-red-300 sm:grid"
            title="Thông báo & Cộng đồng"
            aria-label="Thông báo"
          >
            <Bell className="h-4 w-4" />
          </Link>

          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="flex h-9 cursor-pointer items-center gap-2 rounded-full border-2 border-red-800/80 bg-red-50 px-2.5 text-sm font-bold text-red-900 dark:border-red-500 dark:bg-red-950/60 dark:text-red-200"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-red-800 text-xs text-white">
                  {initials}
                </span>
                <span className="hidden max-w-[92px] truncate 2xl:inline">
                  {user.fullName}
                </span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-xl">
                  <div className="border-b border-[var(--line)] px-3 py-2">
                    <p className="truncate text-sm font-bold">{user.fullName}</p>
                    <p className="truncate text-xs text-[var(--muted)]">{user.email}</p>
                  </div>
                  <Link
                    href="/tien-do"
                    onClick={() => setMenuOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-[var(--pill-bg)]"
                  >
                    <TrendingUp className="h-4 w-4" /> Tiến độ & điểm số
                  </Link>
                  <Link
                    href="/de-thuc-chien"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-[var(--pill-bg)]"
                  >
                    <BookOpen className="h-4 w-4" /> Đề thực chiến 60p
                  </Link>
                  <Link
                    href="/doi-mat-khau"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-[var(--pill-bg)]"
                  >
                    <KeyRound className="h-4 w-4" /> Đổi mật khẩu
                  </Link>
                  <button
                    type="button"
                    onClick={async () => {
                      setMenuOpen(false);
                      await logout();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                  >
                    <LogOut className="h-4 w-4" /> Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-red-800 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-900 sm:text-sm"
            >
              Đăng nhập
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-[var(--pill-bg)] lg:hidden"
            aria-label="Mở menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile/tablet nav drawer */}
      {mobileOpen && (
        <nav className="grid grid-cols-2 gap-1.5 border-t border-[var(--line)] bg-[var(--surface)] p-3 lg:hidden sm:grid-cols-4">
          {TABS.map(({ href, label, icon: Icon, match }) => {
            const active = isActive(match);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                  active
                    ? "bg-red-50 text-red-800 dark:bg-red-950/50 dark:text-amber-300"
                    : "bg-[var(--pill-bg)] text-[var(--muted)]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{label}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
