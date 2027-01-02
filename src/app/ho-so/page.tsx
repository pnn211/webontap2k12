"use client";

import Link from "next/link";
import {
  BookOpenCheck,
  CheckCircle2,
  KeyRound,
  Layers,
  LogOut,
  Mail,
  Save,
  ShieldCheck,
  Timer,
  TrendingUp,
  User as UserIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { SAMPLE_DECKS } from "@/data/sampleData";
import { REAL_ENGLISH_EXAMS } from "@/data/engRealExams";
import { ADMIN_PATH, SITE_CONFIG, isAdminUser } from "@/lib/siteConfig";
import {
  PROGRESS_SYNC_EVENT,
  getAttempts,
  getMasteredCards,
  saveUser,
} from "@/lib/storage";
import { getSupabase } from "@/lib/supabase";
import type { ExamAttempt } from "@/types";

export default function HoSoPage() {
  const { user, loading, logout } = useAuth();
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [masteredCount, setMasteredCount] = useState(0);
  const [fullName, setFullName] = useState("");
  const [className, setClassName] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setClassName(user.className || "2K12");
    }
  }, [user]);

  useEffect(() => {
    const load = () => {
      setAttempts(getAttempts());
      setMasteredCount(getMasteredCards().length);
    };
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  const totalCards = useMemo(
    () => SAMPLE_DECKS.reduce((sum, d) => sum + d.cards.length, 0),
    []
  );

  const realExamIds = useMemo(
    () => new Set(REAL_ENGLISH_EXAMS.map((e) => e.id)),
    []
  );

  const realExamCount = useMemo(
    () => attempts.filter((a) => realExamIds.has(a.examId)).length,
    [attempts, realExamIds]
  );

  const avgScore = useMemo(() => {
    if (!attempts.length) return null;
    const sum = attempts.reduce((s, a) => s + a.score, 0);
    return (sum / attempts.length).toFixed(2);
  }, [attempts]);

  const bestScore = useMemo(() => {
    if (!attempts.length) return null;
    return Math.max(...attempts.map((a) => a.score));
  }, [attempts]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    const cleanName = fullName.trim();
    const cleanClass = className.trim() || "2K12";
    if (!cleanName) {
      setMessage({ type: "err", text: "Vui lòng nhập họ tên hiển thị." });
      return;
    }

    setSaving(true);
    setMessage(null);
    try {
      const sb = getSupabase();
      if (sb && user.mode === "supabase") {
        const { error } = await sb
          .from("profiles")
          .update({ full_name: cleanName, class_name: cleanClass })
          .eq("id", user.id);
        if (error) {
          setMessage({ type: "err", text: `Không thể lưu hồ sơ: ${error.message}` });
          setSaving(false);
          return;
        }
      } else {
        saveUser({ ...user, fullName: cleanName, className: cleanClass });
      }
      setMessage({
        type: "ok",
        text: "Đã cập nhật hồ sơ thành công! Tải lại trang để đồng bộ trên thanh menu.",
      });
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Đã có lỗi xảy ra.",
      });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--muted)]">
        Đang tải hồ sơ tài khoản...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center shadow-sm">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[var(--pill-bg)] text-[var(--muted)]">
          <UserIcon className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-xl font-black text-[var(--ink)]">
          Bạn chưa đăng nhập
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Hãy đăng nhập để xem hồ sơ tài khoản và đồng bộ tiến độ ôn thi của bạn.
        </p>
        <Link
          href="/login"
          className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-red-800 px-5 text-sm font-bold text-white transition hover:bg-red-900"
        >
          Đăng nhập / Đăng ký
        </Link>
      </div>
    );
  }

  const initials = (user.fullName || user.email || "H")
    .trim()
    .charAt(0)
    .toUpperCase();
  const isAdmin = isAdminUser(user);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Header Card */}
      <section className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-xs sm:p-6">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-red-800 text-2xl font-black text-white shadow-sm ring-4 ring-red-100 dark:ring-red-950/60">
              {initials}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate text-xl font-black text-[var(--ink)] sm:text-2xl">
                  {user.fullName}
                </h1>
                <span className="rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 px-2.5 py-0.5 text-[11px] font-black leading-none tracking-wide text-white shadow-[0_2px_8px_rgba(245,158,11,0.45)] ring-1 ring-white/60">
                  {SITE_CONFIG.cohort}
                </span>
                {isAdmin && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-red-700 dark:bg-red-950/60 dark:text-amber-300">
                    <ShieldCheck className="h-3 w-3" /> Quản trị
                  </span>
                )}
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--muted)] sm:text-sm">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{user.email}</span>
              </p>
              <p className="mt-0.5 text-xs font-medium text-[var(--muted)]">
                Lớp: <strong className="text-[var(--ink)]">{user.className || "2K12"}</strong> · Chế độ lưu:{" "}
                <strong className="text-[var(--ink)]">
                  {user.mode === "supabase" ? "Đám mây (Supabase)" : "Thiết bị cục bộ"}
                </strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={async () => {
              await logout();
            }}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-300"
          >
            <LogOut className="h-3.5 w-3.5" /> Đăng xuất
          </button>
        </div>
      </section>

      {/* Study KPIs */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--muted)]">
            <BookOpenCheck className="h-3.5 w-3.5" /> Bài đã làm
          </p>
          <p className="mt-1.5 text-2xl font-black tabular-nums text-[var(--ink)]">
            {attempts.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--muted)]">
            <Timer className="h-3.5 w-3.5" /> Thực chiến
          </p>
          <p className="mt-1.5 text-2xl font-black tabular-nums text-[var(--ink)]">
            {realExamCount}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--muted)]">
            <TrendingUp className="h-3.5 w-3.5" /> Điểm TB
          </p>
          <p className="mt-1.5 text-2xl font-black tabular-nums text-[var(--ink)]">
            {avgScore ?? "—"}
          </p>
          {bestScore !== null && (
            <p className="text-[10px] font-semibold text-[var(--muted)]">
              Cao nhất: {bestScore}/10
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-xs">
          <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--muted)]">
            <Layers className="h-3.5 w-3.5" /> Từ đã thuộc
          </p>
          <p className="mt-1.5 text-2xl font-black tabular-nums text-[var(--ink)]">
            {masteredCount}
            <span className="text-xs font-bold text-[var(--muted)]">/{totalCards}</span>
          </p>
        </div>
      </section>

      {/* Edit Profile Form */}
      <section className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-xs sm:p-6">
        <h2 className="text-base font-black text-[var(--ink)]">
          Chỉnh sửa thông tin cá nhân
        </h2>
        <p className="mt-0.5 text-xs text-[var(--muted)]">
          Tên hiển thị sẽ hiện trên bảng xếp hạng, cộng đồng hỏi bài và menu tài khoản.
        </p>

        <form onSubmit={handleSave} className="mt-4 space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="profile-name"
                className="mb-1.5 block text-xs font-bold text-[var(--ink)]"
              >
                Họ và tên
              </label>
              <input
                id="profile-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nhập họ tên của bạn"
                className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 text-sm text-[var(--ink)] outline-none transition focus:border-red-400"
              />
            </div>
            <div>
              <label
                htmlFor="profile-class"
                className="mb-1.5 block text-xs font-bold text-[var(--ink)]"
              >
                Lớp
              </label>
              <input
                id="profile-class"
                type="text"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="VD: 9A1"
                className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 text-sm text-[var(--ink)] outline-none transition focus:border-red-400"
              />
            </div>
          </div>

          {message && (
            <div
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                message.type === "ok"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300"
                  : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-300"
              }`}
            >
              {message.type === "ok" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              <span>{message.text}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-red-800 px-5 text-xs font-extrabold text-white transition hover:bg-red-900 disabled:opacity-60"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
        </form>
      </section>

      {/* Quick Account Links */}
      <section className="grid gap-2.5 sm:grid-cols-3">
        <Link
          href="/tien-do"
          className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5 text-sm font-bold text-[var(--ink)] shadow-xs transition hover:border-[var(--muted)]"
        >
          <TrendingUp className="h-4 w-4 text-[var(--muted)]" />
          Tiến độ &amp; điểm số
        </Link>
        <Link
          href="/doi-mat-khau"
          className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5 text-sm font-bold text-[var(--ink)] shadow-xs transition hover:border-[var(--muted)]"
        >
          <KeyRound className="h-4 w-4 text-[var(--muted)]" />
          Đổi mật khẩu
        </Link>
        {isAdmin ? (
          <Link
            href={ADMIN_PATH}
            className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50/70 px-4 py-3.5 text-sm font-bold text-red-800 shadow-xs transition hover:bg-red-50 dark:border-red-900/60 dark:bg-red-950/35 dark:text-amber-300"
          >
            <ShieldCheck className="h-4 w-4" />
            Quản trị hệ thống
          </Link>
        ) : (
          <Link
            href="/de-thuc-chien"
            className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5 text-sm font-bold text-[var(--ink)] shadow-xs transition hover:border-[var(--muted)]"
          >
            <Timer className="h-4 w-4 text-[var(--muted)]" />
            Đề thực chiến
          </Link>
        )}
      </section>
    </div>
  );
}
