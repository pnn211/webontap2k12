"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2, Eye, EyeOff, KeyRound, Lock } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/components/AuthProvider";

export default function ChangePasswordPage() {
  const { user, loading, updatePassword } = useAuth();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (newPassword.length < 6) {
      setError("Mật khẩu mới cần tối thiểu 6 ký tự.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Mật khẩu nhập lại không khớp.");
      return;
    }

    setBusy(true);
    const res = await updatePassword(newPassword);
    setBusy(false);

    if (res.error) {
      setError(res.error);
      return;
    }

    setDone(true);
    setNewPassword("");
    setConfirmPassword("");
  }

  return (
    <div className="mx-auto max-w-md py-10">
      <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-7 shadow-sm">
        <div className="mb-6 text-center">
          <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-red-800 text-amber-300">
            <KeyRound className="h-6 w-6" />
          </span>
          <h1 className="text-xl font-black">Đổi mật khẩu</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {user
              ? `Cập nhật mật khẩu mới cho tài khoản ${user.email}`
              : "Thiết lập mật khẩu mới cho tài khoản của bạn."}
          </p>
        </div>

        {loading ? (
          <p className="py-6 text-center text-sm text-[var(--muted)]">Đang kiểm tra phiên đăng nhập…</p>
        ) : done ? (
          <div className="space-y-4 text-center">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-800/50 dark:bg-emerald-950/40">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
              <p className="mt-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                Đổi mật khẩu thành công!
              </p>
              <p className="mt-1 text-xs text-emerald-700/80 dark:text-emerald-300/80">
                Từ lần sau bạn đăng nhập bằng mật khẩu mới nhé.
              </p>
            </div>
            <Link
              href="/tien-do"
              className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-red-800 text-sm font-bold text-white transition hover:bg-red-900"
            >
              Về trang Tiến độ
            </Link>
          </div>
        ) : !user ? (
          <div className="space-y-4 text-center">
            <p className="rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              Bạn chưa đăng nhập hoặc đường link đặt lại mật khẩu đã hết hạn. Vui lòng đăng nhập
              hoặc gửi lại yêu cầu <strong>Quên mật khẩu</strong>.
            </p>
            <Link
              href="/login"
              className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-red-800 text-sm font-bold text-white transition hover:bg-red-900"
            >
              Đi tới trang Đăng nhập
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold text-[var(--muted)]">
                Mật khẩu mới
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--muted)]" />
                <input
                  type={showPass ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Tối thiểu 6 ký tự"
                  className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-9 pr-10 text-sm outline-none focus:border-red-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label="Hiện hoặc ẩn mật khẩu"
                  className="absolute right-2.5 top-2.5 cursor-pointer text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[var(--muted)]">
                Nhập lại mật khẩu mới
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--muted)]" />
                <input
                  type={showPass ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Gõ lại y hệt mật khẩu mới"
                  className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-9 pr-3 text-sm outline-none focus:border-red-500"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="h-11 w-full cursor-pointer rounded-xl bg-red-800 text-sm font-bold text-white transition hover:bg-red-900 disabled:opacity-60"
            >
              {busy ? "Đang cập nhật…" : "Cập nhật mật khẩu"}
            </button>

            <div className="pt-1 text-center">
              <Link
                href="/tien-do"
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--muted)] hover:text-[var(--ink)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Quay lại
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
