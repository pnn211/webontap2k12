"use client";

import Link from "next/link";
import { BookOpenCheck, Calculator, Clock, Sparkles } from "lucide-react";

export default function ToanIndexPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <span className="inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-800 dark:bg-red-950/60 dark:text-amber-300">
          Cấu trúc đề tuyển sinh lớp 10 TP.HCM
        </span>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">
          Luyện tập Toán theo Đề
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Bài tập Toán theo cấu trúc đề tuyển sinh TP.HCM (Bài 1 → Bài 7) kèm gợi ý và lời giải chi tiết từng bước.
        </p>
      </div>

      <div className="rounded-3xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-6 py-12 text-center shadow-sm">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300">
          <Clock className="h-7 w-7" />
        </span>
        <h2 className="mt-4 text-xl font-black text-[var(--ink)]">
          Đang biên soạn — sẽ sớm ra mắt
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--muted)]">
          Các bộ đề và bài tập Toán đang được biên soạn và kiểm duyệt kỹ lưỡng trước khi đăng tải. Trong lúc chờ đợi, bạn có thể ôn trước môn{" "}
          <strong>Tiếng Anh</strong> hoặc hỏi bài trực tiếp với <strong>Gia sư AI</strong>.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/tieng-anh"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-red-800 px-5 text-sm font-bold text-white transition hover:bg-red-900 active:scale-95"
          >
            <BookOpenCheck className="h-4 w-4" /> Ôn Tiếng Anh ngay
          </Link>
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("ask-ai", {
                  detail: {
                    prompt: "Bạn có thể giúp mình giải một bài Toán ôn thi vào 10 TP.HCM được không?",
                  },
                })
              )
            }
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--pill-bg)] px-5 text-sm font-bold transition hover:border-red-400 active:scale-95"
          >
            <Sparkles className="h-4 w-4 text-amber-500" /> Hỏi Gia sư AI
          </button>
        </div>

        <p className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)]">
          <Calculator className="h-3.5 w-3.5" /> Tài liệu sẽ được cập nhật sớm nhất có thể.
        </p>
      </div>
    </div>
  );
}
