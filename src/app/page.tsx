"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckSquare,
  Layers,
  MessageSquare,
  Sparkles,
  Timer,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SAMPLE_DECKS, SAMPLE_EXAMS, SAMPLE_QUESTIONS } from "@/data/sampleData";
import { getAttempts, getMasteredCards } from "@/lib/storage";
import type { ExamAttempt } from "@/types";

export default function HomePage() {
  const [masteredCount, setMasteredCount] = useState(0);
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);

  useEffect(() => {
    setMasteredCount(getMasteredCards().length);
    setAttempts(getAttempts());
  }, []);

  const totalCards = SAMPLE_DECKS.reduce((sum, d) => sum + d.cards.length, 0);
  const avgScore = attempts.length
    ? (attempts.reduce((s, a) => s + a.score, 0) / attempts.length).toFixed(1)
    : "—";

  const quickCards = [
    {
      href: "/toan",
      title: "Toán (Bài 1 → Bài 7)",
      desc: "Chia đúng cấu trúc đề tuyển sinh TP.HCM kèm công thức KaTeX & lời giải từng bước.",
      meta: `${SAMPLE_QUESTIONS.filter((q) => q.subject === "toan").length} câu mẫu`,
      icon: Calculator,
      accent: "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-300",
    },
    {
      href: "/flashcards",
      title: "Flashcard Tiếng Anh",
      desc: "Ôn từ vựng theo từng chủ đề, lật thẻ 3D mượt mà, phát âm chuẩn & theo dõi đã thuộc.",
      meta: `${SAMPLE_DECKS.length} chủ đề · ${totalCards} từ`,
      icon: Layers,
      accent: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    },
    {
      href: "/kiem-tra-anh",
      title: "Kiểm tra Tiếng Anh",
      desc: "Luyện tập riêng 4 phần: Từ vựng, Phát âm/Nhấn âm, Trọng âm và Ngữ pháp.",
      meta: "Chấm điểm tức thì",
      icon: CheckSquare,
      accent: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
    },
    {
      href: "/de-thuc-chien",
      title: "Đề thực chiến 60 phút",
      desc: "Phòng thi bấm giờ chuẩn 60 phút, tự động nộp khi hết giờ và lưu lịch sử điểm.",
      meta: `${SAMPLE_EXAMS.filter((e) => e.examKind === "mock_60").length} đề thi thử`,
      icon: Timer,
      accent: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Tenschool-inspired Crimson & Gold Hero Banner (no photo background) */}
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
            Cổng ôn tập Toán & Tiếng Anh
          </div>

          <h1 className="text-3xl font-black leading-tight tracking-tight text-amber-300 drop-shadow sm:text-5xl">
            2K12 ÔN THI TUYỂN SINH VÀO 10 TPHCM
          </h1>

          <div className="mx-auto inline-block rounded-xl bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 px-5 py-2 text-sm font-extrabold uppercase tracking-wide text-red-950 shadow-md sm:text-base">
            Trang web tổng hợp tài liệu ôn thi và luyện tập
          </div>

          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-red-50/90 sm:text-base">
            Tổng hợp bài tập Toán theo đúng cấu trúc đề Bài 1 → Bài 7 kèm lời giải chi tiết,
            Flashcard từ vựng Tiếng Anh theo chủ đề, bài kiểm tra nhanh, đề thực chiến bấm giờ
            60 phút và gia sư AI giải bài 24/7.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/de-thuc-chien"
              className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-extrabold text-red-950 shadow-lg transition hover:bg-amber-200"
            >
              <Timer className="h-4 w-4" />
              Vào thi thử 60 phút
            </Link>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("ask-ai", {
                    detail: {
                      prompt: "Hãy gợi ý cho mình lộ trình ôn thi Toán và Tiếng Anh vào 10 TP.HCM hiệu quả nhất.",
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

      {/* Quick Stats */}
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

      {/* 4 Core Study Cards */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold">Bắt đầu ôn tập ngay</h2>
            <p className="text-sm text-[var(--muted)]">
              Chọn môn hoặc kỹ năng bạn muốn luyện hôm nay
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
            <h3 className="text-base font-bold">Cộng đồng hỏi bài 2K12</h3>
            <p className="text-sm text-[var(--muted)]">
              Gặp câu khó? Đăng lên để bạn bè cùng lớp và giáo viên hỗ trợ giải đáp ngay.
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
