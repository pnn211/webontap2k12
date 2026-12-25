"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Clock,
  Eye,
  History,
  ShieldAlert,
  Timer,
  Trophy,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { REAL_ENGLISH_EXAMS } from "@/data/engRealExams";
import { PROGRESS_SYNC_EVENT, getAttempts } from "@/lib/storage";
import type { ExamAttempt } from "@/types";

function formatClock(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatDateTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function DeThucChienPage() {
  const [subject, setSubject] = useState<"anh" | "toan" | "history">("anh");
  const [engFilter, setEngFilter] = useState<"all" | "official" | "vedich">("all");
  const [historyFilter, setHistoryFilter] = useState<"all" | "low" | "pass">("all");
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);

  useEffect(() => {
    const load = () => setAttempts(getAttempts());
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  const realExamIds = useMemo(
    () => new Set(REAL_ENGLISH_EXAMS.map((e) => e.id)),
    []
  );

  const realAttempts = useMemo(
    () => attempts.filter((a) => realExamIds.has(a.examId)),
    [attempts, realExamIds]
  );

  const officialCount = useMemo(
    () => REAL_ENGLISH_EXAMS.filter((e) => !e.id.startsWith("anh-vd-")).length,
    []
  );
  const veDichCount = useMemo(
    () => REAL_ENGLISH_EXAMS.filter((e) => e.id.startsWith("anh-vd-")).length,
    []
  );

  const visibleEnglishExams = useMemo(() => {
    if (engFilter === "official") {
      return REAL_ENGLISH_EXAMS.filter((e) => !e.id.startsWith("anh-vd-"));
    }
    if (engFilter === "vedich") {
      return REAL_ENGLISH_EXAMS.filter((e) => e.id.startsWith("anh-vd-"));
    }
    return REAL_ENGLISH_EXAMS;
  }, [engFilter]);

  const filteredHistory = useMemo(() => {
    if (historyFilter === "low") return realAttempts.filter((a) => a.score < 5);
    if (historyFilter === "pass") return realAttempts.filter((a) => a.score >= 5);
    return realAttempts;
  }, [realAttempts, historyFilter]);

  const getBestAttempt = (examId: string): ExamAttempt | null => {
    const list = realAttempts.filter((a) => a.examId === examId);
    if (!list.length) return null;
    return list.reduce((best, cur) => (cur.score > best.score ? cur : best));
  };

  const getLatestAttempt = (examId: string): ExamAttempt | null => {
    const list = realAttempts.filter((a) => a.examId === examId);
    if (!list.length) return null;
    return list[0];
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

        {/* Subject & History Tabs */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:max-w-2xl">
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

          <button
            type="button"
            onClick={() => setSubject("history")}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3 text-sm font-extrabold transition active:scale-[0.98] ${
              subject === "history"
                ? "border-indigo-600 bg-gradient-to-br from-indigo-600 to-blue-700 text-white shadow-md"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-indigo-400"
            }`}
          >
            <History className="h-4 w-4 shrink-0" />
            <span>Lịch sử làm bài</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-black ${
                subject === "history"
                  ? "bg-white/20 text-white"
                  : "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
              }`}
            >
              {realAttempts.length}
            </span>
          </button>
        </div>
      </div>

      {subject === "anh" && (
        <div key="eng-real" className="animate-panel-switch space-y-4">
          {/* Exam rules banner */}
          <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50/80 px-4 py-3 text-xs leading-relaxed text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
            <p>
              <strong>Quy chế phòng thi:</strong> Mỗi đề gồm <strong>40 câu (90 phút)</strong>, thang điểm 10 (0,25đ/câu). <strong>Không có chế độ luyện tập</strong> và không dùng AI trong khi làm bài. Sau khi nộp, bài làm cùng điểm, số câu đúng/sai và đáp án chi tiết sẽ được lưu vào mục <strong>Lịch sử làm bài</strong>.
            </p>
          </div>

          {/* Exam category filter */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: `Tất cả (${REAL_ENGLISH_EXAMS.length})` },
                { id: "official", label: `Đề chính thức (${officialCount})` },
                { id: "vedich", label: `Bộ đề Về đích (${veDichCount})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setEngFilter(f.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  engFilter === f.id
                    ? "bg-emerald-700 text-white shadow-xs"
                    : "border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-emerald-400 hover:text-[var(--ink)]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleEnglishExams.map((exam) => {
              const best = getBestAttempt(exam.id);
              const latest = getLatestAttempt(exam.id);
              const isLatest = exam.id === "anh-ts10-2026";
              const isVeDich = exam.id.startsWith("anh-vd-");
              return (
                <article
                  key={exam.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md dark:hover:border-red-700"
                >
                  <div
                    className={`p-5 text-white ${
                      isLatest
                        ? "bg-gradient-to-br from-red-800 via-red-700 to-rose-700"
                        : isVeDich
                        ? "bg-gradient-to-br from-indigo-700 to-blue-700"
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

                    <div className="mt-4 flex flex-col gap-2">
                      <Link
                        href={`/de-thuc-chien/${exam.id}`}
                        className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-red-800 px-4 text-xs font-extrabold text-white transition hover:bg-red-900 active:scale-[0.98]"
                      >
                        Vào phòng thi 90 phút <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {latest && (
                        <Link
                          href={`/de-thuc-chien/${exam.id}?review=${encodeURIComponent(latest.id)}`}
                          className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 text-xs font-bold text-[var(--ink)] transition hover:border-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                        >
                          <Eye className="h-3.5 w-3.5" /> Xem lại lần làm gần nhất ({latest.correctCount}/{latest.totalCount} đúng)
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {subject === "toan" && (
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
            Các bộ đề thực chiến môn <strong>Toán</strong> đang được biên soạn và kiểm duyệt kỹ lưỡng. Trong lúc chờ đợi, bạn có thể thử sức với <strong>{REAL_ENGLISH_EXAMS.length} đề Tiếng Anh</strong> (đề chính thức &amp; bộ đề Về đích)!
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

      {subject === "history" && (
        <div key="history-real" className="animate-panel-switch space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5 shadow-xs">
            <div>
              <h2 className="text-base font-black text-[var(--ink)]">
                Lịch sử các đề thực chiến đã làm
              </h2>
              <p className="text-xs text-[var(--muted)]">
                Bấm <strong>Xem lại bài làm &amp; đáp án</strong> ở mỗi lần nộp để xem câu đúng, câu sai và lời giải chi tiết.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: `Tất cả (${realAttempts.length})` },
                  {
                    id: "pass",
                    label: `Đạt ≥ 5 (${realAttempts.filter((a) => a.score >= 5).length})`,
                  },
                  {
                    id: "low",
                    label: `Dưới 5 (${realAttempts.filter((a) => a.score < 5).length})`,
                  },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setHistoryFilter(f.id)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    historyFilter === f.id
                      ? "bg-red-800 text-white"
                      : "bg-[var(--pill-bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredHistory.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-6 py-12 text-center shadow-sm">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
                <History className="h-7 w-7" />
              </span>
              <h3 className="mt-4 text-lg font-black text-[var(--ink)]">
                {realAttempts.length === 0
                  ? "Chưa có đề thực chiến nào được nộp"
                  : "Không có bài làm nào khớp bộ lọc này"}
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[var(--muted)]">
                {realAttempts.length === 0
                  ? "Hãy chọn một đề Tiếng Anh, làm bài và bấm Nộp bài để lưu điểm, số câu đúng/sai và đáp án chi tiết."
                  : "Hãy chọn bộ lọc khác để xem lại các lần làm bài."}
              </p>
              {realAttempts.length === 0 && (
                <button
                  type="button"
                  onClick={() => setSubject("anh")}
                  className="mt-4 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-emerald-700 px-5 text-xs font-bold text-white hover:bg-emerald-800"
                >
                  <BookOpenCheck className="h-4 w-4" /> Làm đề ngay
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredHistory.map((a) => {
                const wrongCount = Math.max(0, a.totalCount - a.correctCount);
                const isLow = a.score < 5;
                const hasDetail = Boolean(
                  (a.mcqAnswers && Object.keys(a.mcqAnswers).length > 0) ||
                    (a.textAnswers && Object.keys(a.textAnswers).length > 0)
                );
                return (
                  <article
                    key={a.id}
                    className={`flex flex-col justify-between gap-4 rounded-2xl border bg-[var(--surface)] p-4 shadow-xs transition sm:flex-row sm:items-center sm:p-5 ${
                      isLow
                        ? "border-rose-300/80 dark:border-rose-800/70"
                        : "border-[var(--line)] hover:border-emerald-400"
                    }`}
                  >
                    <div className="min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          Tiếng Anh
                        </span>
                        <span className="text-[11px] font-semibold text-[var(--muted)]">
                          {formatDateTime(a.createdAt)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--muted)]">
                          <Clock className="h-3 w-3" /> {formatClock(a.durationSeconds)}
                        </span>
                      </div>

                      <h3 className="text-sm font-black text-[var(--ink)] sm:text-base">
                        {a.examTitle}
                      </h3>

                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                        <span
                          className={`rounded-full px-2.5 py-0.5 tabular-nums ${
                            isLow
                              ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                              : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                          }`}
                        >
                          {a.score} / 10 điểm
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" /> {a.correctCount} đúng
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
                          <XCircle className="h-3.5 w-3.5" /> {wrongCount} sai
                        </span>
                        {!hasDetail && (
                          <span className="rounded-full bg-[var(--pill-bg)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--muted)]">
                            Bản lưu cũ (chỉ lưu đúng/sai)
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <Link
                        href={`/de-thuc-chien/${a.examId}?review=${encodeURIComponent(a.id)}`}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-red-800 px-4 text-xs font-extrabold text-white transition hover:bg-red-900 active:scale-[0.98]"
                      >
                        <Eye className="h-3.5 w-3.5" /> Xem bài làm &amp; đáp án
                      </Link>
                      <Link
                        href={`/de-thuc-chien/${a.examId}`}
                        className="inline-flex h-10 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 text-xs font-bold text-[var(--ink)] transition hover:border-red-300"
                      >
                        Làm lại
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
