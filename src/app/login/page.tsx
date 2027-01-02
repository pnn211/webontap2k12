"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, GraduationCap, Lock, Mail, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DURATION, EASE, gsap, useGSAP } from "@/lib/gsap";
import { useAuth } from "@/components/AuthProvider";

export default function LoginPage() {
  const router = useRouter();
  const { user, loading, loginWithEmail, signUpWithEmail, loginWithGoogle, requestPasswordReset, isSupabaseReady } = useAuth();
  const [mode, setMode] = useState<"login" | "signup" | "forgot">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);
  const [nextPath, setNextPath] = useState("/");
  const cardRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!cardRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          cardRef.current,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            ease: EASE.enter,
            clearProps: "transform",
          }
        );
      });
      return () => mm.revert();
    },
    { scope: cardRef }
  );

  useGSAP(
    () => {
      if (!pillRef.current || mode === "forgot") return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(pillRef.current, {
          xPercent: mode === "login" ? 0 : 100,
          duration: 0.25,
          ease: EASE.move,
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(pillRef.current, { xPercent: mode === "login" ? 0 : 100 });
      });
      return () => mm.revert();
    },
    { dependencies: [mode] }
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("mode") === "signup") {
      setMode("signup");
    }
    const n = params.get("next");
    if (
      n &&
      n.startsWith("/") &&
      !n.startsWith("//") &&
      !n.startsWith("/\\") &&
      !n.includes("://")
    ) {
      setNextPath(n);
    }
  }, []);

  useEffect(() => {
    if (!loading && user) {
      router.replace(nextPath);
    }
  }, [loading, user, router, nextPath]);

  async function handleGoogleLogin() {
    setError("");
    setSuccess("");
    setBusy(true);
    const res = await loginWithGoogle(nextPath);
    if (res.error) {
      setBusy(false);
      setError(res.error);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (mode === "signup" && !acceptedTerms) {
      setError("Vui lòng tích đồng ý với Chính sách quyền riêng tư và Điều khoản sử dụng.");
      return;
    }

    setBusy(true);

    if (mode === "forgot") {
      const res = await requestPasswordReset(email);
      setBusy(false);
      if (res.error) {
        setError(res.error);
        return;
      }
      setSuccess(
        "Đã gửi email đặt lại mật khẩu! Vui lòng mở hộp thư (kiểm tra cả mục Spam/Rác) và bấm vào đường link trong email để tạo mật khẩu mới."
      );
      return;
    }

    const res =
      mode === "login"
        ? await loginWithEmail(email, password)
        : await signUpWithEmail(email, password, fullName);
    setBusy(false);
    if (res.error) {
      setError(res.error);
      return;
    }
    router.replace(nextPath);
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-md py-10">
      <div
        ref={cardRef}
        className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-7 shadow-sm"
      >
        <div className="mb-6 text-center">
          <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-red-800 text-amber-300">
            <GraduationCap className="h-6 w-6" />
          </span>
          <h1 className="text-xl font-black">
            {mode === "login"
              ? "Đăng nhập tài khoản"
              : mode === "signup"
              ? "Tạo tài khoản học sinh"
              : "Quên mật khẩu"}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {mode === "forgot"
              ? "Nhập Email đã đăng ký để nhận link đặt lại mật khẩu."
              : nextPath !== "/"
              ? "Bạn cần đăng nhập hoặc đăng ký tài khoản để truy cập mục này."
              : "Bắt buộc đăng ký hoặc đăng nhập tài khoản để vào học, làm đề và lưu tiến độ."}
          </p>
        </div>

        {!isSupabaseReady && (
          <div className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200">
            <strong>Chế độ xem thử:</strong> chưa gắn key Supabase nên tài khoản và điểm sẽ lưu tạm
            trên trình duyệt này. Khi thêm <code>NEXT_PUBLIC_SUPABASE_URL</code> &amp;{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> sẽ tự đồng bộ đám mây!
          </div>
        )}

        {mode !== "forgot" ? (
          <div className="relative mb-5 grid grid-cols-2 rounded-full bg-[var(--pill-bg)] p-1">
            <span
              ref={pillRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-[var(--surface)] shadow-sm"
            />
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
                setSuccess("");
              }}
              className={`relative z-10 cursor-pointer rounded-full py-2 text-sm font-bold transition-colors ${
                mode === "login"
                  ? "text-red-800 dark:text-amber-300"
                  : "text-[var(--muted)]"
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError("");
                setSuccess("");
              }}
              className={`relative z-10 cursor-pointer rounded-full py-2 text-sm font-bold transition-colors ${
                mode === "signup"
                  ? "text-red-800 dark:text-amber-300"
                  : "text-[var(--muted)]"
              }`}
            >
              Đăng ký
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
              setSuccess("");
            }}
            className="mb-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[var(--muted)] hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Quay lại đăng nhập
          </button>
        )}

        {mode !== "forgot" && (
          <div className="mb-4">
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleGoogleLogin()}
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 text-sm font-bold text-[var(--ink)] shadow-xs transition hover:border-red-300 hover:bg-[var(--pill-bg)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <svg className="h-4.5 w-4.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Tiếp tục với Google
            </button>
            <div className="my-4 flex items-center gap-3">
              <span className="h-px flex-1 bg-[var(--line)]" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                Hoặc dùng Email
              </span>
              <span className="h-px flex-1 bg-[var(--line)]" />
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label htmlFor="auth-fullname" className="mb-1 block text-xs font-bold text-[var(--muted)]">
                Họ và tên
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--muted)]" />
                <input
                  id="auth-fullname"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="VD: Nguyễn Văn A"
                  className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-9 pr-3 text-sm outline-none focus:border-red-500"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="mb-1 block text-xs font-bold text-[var(--muted)]">
              {mode === "login" ? "Email / Tên đăng nhập" : "Email"}
            </label>
            <div className="relative">
              {mode === "login" ? (
                <User className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--muted)]" />
              ) : (
                <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--muted)]" />
              )}
              <input
                id="auth-email"
                type={mode === "login" ? "text" : "email"}
                autoComplete={mode === "login" ? "username" : "email"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={mode === "login" ? "Email hoặc tên đăng nhập" : "hocsinh@gmail.com"}
                className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-9 pr-3 text-sm outline-none focus:border-red-500"
              />
            </div>
          </div>

          {mode !== "forgot" && (
            <div>
              <div className="mb-1 flex items-center justify-between">
                <label htmlFor="auth-password" className="block text-xs font-bold text-[var(--muted)]">
                  Mật khẩu
                </label>
                {mode === "login" && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode("forgot");
                      setError("");
                      setSuccess("");
                    }}
                    className="cursor-pointer text-xs font-semibold text-red-800 hover:underline dark:text-amber-300"
                  >
                    Quên mật khẩu?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--muted)]" />
                <input
                  id="auth-password"
                  type={showPass ? "text" : "password"}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tối thiểu 8 ký tự"
                  className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-9 pr-10 text-sm outline-none focus:border-red-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label={showPass ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  className="absolute right-2.5 top-2.5 cursor-pointer text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )}

          {mode === "signup" && (
            <label
              htmlFor="auth-terms"
              className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed transition ${
                acceptedTerms
                  ? "border-emerald-300 bg-emerald-50/60 text-[var(--ink)] dark:border-emerald-800/60 dark:bg-emerald-950/25"
                  : "border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:border-red-300"
              }`}
            >
              <input
                id="auth-terms"
                type="checkbox"
                required
                checked={acceptedTerms}
                onChange={(e) => {
                  setAcceptedTerms(e.target.checked);
                  if (e.target.checked) setError("");
                }}
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-red-800"
              />
              <span>
                Tôi đã đọc và đồng ý với{" "}
                <Link
                  href="/quyen-rieng-tu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap font-bold text-red-800 underline dark:text-amber-300"
                >
                  Chính sách quyền riêng tư
                </Link>
                ,{" "}
                <Link
                  href="/dieu-khoan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap font-bold text-red-800 underline dark:text-amber-300"
                >
                  Điều khoản sử dụng
                </Link>{" "}
                và việc lưu trữ thông tin tài khoản, tiến độ học tập.
              </span>
            </label>
          )}

          {error && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 dark:bg-red-950/50 dark:text-red-300">
              {error}
            </p>
          )}

          {success && (
            <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-semibold leading-relaxed text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/40 dark:text-emerald-300">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={busy || (mode === "signup" && !acceptedTerms)}
            className="h-11 w-full cursor-pointer rounded-xl bg-red-800 text-sm font-bold text-white transition hover:bg-red-900 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy
              ? "Đang xử lý…"
              : mode === "login"
              ? "Đăng nhập"
              : mode === "signup"
              ? "Tạo tài khoản"
              : "Gửi link đặt lại mật khẩu"}
          </button>
        </form>
      </div>
    </div>
  );
}
