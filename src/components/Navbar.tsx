"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ADMIN_PATH } from "@/lib/siteConfig";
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
  ShieldCheck,
  Sun,
  Timer,
  TrendingUp,
  User,
  X,
} from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useAuth } from "./AuthProvider";
import { SITE_CONFIG, isAdminUser } from "@/lib/siteConfig";

const TABS = [
  { href: "/", label: "Trang chủ", icon: Home, match: ["/"] },
  { href: "/toan", label: "Toán", icon: Calculator, match: ["/toan"] },
  {
    href: "/tieng-anh",
    label: "Tiếng Anh",
    icon: BookOpenCheck,
    match: ["/tieng-anh", "/flashcards", "/kiem-tra-anh"],
  },
  { href: "/de-thuc-chien", label: "Luyện thi", icon: Timer, match: ["/de-thuc-chien"] },
  { href: "/cong-dong", label: "Cộng đồng", icon: MessageSquare, match: ["/cong-dong"] },
  { href: "/tuyen-sinh", label: "Tuyển sinh", icon: School, match: ["/tuyen-sinh"] },
  { href: "/tien-do", label: "Tiến độ", icon: TrendingUp, match: ["/tien-do"] },
];

const MOBILE_BOTTOM_TABS = [
  { href: "/", label: "Trang chủ", icon: Home, match: ["/"] },
  { href: "/toan", label: "Toán", icon: Calculator, match: ["/toan"] },
  {
    href: "/tieng-anh",
    label: "Tiếng Anh",
    icon: BookOpenCheck,
    match: ["/tieng-anh", "/flashcards", "/kiem-tra-anh"],
  },
  { href: "/de-thuc-chien", label: "Luyện thi", icon: Timer, match: ["/de-thuc-chien"] },
  { href: "/tuyen-sinh", label: "Tuyển sinh", icon: School, match: ["/tuyen-sinh"] },
  { href: "/cong-dong", label: "Cộng đồng", icon: MessageSquare, match: ["/cong-dong"] },
];

