"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Timer,
  Trophy,
} from "lucide-react";
import { useEffect, useState } from "react";
import { REAL_ENGLISH_EXAMS } from "@/data/engRealExams";
import { PROGRESS_SYNC_EVENT, getAttempts } from "@/lib/storage";
import type { ExamAttempt } from "@/types";

export default function DeThucChienPage() {
  const [subject, setSubject] = useState<"anh" | "toan">("anh");
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);

  useEffect(() => {
    const load = () => setAttempts(getAttempts());
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  const getBestAttempt = (examId: string): ExamAttempt | null => {
    const list = attempts.filter((a) => a.examId === examId);
    if (!list.length) return null;
    return list.reduce((best, cur) => (cur.score > best.score ? cur : best));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-800 dark:bg-red-950/60 dark:text-amber-300">
          <Timer className="h-3.5 w-3.5" /> Phòng thi thực chiến · Không có chế độ luyện tập
        </span>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">
          Đề thực chiến tuyển sinh vào 10
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Đề thi chính thức các năm của TP.HCM, chia theo từng môn. Môn <strong>Tiếng Anh</strong> bấm giờ chuẩn <strong>90 phút / đề</strong>, thoát ra sẽ mất tiến trình đang làm và tự động nộp khi hết giờ.
        </p>

        {/* Subject Tabs */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:max-w-lg">
          <button
            type="button"
            onClick={() => setSubject("anh")}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3 text-sm font-extrabold transition active:scale-[0.98] ${
              subject === "anh"
                ? "border-emerald-600 bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-emerald-400"
            }`}
          >
            <BookOpenCheck className="h-4 w-4 shrink-0" />
            <span>Tiếng Anh</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-black ${
                subject === "anh"
                  ? "bg-white/20 text-white"
                  : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
              }`}
            >
              {REAL_ENGLISH_EXAMS.length} đề
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubject("toan")}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3 text-sm font-extrabold transition active:scale-[0.98] ${
              subject === "toan"
                ? "border-red-700 bg-gradient-to-br from-red-800 to-rose-700 text-white shadow-md"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-red-400"
            }`}
          >
            <Calculator className="h-4 w-4 shrink-0" />
            <span>Toán</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-black ${
                subject === "toan"
                  ? "bg-white/20 text-white"
                  : "bg-[var(--pill-bg)] text-[var(--muted)]"
              }`}
            >
              Sắp có
            </span>
          </button>
        </div>
      </div>

      {subject === "anh" ? (
        <div key="eng-real" className="animate-panel-switch space-y-4">
          {/* Exam rules banner */}
          <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50/80 px-4 py-3 text-xs leading-relaxed text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
            <p>
              <strong>Quy chế phòng thi:</strong> Mỗi đề gồm <strong>40 câu (90 phút)</strong>, thang điểm 10 (0,25đ/câu). <strong>Không có chế độ luyện tập</strong> và không dùng AI trong khi làm bài. Nếu thoát giữa chừng, bài đang làm sẽ bị hủy.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REAL_ENGLISH_EXAMS.map((exam) => {
              const best = getBestAttempt(exam.id);
              const isLatest = exam.id === "anh-ts10-2026";
              return (
                <article
                  key={exam.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md dark:hover:border-red-700"
                >
                  <div
                    className={`p-5 text-white ${
                      isLatest
                        ? "bg-gradient-to-br from-red-800 via-red-700 to-rose-700"
                        : "bg-gradient-to-br from-emerald-700 to-teal-700"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-xs">
                        {exam.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-200">
                        <Clock className="h-3.5 w-3.5" /> {exam.durationMinutes}p
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-black leading-snug">
                      {exam.yearLabel}
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-white/90">
                      Môn Tiếng Anh · Tuyển sinh 10 TP.HCM
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div className="space-y-2.5">
                      <p className="text-xs leading-relaxed text-[var(--muted)]">
                        {exam.subtitle}
                      </p>
                      <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                        <span className="rounded-full bg-[var(--pill-bg)] px-2.5 py-0.5 text-[var(--ink)]">
                          {exam.questions.length} câu
                        </span>
                        <span className="rounded-full bg-[var(--pill-bg)] px-2.5 py-0.5 text-[var(--ink)]">
                          7 phần chuẩn đề thi
                        </span>
                        {best && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 ${
                              best.score < 5
                                ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                                : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                            }`}
                          >
                            {best.score < 5 ? (
                              <Trophy className="h-3 w-3" />
                            ) : (
                              <CheckCircle2 className="h-3 w-3" />
                            )}
                            Cao nhất: {best.score}/10
                          </span>
                        )}
                      </div>
                    </div>

                    <Link
                      href={`/de-thuc-chien/${exam.id}`}
                      className="mt-4 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-red-800 px-4 text-xs font-extrabold text-white transition hover:bg-red-900 active:scale-[0.98]"
                    >
                      Vào phòng thi 90 phút <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          key="math-real"
          className="animate-panel-switch rounded-3xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-6 py-12 text-center shadow-sm"
        >
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300">
            <Calculator className="h-7 w-7" />
          </span>
          <h2 className="mt-4 text-xl font-black text-[var(--ink)]">
            Đang biên soạn — sẽ sớm ra mắt
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--muted)]">
            Các bộ đề thực chiến môn <strong>Toán</strong> đang được biên soạn và kiểm duyệt kỹ lưỡng. Trong lúc chờ đợi, bạn có thể thử sức với <strong>5 đề Tiếng Anh chính thức</strong> các năm!
          </p>
          <button
            type="button"
            onClick={() => setSubject("anh")}
            className="mt-5 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-emerald-700 px-5 text-sm font-bold text-white transition hover:bg-emerald-800 active:scale-95"
          >
            <BookOpenCheck className="h-4 w-4" /> Xem đề thực chiến Tiếng Anh
          </button>
        </div>
      )}
    </div>
  );
}
