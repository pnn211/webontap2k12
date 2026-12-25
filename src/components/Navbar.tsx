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
import { useEffect, useRef, useState } from "react";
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
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileAccountOpen, setMobileAccountOpen] = useState(false);
  const mobileAccountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mobileAccountOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (mobileAccountRef.current && !mobileAccountRef.current.contains(e.target as Node)) {
        setMobileAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [mobileAccountOpen]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("sidebar-collapsed", collapsed);
  }, [collapsed]);

  const isActive = (match: string[]) =>
    match.some((p) => (p === "/" ? pathname === "/" : pathname.startsWith(p)));

  const initials = user?.fullName
    ? user.fullName.trim().split(/\s+/).slice(-1)[0][0].toUpperCase()
    : "?";

  const sidebarContent = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col justify-between p-3.5">
      {/* Top: Brand + Vertical Nav Links */}
      <div className="space-y-5">
        <div className="flex items-center justify-between px-1.5 pt-1">
          <Link
            href="/"
            onClick={onNavigate}
            className="flex items-center gap-2.5 font-black tracking-tight text-red-800 dark:text-red-400"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-800 text-amber-300 shadow-sm dark:bg-red-700">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="text-[17px] leading-none">
              {SITE_CONFIG.cohort} <span className="text-xs font-bold opacity-75">TPHCM</span>
            </span>
          </Link>

          {onNavigate ? (
            <button
              type="button"
              onClick={onNavigate}
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg text-[var(--muted)] hover:bg-[var(--pill-bg)] md:hidden"
              aria-label="Đóng menu"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              className="hidden h-8 w-8 cursor-pointer place-items-center rounded-lg text-[var(--muted)] transition hover:bg-[var(--pill-bg)] hover:text-[var(--ink)] md:grid"
              title="Thu gọn thanh menu"
              aria-label="Thu gọn thanh menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav aria-label="Điều hướng chính" className="space-y-1">
          {TABS.map(({ href, label, icon: Icon, match }) => {
            const active = isActive(match);
            return (
              <Link
                key={href}
                href={href}
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-150 ${
                  active
                    ? "bg-red-50 text-red-800 shadow-xs dark:bg-red-950/60 dark:text-amber-300"
                    : "text-[var(--muted)] hover:bg-[var(--pill-bg)] hover:text-[var(--ink)]"
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? "text-amber-500" : ""}`} />
                <span className="truncate">{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom: Utilities & Account */}
      <div className="space-y-2.5 border-t border-[var(--line)] pt-3.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--pill-bg)] text-xs font-bold text-[var(--ink)] transition hover:border-red-300"
            title="Chuyển Sáng / Tối"
            aria-label="Chuyển giao diện Sáng / Tối"
          >
            {mounted && theme === "dark" ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" /> Sáng
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-slate-600" /> Tối
              </>
            )}
          </button>

          <Link
            href="/cong-dong"
            onClick={onNavigate}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-[var(--pill-bg)] text-[var(--ink)] transition hover:border-red-300"
            title="Cộng đồng & Thông báo"
            aria-label="Cộng đồng"
          >
            <Bell className="h-4 w-4" />
          </Link>
        </div>

        {user ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-2 text-left transition hover:border-red-300"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-red-800 text-xs font-bold text-white">
                {initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-extrabold">{user.fullName}</p>
                <p className="truncate text-[10px] text-[var(--muted)]">{user.email}</p>
              </div>
            </button>

            {menuOpen && (
              <div className="absolute bottom-full left-0 z-50 mb-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-xl">
                <Link
                  href="/tien-do"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate?.();
                  }}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[var(--pill-bg)]"
                >
                  <TrendingUp className="h-3.5 w-3.5" /> Tiến độ &amp; điểm số
                </Link>
                <Link
                  href="/de-thuc-chien"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate?.();
                  }}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[var(--pill-bg)]"
                >
                  <BookOpen className="h-3.5 w-3.5" /> Đề thực chiến 60p
                </Link>
                <Link
                  href="/doi-mat-khau"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate?.();
                  }}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[var(--pill-bg)]"
                >
                  <KeyRound className="h-3.5 w-3.5" /> Đổi mật khẩu
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    setMenuOpen(false);
                    onNavigate?.();
                    await logout();
                  }}
                  className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                >
                  <LogOut className="h-3.5 w-3.5" /> Đăng xuất
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            href="/login"
            onClick={onNavigate}
            className="flex h-10 w-full items-center justify-center rounded-xl bg-red-800 text-xs font-bold text-white transition hover:bg-red-900"
          >
            Đăng nhập / Đăng ký
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Fixed Left Vertical Sidebar (Always visible by default on desktop, collapsible via ☰) */}
      <aside className="app-sidebar-desktop fixed inset-y-0 left-0 z-40 hidden w-[232px] border-r border-[var(--line)] bg-[var(--surface)] transition-transform duration-200 ease-out md:flex md:flex-col">
        {sidebarContent()}
      </aside>

      {/* Reopen button when desktop sidebar is collapsed */}
      {collapsed && (
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="fixed left-3.5 top-3.5 z-40 hidden h-10 w-10 cursor-pointer place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-md transition hover:border-red-400 md:grid"
          title="Mở thanh menu"
          aria-label="Mở thanh menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      )}

      {/* Mobile Top Bar (< 768px) — clean logo left + circular theme toggle right */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-[var(--line)] bg-[var(--surface)]/95 px-4 backdrop-blur-md md:hidden">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-black tracking-tight text-red-800 transition active:scale-95 dark:text-red-400"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-red-800 text-amber-300 shadow-sm dark:bg-red-700">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="text-[16px] leading-none">{SITE_CONFIG.shortName}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] shadow-xs transition active:scale-90"
            aria-label="Chuyển giao diện Sáng / Tối"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </button>

          {user ? (
            <div className="relative" ref={mobileAccountRef}>
              <button
                type="button"
                onClick={() => setMobileAccountOpen((o) => !o)}
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-red-800 text-xs font-extrabold text-white shadow-sm ring-2 ring-amber-300/60 transition active:scale-90"
                aria-label="Tài khoản cá nhân"
                aria-expanded={mobileAccountOpen}
              >
                {initials}
              </button>

              {mobileAccountOpen && (
                <div className="animate-chat-pop absolute right-0 top-12 z-50 w-56 origin-top-right rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-xl">
                  <div className="mb-1.5 border-b border-[var(--line)] px-3 py-2">
                    <p className="truncate text-xs font-extrabold text-[var(--ink)]">{user.fullName}</p>
                    <p className="truncate text-[11px] text-[var(--muted)]">{user.email}</p>
                  </div>
                  <Link
                    href="/tien-do"
                    onClick={() => setMobileAccountOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[var(--pill-bg)]"
                  >
                    <TrendingUp className="h-3.5 w-3.5 text-red-800 dark:text-amber-300" /> Tiến độ &amp; điểm số
                  </Link>
                  <Link
                    href="/de-thuc-chien"
                    onClick={() => setMobileAccountOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[var(--pill-bg)]"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-red-800 dark:text-amber-300" /> Đề thực chiến 60p
                  </Link>
                  <Link
                    href="/doi-mat-khau"
                    onClick={() => setMobileAccountOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[var(--pill-bg)]"
                  >
                    <KeyRound className="h-3.5 w-3.5 text-red-800 dark:text-amber-300" /> Đổi mật khẩu
                  </Link>
                  <button
                    type="button"
                    onClick={async () => {
                      setMobileAccountOpen(false);
                      await logout();
                    }}
                    className="mt-1 flex w-full cursor-pointer items-center gap-2.5 rounded-xl border-t border-[var(--line)] px-3 py-2.5 text-left text-xs font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-red-800 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition active:scale-95"
            >
              Đăng nhập
            </Link>
          )}
        </div>
      </header>

      {/* Mobile Fixed Bottom Navigation Bar (< 768px) */}
      <nav
        aria-label="Điều hướng dưới cùng"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-[var(--line)] bg-[var(--surface)]/95 px-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md md:hidden"
      >
        {[
          { href: "/", label: "Trang chủ", icon: Home, match: ["/"] },
          {
            href: "/tieng-anh",
            label: "Tiếng Anh",
            icon: BookOpenCheck,
            match: ["/tieng-anh", "/flashcards", "/kiem-tra-anh"],
          },
          { href: "/tuyen-sinh", label: "Tuyển sinh", icon: School, match: ["/tuyen-sinh"] },
          { href: "/cong-dong", label: "Cộng đồng", icon: MessageSquare, match: ["/cong-dong"] },
        ].map(({ href, label, icon: Icon, match }) => {
          const active = isActive(match);
          return (
            <Link
              key={href}
              href={href}
              className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-2xl px-1 py-1.5 text-[11px] font-bold transition-all duration-200 active:scale-95 ${
                active
                  ? "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-amber-300"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              <Icon className={`h-5 w-5 transition-transform duration-200 ${active ? "scale-105" : ""}`} />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className={`flex min-w-0 flex-1 cursor-pointer flex-col items-center gap-0.5 rounded-2xl px-1 py-1.5 text-[11px] font-bold transition-all duration-200 active:scale-95 ${
            mobileOpen || isActive(["/toan", "/de-thuc-chien", "/tien-do", "/login", "/gioi-thieu"])
              ? "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-amber-300"
              : "text-[var(--muted)] hover:text-[var(--ink)]"
          }`}
          aria-label="Mở tất cả mục"
        >
          <Menu className="h-5 w-5" />
          <span className="truncate">Tất cả</span>
        </button>
      </nav>

      {/* Mobile Slide-Up Bottom Sheet ("Tất cả mục") */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="animate-backdrop-fade absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="animate-sheet-up absolute inset-x-0 bottom-0 max-h-[82vh] overflow-y-auto rounded-t-[28px] border-t border-[var(--line)] bg-[var(--surface)] shadow-2xl">
            <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-[var(--line)]" />
            {sidebarContent(() => setMobileOpen(false))}
          </aside>
        </div>
      )}
    </>
  );
}
