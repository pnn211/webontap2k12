"use client";

import Link from "next/link";
import { BookOpenCheck, Clock, Sparkles, Timer } from "lucide-react";

export default function DeThucChienPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          Phòng thi bấm giờ 60 phút
        </span>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">Đề thực chiến tuyển sinh vào 10</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Mỗi đề có đồng hồ đếm ngược <strong>60 phút</strong>, lưới chọn câu hỏi, tự động nộp bài khi hết giờ và lưu điểm vào tab Tiến độ.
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
          Các bộ đề thực chiến bấm giờ 60 phút đang được biên soạn. Trong lúc chờ đợi, bạn có thể luyện tập ở chuyên mục{" "}
          <strong>Tiếng Anh</strong> (có sẵn chế độ Thực chiến theo từng chuyên đề) hoặc hỏi <strong>Gia sư AI</strong>.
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
                    prompt: "Bạn có thể gợi ý giúp mình một đề luyện tập ôn thi vào 10 TP.HCM được không?",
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
          <Timer className="h-3.5 w-3.5" /> Đề thi sẽ được cập nhật sớm nhất có thể.
        </p>
      </div>
    </div>
  );
}
