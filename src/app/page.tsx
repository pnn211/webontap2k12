"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Calculator,
  Layers,
  MessageSquare,
  School,
  Sparkles,
  Timer,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { MATH_SETS, SAMPLE_DECKS, SAMPLE_QUESTIONS } from "@/data/sampleData";
import { PROGRESS_SYNC_EVENT, getAttempts, getMasteredCards } from "@/lib/storage";
import { SITE_CONFIG } from "@/lib/siteConfig";
import type { ExamAttempt } from "@/types";

export default function HomePage() {
  const { user } = useAuth();
  const [masteredCount, setMasteredCount] = useState(0);
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);

  useEffect(() => {
    const load = () => {
      setMasteredCount(getMasteredCards().length);
      setAttempts(getAttempts());
    };
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  const totalCards = SAMPLE_DECKS.reduce((sum, d) => sum + d.cards.length, 0);
  const avgScore = attempts.length
    ? (attempts.reduce((s, a) => s + a.score, 0) / attempts.length).toFixed(1)
    : "—";

  const quickCards = [
    {
      href: "/toan",
      title: "Toán (Đề 1, Đề 2…)",
      desc: "Chia đúng cấu trúc đề tuyển sinh TP.HCM (Bài 1 → Bài 7) kèm lời giải từng bước.",
      meta: `${MATH_SETS.length} bộ đề · ${SAMPLE_QUESTIONS.filter((q) => q.subject === "toan").length} câu`,
      icon: Calculator,
      accent: "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-300",
    },
    {
      href: "/tieng-anh",
      title: "Tiếng Anh toàn diện",
      desc: "Gộp Flashcard từ vựng theo chủ đề và chuyên đề Trắc nghiệm, Phát âm, Trọng âm, Biển báo.",
      meta: `${SAMPLE_DECKS.length} chủ đề · 19 đề luyện`,
      icon: BookOpenCheck,
      accent: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    },
    {
      href: "/de-thuc-chien",
      title: "Đề thực chiến 60 phút",
      desc: "Phòng thi bấm giờ chuẩn 60 phút, tự động nộp khi hết giờ và lưu lịch sử điểm.",
      meta: "Mô phỏng phòng thi",
      icon: Timer,
      accent: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    },
    {
      href: "/tuyen-sinh",
      title: "Thông tin Tuyển sinh",
      desc: "Cập nhật lịch thi, điểm chuẩn các trường THPT và chỉ tiêu, tỉ lệ chọi TP.HCM.",
      meta: "Sẵn sàng cập nhật",
      icon: School,
      accent: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#6b0f1a] via-[#991b1b] to-[#4c0519] px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-rose-400/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-black/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-200">
            <Sparkles className="h-3.5 w-3.5" />
            Cổng ôn tập Toán &amp; Tiếng Anh
          </div>

          <h1 className="text-3xl font-black leading-tight tracking-tight text-amber-300 drop-shadow sm:text-5xl">
            {SITE_CONFIG.title.toUpperCase()}
          </h1>

          <div className="mx-auto inline-block rounded-xl bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 px-5 py-2 text-sm font-extrabold uppercase tracking-wide text-red-950 shadow-md sm:text-base">
            {SITE_CONFIG.tagline}
          </div>

          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-red-50/90 sm:text-base">
            Tổng hợp bài tập Toán theo cấu trúc Bài 1 → Bài 7 kèm lời giải chi tiết,
            Flashcard từ vựng Tiếng Anh, chuyên đề Trắc nghiệm, Phát âm, Trọng âm, Biển báo và Gia sư AI.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/kiem-tra-anh/multiple_choice"
              className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-extrabold text-red-950 shadow-lg transition hover:bg-amber-200"
            >
              <Timer className="h-4 w-4" />
              Làm thử một đề
            </Link>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("ask-ai", {
                    detail: {
                      prompt: `Hãy gợi ý cho mình lộ trình ôn thi Toán và Tiếng Anh vào 10 TP.HCM hiệu quả nhất cho học sinh ${SITE_CONFIG.cohort}.`,
                    },
                  })
                )
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            >
              <Sparkles className="h-4 w-4 text-amber-300" />
              Hỏi Gia sư AI
            </button>
          </div>
        </div>
      </section>

      {/* Logged-in stats OR clean intro banner for guests */}
      {user ? (
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Chủ đề Flashcard", value: `${SAMPLE_DECKS.length} chủ đề` },
            { label: "Từ vựng đã thuộc", value: `${masteredCount}/${totalCards}` },
            { label: "Số bài đã nộp", value: `${attempts.length}` },
            { label: "Điểm trung bình", value: `${avgScore}` },
          ].map((st) => (
            <div
              key={st.label}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-center shadow-sm"
            >
              <p className="text-2xl font-black text-red-800 dark:text-amber-300">{st.value}</p>
              <p className="mt-0.5 text-xs font-medium text-[var(--muted)]">{st.label}</p>
            </div>
          ))}
        </section>
      ) : (
        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              <Layers className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-extrabold">
                Học miễn phí, chia đề ngắn gọn nhẹ cho {SITE_CONFIG.cohort}
              </h2>
              <p className="mt-0.5 text-sm text-[var(--muted)]">
                Luyện từng đề ngắn 20–30 câu theo chế độ <strong>Luyện tập có AI</strong> hoặc{" "}
                <strong>Thực chiến 30p</strong>. Đăng nhập để lưu đồng bộ tiến độ và điểm số giữa các thiết bị.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              href="/kiem-tra-anh/pronunciation"
              className="rounded-full bg-red-800 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-red-900"
            >
              Làm thử một đề
            </Link>
            <Link
              href="/login"
              className="rounded-full border border-[var(--line)] bg-[var(--pill-bg)] px-5 py-2.5 text-xs font-bold transition hover:border-red-400"
            >
              Đăng nhập
            </Link>
          </div>
        </section>
      )}

      {/* 4 Core Study Cards */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold">Bắt đầu ôn tập ngay</h2>
            <p className="text-sm text-[var(--muted)]">
              Chọn môn hoặc chuyên đề bạn muốn luyện hôm nay
            </p>
          </div>
          <Link
            href="/tien-do"
            className="hidden items-center gap-1 text-sm font-bold text-red-800 hover:underline dark:text-amber-300 sm:flex"
          >
            <TrendingUp className="h-4 w-4" /> Xem tiến độ
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickCards.map(({ href, title, desc, meta, icon: Icon, accent }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md dark:hover:border-red-700"
            >
              <div>
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold group-hover:text-red-800 dark:group-hover:text-amber-300">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{desc}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3 text-xs font-semibold">
                <span className="text-[var(--muted)]">{meta}</span>
                <span className="inline-flex items-center gap-1 text-red-800 dark:text-amber-300">
                  Mở <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Community Teaser */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            <MessageSquare className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-base font-bold">Cộng đồng hỏi bài {SITE_CONFIG.cohort}</h3>
            <p className="text-sm text-[var(--muted)]">
              Gặp câu khó? Đăng lên để cùng nhau trao đổi cách giải và chia sẻ mẹo ôn thi hữu ích.
            </p>
          </div>
        </div>
        <Link
          href="/cong-dong"
          className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--pill-bg)] px-5 py-2.5 text-sm font-bold transition hover:border-red-400"
        >
          Vào Cộng đồng →
        </Link>
      </section>
    </div>
  );
}