function SlidingSidebarNav({
  isActive,
  onNavigate,
}: {
  isActive: (match: string[]) => boolean;
  onNavigate?: () => void;
}) {
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const activeIndex = TABS.findIndex(({ match }) => isActive(match));
  const [pill, setPill] = useState<{ top: number; height: number; ready: boolean }>({
    top: 0,
    height: 40,
    ready: false,
  });
  const hasMeasuredRef = useRef(false);

  const measure = useCallback(() => {
    const el = activeIndex >= 0 ? itemRefs.current[activeIndex] : null;
    if (!el) {
      setPill((prev) => ({ ...prev, ready: false }));
      return;
    }
    setPill({
      top: el.offsetTop,
      height: el.offsetHeight,
      ready: true,
    });
    if (!hasMeasuredRef.current) {
      requestAnimationFrame(() => {
        hasMeasuredRef.current = true;
      });
    }
  }, [activeIndex]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(nav);
    return () => ro.disconnect();
  }, [measure]);

  return (
    <nav ref={navRef} aria-label="Điều hướng chính" className="relative space-y-1">
      {/* Sliding active highlight pill */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 rounded-xl bg-red-50 shadow-xs ring-1 ring-red-100/90 dark:bg-[#2c2123] dark:shadow-none dark:ring-red-300/15 ${
          hasMeasuredRef.current ? "nav-sliding-pill" : ""
        } ${pill.ready ? "opacity-100" : "opacity-0"}`}
        style={{
          transform: `translate3d(0, ${pill.top}px, 0)`,
          height: `${pill.height}px`,
        }}
      >
        <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-red-700 dark:bg-[#e6be63]" />
      </span>

      {TABS.map(({ href, label, icon: Icon, match }, idx) => {
        const active = isActive(match);
        return (
          <Link
            key={href}
            ref={(node) => {
              itemRefs.current[idx] = node;
            }}
            href={href}
            onClick={onNavigate}
            className={`relative z-10 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors duration-200 ${
              active
                ? "text-red-800 dark:text-[#f0cf82]"
                : "text-[var(--muted)] hover:bg-[var(--pill-bg)]/70 hover:text-[var(--ink)]"
            }`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                active ? "scale-105 text-amber-500 dark:text-[#e6be63]" : ""
              }`}
            />
            <span className="truncate">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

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

  const mobileNavRef = useRef<HTMLElement>(null);
  const mobileItemRefs = useRef<(HTMLElement | null)[]>([]);
  const [mobilePill, setMobilePill] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });
  const mobileMeasuredRef = useRef(false);

  const mobileActiveIndex = (() => {
    const idx = MOBILE_BOTTOM_TABS.findIndex(({ match }) => isActive(match));
    if (idx >= 0) return idx;
    if (mobileOpen || isActive(["/tien-do", ADMIN_PATH, "/login", "/gioi-thieu"])) {
      return MOBILE_BOTTOM_TABS.length;
    }
    return -1;
  })();

  const measureMobile = useCallback(() => {
    const el = mobileActiveIndex >= 0 ? mobileItemRefs.current[mobileActiveIndex] : null;
    if (!el) {
      setMobilePill((prev) => ({ ...prev, ready: false }));
      return;
    }
    setMobilePill({
      left: el.offsetLeft,
      width: el.offsetWidth,
      ready: true,
    });
    if (!mobileMeasuredRef.current) {
      requestAnimationFrame(() => {
        mobileMeasuredRef.current = true;
      });
    }
  }, [mobileActiveIndex]);

  useLayoutEffect(() => {
    measureMobile();
  }, [measureMobile]);

  useEffect(() => {
    const nav = mobileNavRef.current;
    if (!nav || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measureMobile());
    ro.observe(nav);
    return () => ro.disconnect();
  }, [measureMobile]);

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

        <SlidingSidebarNav isActive={isActive} onNavigate={onNavigate} />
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
                <div className="flex items-center gap-1.5">
                  <p className="truncate text-xs font-extrabold">{user.fullName}</p>
                  <span className="shrink-0 rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 px-1.5 py-0.5 text-[9px] font-black leading-none tracking-wide text-white shadow-[0_2px_8px_rgba(245,158,11,0.45)] ring-1 ring-white/60">
                    {SITE_CONFIG.cohort}
                  </span>
                </div>
                <p className="truncate text-[10px] text-[var(--muted)]">{user.email}</p>
              </div>
            </button>

            {menuOpen && (
              <div className="absolute bottom-full left-0 z-50 mb-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-xl">
                <Link
                  href="/ho-so"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate?.();
                  }}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[var(--pill-bg)]"
                >
                  <User className="h-3.5 w-3.5" /> Hồ sơ tài khoản
                </Link>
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
                {isAdminUser(user) && (
                  <Link
                    href={ADMIN_PATH}
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate?.();
                    }}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50 dark:text-amber-300 dark:hover:bg-red-950/40"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" /> Quản trị hệ thống
                  </Link>
                )}
                <Link
                  href="/de-thuc-chien"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate?.();
                  }}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[var(--pill-bg)]"
                >
                  <BookOpen className="h-3.5 w-3.5" /> Luyện thi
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
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-xs font-extrabold text-[var(--ink)]">{user.fullName}</p>
                      <span className="shrink-0 rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 px-1.5 py-0.5 text-[9px] font-black leading-none tracking-wide text-white shadow-[0_2px_8px_rgba(245,158,11,0.45)] ring-1 ring-white/60">
                        {SITE_CONFIG.cohort}
                      </span>
                    </div>
                    <p className="truncate text-[11px] text-[var(--muted)]">{user.email}</p>
                  </div>
                  <Link
                    href="/ho-so"
                    onClick={() => setMobileAccountOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[var(--pill-bg)]"
                  >
                    <User className="h-3.5 w-3.5 text-red-800 dark:text-amber-300" /> Hồ sơ tài khoản
                  </Link>
                  <Link
                    href="/tien-do"
                    onClick={() => setMobileAccountOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[var(--pill-bg)]"
                  >
                    <TrendingUp className="h-3.5 w-3.5 text-red-800 dark:text-amber-300" /> Tiến độ &amp; điểm số
                  </Link>
                  {isAdminUser(user) && (
                    <Link
                      href={ADMIN_PATH}
                      onClick={() => setMobileAccountOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50 dark:text-amber-300 dark:hover:bg-red-950/40"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" /> Quản trị hệ thống
                    </Link>
                  )}
                  <Link
                    href="/de-thuc-chien"
                    onClick={() => setMobileAccountOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[var(--pill-bg)]"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-red-800 dark:text-amber-300" /> Luyện thi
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
        ref={mobileNavRef}
        aria-label="Điều hướng dưới cùng"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-[var(--line)] bg-[var(--surface)]/95 px-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md md:hidden"
      >
        {/* Sliding active highlight pill */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-1.5 bottom-[max(0.4rem,env(safe-area-inset-bottom))] rounded-2xl bg-red-50 ring-1 ring-red-100/80 dark:bg-[#2c2123] dark:ring-red-300/15 ${
            mobileMeasuredRef.current ? "nav-sliding-pill" : ""
          } ${mobilePill.ready ? "opacity-100" : "opacity-0"}`}
          style={{
            transform: `translate3d(${mobilePill.left}px, 0, 0)`,
            width: `${mobilePill.width}px`,
          }}
        />

        {MOBILE_BOTTOM_TABS.map(({ href, label, icon: Icon, match }, idx) => {
          const active = isActive(match);
          return (
            <Link
              key={href}
              ref={(node) => {
                mobileItemRefs.current[idx] = node;
              }}
              href={href}
              className={`relative z-10 flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-2xl px-0.5 py-1.5 text-[9px] tracking-tighter font-bold transition-colors duration-200 active:scale-95 sm:text-[10px] ${
                active
                  ? "text-red-800 dark:text-[#f0cf82]"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              <Icon className={`h-4.5 w-4.5 transition-transform duration-200 ${active ? "scale-105" : ""}`} />
              <span className="whitespace-nowrap">{label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          ref={(node) => {
            mobileItemRefs.current[MOBILE_BOTTOM_TABS.length] = node;
          }}
          onClick={() => setMobileOpen(true)}
          className={`relative z-10 flex min-w-0 flex-1 cursor-pointer flex-col items-center gap-0.5 rounded-2xl px-0.5 py-1.5 text-[9px] tracking-tighter font-bold transition-colors duration-200 active:scale-95 sm:text-[10px] ${
            mobileActiveIndex === MOBILE_BOTTOM_TABS.length
              ? "text-red-800 dark:text-[#f0cf82]"
              : "text-[var(--muted)] hover:text-[var(--ink)]"
          }`}
          aria-label="Mở tất cả mục"
        >
          <Menu className="h-4.5 w-4.5" />
          <span className="whitespace-nowrap">Tất cả</span>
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
