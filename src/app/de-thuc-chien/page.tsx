"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Eye,
  Timer,
  X,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { REAL_ENGLISH_EXAMS } from "@/data/engRealExams";
import { MATH_REFERENCE_SETS } from "@/data/mathExams";
import { PROGRESS_SYNC_EVENT, getAttempts } from "@/lib/storage";
import type { ExamAttempt } from "@/types";

interface ConfirmExamTarget {
  id: string;
  label: string;
  subtitle: string;
  durationMinutes: number;
  questionCount: number;
  subject: "anh" | "toan";
}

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
  const router = useRouter();
  const [view, setView] = useState<"anh" | "toan" | "done">("anh");
  const [doneFilter, setDoneFilter] = useState<"all" | "pass" | "low">("all");
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [confirmExam, setConfirmExam] = useState<ConfirmExamTarget | null>(null);

  useEffect(() => {
    const load = () => setAttempts(getAttempts());
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  const officialExams = useMemo(
    () => REAL_ENGLISH_EXAMS.filter((e) => !e.id.startsWith("anh-vd-")),
    []
  );
  const veDichExams = useMemo(
    () => REAL_ENGLISH_EXAMS.filter((e) => e.id.startsWith("anh-vd-")),
    []
  );

  const realExamIds = useMemo(
    () =>
      new Set([
        ...REAL_ENGLISH_EXAMS.map((e) => e.id),
        ...MATH_REFERENCE_SETS.map((s) => s.id),
      ]),
    []
  );

  const mathByCum = useMemo(() => {
    const map = new Map<number, typeof MATH_REFERENCE_SETS>();
    for (const s of MATH_REFERENCE_SETS) {
      const c = s.cum || 0;
      const arr = map.get(c) || [];
      arr.push(s);
      map.set(c, arr);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, []);

  const realAttempts = useMemo(
    () => attempts.filter((a) => realExamIds.has(a.examId)),
    [attempts, realExamIds]
  );

  const filteredDone = useMemo(() => {
    if (doneFilter === "low") return realAttempts.filter((a) => a.score < 5);
    if (doneFilter === "pass") return realAttempts.filter((a) => a.score >= 5);
    return realAttempts;
  }, [realAttempts, doneFilter]);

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
      {/* Clean Neutral Header — exam metadata shown ONCE here */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-black text-[var(--ink)] sm:text-2xl">
              Đề thực chiến vào 10
            </h1>
            <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
              {view === "toan"
                ? "Toán · Tuyển sinh 10 TP.HCM · 7 bài tự luận · 120 phút · Thang điểm 10"
                : "Tiếng Anh · Tuyển sinh 10 TP.HCM · 40 câu · 90 phút · Thang điểm 10"}
            </p>
          </div>

          {/* Separated right-corner button — clearly distinct from subject tabs */}
          <button
            type="button"
            onClick={() => setView("done")}
            className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition active:scale-[0.98] sm:h-10 sm:px-3.5 ${
              view === "done"
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--surface)]"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--muted)]"
            }`}
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            <span>Bài đã làm</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-black leading-none ${
                view === "done"
                  ? "bg-white/20 text-white dark:bg-black/20 dark:text-[var(--surface)]"
                  : "bg-[var(--pill-bg)] text-[var(--muted)]"
              }`}
            >
              {realAttempts.length}
            </span>
          </button>
        </div>

        {/* Calm Subject Switcher (left-aligned, distinct from "Bài đã làm") */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--line)] pt-3.5">
          <button
            type="button"
            onClick={() => setView("anh")}
            className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition ${
              view === "anh"
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--surface)]"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Tiếng Anh
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                view === "anh"
                  ? "bg-white/20 text-white dark:bg-black/20 dark:text-[var(--surface)]"
                  : "bg-[var(--pill-bg)] text-[var(--muted)]"
              }`}
            >
              {REAL_ENGLISH_EXAMS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setView("toan")}
            className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition ${
              view === "toan"
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--surface)]"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Toán
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                view === "toan"
                  ? "bg-white/20 text-white dark:bg-black/20 dark:text-[var(--surface)]"
                  : "bg-[var(--pill-bg)] text-[var(--muted)]"
              }`}
            >
              {MATH_REFERENCE_SETS.length}
            </span>
          </button>
        </div>
      </div>

      {/* ==================== TIẾNG ANH: 2 CLEAN GROUPS ==================== */}
      {view === "anh" && (
        <div key="eng-real" className="animate-panel-switch space-y-6">
          {/* Group 1: Official Past-Year Exams as a clean list */}
          <section className="space-y-2.5">
            <div className="flex items-baseline justify-between">
              <h2 className="text-sm font-black text-[var(--ink)] sm:text-base">
                Đề chính thức các năm
              </h2>
              <span className="text-xs font-semibold text-[var(--muted)]">
                {officialExams.length} đề
              </span>
            </div>

            <div className="divide-y divide-[var(--line)] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-xs">
              {officialExams.map((exam) => {
                const best = getBestAttempt(exam.id);
                const latest = getLatestAttempt(exam.id);
                return (
                  <div
                    key={exam.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition hover:bg-[var(--bg)]/60 sm:px-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-extrabold text-[var(--ink)] sm:text-base">
                          {exam.yearLabel}
                        </h3>
                        {best ? (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                              best.score < 5
                                ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                                : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                            }`}
                          >
                            Cao nhất: {best.score}/10
                          </span>
                        ) : (
                          <span className="rounded-full bg-[var(--pill-bg)] px-2 py-0.5 text-[11px] font-semibold text-[var(--muted)]">
                            Chưa làm
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs text-[var(--muted)] sm:truncate">
                        {exam.subtitle}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {latest && (
                        <Link
                          href={`/de-thuc-chien/${exam.id}?review=${encodeURIComponent(latest.id)}`}
                          className="inline-flex h-9 items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 text-xs font-bold text-[var(--ink)] transition hover:border-[var(--muted)]"
                        >
                          <Eye className="h-3.5 w-3.5" /> Xem lại
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmExam({
                            id: exam.id,
                            label: exam.yearLabel,
                            subtitle: "Tiếng Anh · Tuyển sinh 10 TP.HCM",
                            durationMinutes: exam.durationMinutes,
                            questionCount: exam.questions.length,
                            subject: "anh",
                          })
                        }
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-red-800 px-4 text-xs font-extrabold text-white transition hover:bg-red-900 active:scale-[0.98]"
                      >
                        Làm bài <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Group 2: Practice Mock Exams as a clean compact tile grid */}
          <section className="space-y-2.5">
            <div className="flex items-baseline justify-between">
              <h2 className="text-sm font-black text-[var(--ink)] sm:text-base">
                Bộ đề luyện tập
              </h2>
              <span className="text-xs font-semibold text-[var(--muted)]">
                {veDichExams.length} đề
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
              {veDichExams.map((exam) => {
                const best = getBestAttempt(exam.id);
                const latest = getLatestAttempt(exam.id);
                return (
                  <article
                    key={exam.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3.5 shadow-xs transition hover:border-[var(--muted)]/50"
                  >
                    <div>
                      <h3 className="text-sm font-extrabold text-[var(--ink)]">
                        {exam.yearLabel}
                      </h3>
                      <div className="mt-1.5">
                        {best ? (
                          <span
                            className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                              best.score < 5
                                ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                                : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                            }`}
                          >
                            Cao nhất: {best.score}/10
                          </span>
                        ) : (
                          <span className="inline-block rounded-full bg-[var(--pill-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--muted)]">
                            Chưa làm
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmExam({
                            id: exam.id,
                            label: exam.yearLabel,
                            subtitle: "Tiếng Anh · Tuyển sinh 10 TP.HCM",
                            durationMinutes: exam.durationMinutes,
                            questionCount: exam.questions.length,
                            subject: "anh",
                          })
                        }
                        className="inline-flex h-8 w-full cursor-pointer items-center justify-center gap-1 rounded-xl bg-red-800 px-2.5 text-xs font-extrabold text-white transition hover:bg-red-900 active:scale-[0.98]"
                      >
                        Làm bài
                      </button>
                      {latest && (
                        <Link
                          href={`/de-thuc-chien/${exam.id}?review=${encodeURIComponent(latest.id)}`}
                          className="inline-flex h-7 w-full items-center justify-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-2 text-[11px] font-bold text-[var(--ink)] transition hover:border-[var(--muted)]"
                        >
                          <Eye className="h-3 w-3" /> Xem lại
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ==================== TOÁN ==================== */}
      {view === "toan" && (
        <div key="math-real" className="animate-panel-switch space-y-5">
          {mathByCum.map(([cum, sets]) => (
            <section key={cum} className="space-y-2.5">
              <div className="flex items-baseline justify-between">
                <h2 className="flex items-center gap-2 text-sm font-black text-[var(--ink)] sm:text-base">
                  <Calculator className="h-4 w-4 text-red-800 dark:text-amber-300" />
                  Cụm {cum} — Sở GD&amp;ĐT TP.HCM (Tham khảo 2026–2027)
                </h2>
                <span className="text-xs font-semibold text-[var(--muted)]">
                  {sets.length} đề · 120 phút
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                {sets.map((s) => {
                  const latest = getLatestAttempt(s.id);
                  return (
                    <article
                      key={s.id}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-xs transition hover:border-[var(--muted)]/50"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-red-800/10 px-2.5 py-0.5 text-[11px] font-extrabold text-red-800 dark:bg-red-900/40 dark:text-red-300">
                            {s.label}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--muted)]">
                            <Clock className="h-3 w-3" /> 120p
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-sm font-extrabold text-[var(--ink)]">
                          Đề tham khảo số {s.deSo || ""}
                        </h3>
                        <div className="mt-1.5">
                          {latest ? (
                            <span
                              className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                                latest.score > 0 && latest.score < 5
                                  ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                                  : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                              }`}
                            >
                              {latest.score > 0
                                ? `Điểm: ${latest.score}/10 · ${formatClock(latest.durationSeconds)}`
                                : `Đã làm · ${formatClock(latest.durationSeconds)}`}
                            </span>
                          ) : (
                            <span className="inline-block rounded-full bg-[var(--pill-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--muted)]">
                              Chưa làm
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmExam({
                              id: s.id,
                              label: s.title,
                              subtitle: "Toán · Tuyển sinh 10 TP.HCM (7 bài tự luận)",
                              durationMinutes: 120,
                              questionCount: s.questionIds.length,
                              subject: "toan",
                            })
                          }
                          className="inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-red-800 px-3 text-xs font-extrabold text-white transition hover:bg-red-900 active:scale-[0.98]"
                        >
                          Làm bài <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        {latest && (
                          <Link
                            href={`/de-thuc-chien/${s.id}?review=${encodeURIComponent(latest.id)}`}
                            className="inline-flex h-8 w-full items-center justify-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-2 text-[11px] font-bold text-[var(--ink)] transition hover:border-[var(--muted)]"
                          >
                            <Eye className="h-3 w-3" /> Xem lại
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* ==================== BÀI ĐÃ LÀM ==================== */}
      {view === "done" && (
        <div key="done-real" className="animate-panel-switch space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5 shadow-xs">
            <div>
              <h2 className="text-sm font-black text-[var(--ink)] sm:text-base">
                Các bài thực chiến đã nộp
              </h2>
              <p className="text-xs text-[var(--muted)]">
                Bấm <strong>Xem lại</strong> để kiểm tra câu đúng/sai và đáp án chi tiết.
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
                  onClick={() => setDoneFilter(f.id)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition ${
                    doneFilter === f.id
                      ? "bg-[var(--ink)] text-[var(--surface)]"
                      : "bg-[var(--pill-bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredDone.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-6 py-12 text-center shadow-xs">
              <ClipboardCheck className="mx-auto h-8 w-8 text-[var(--muted)]" />
              <h3 className="mt-3 text-base font-black text-[var(--ink)]">
                {realAttempts.length === 0
                  ? "Bạn chưa nộp đề thực chiến nào"
                  : "Không có bài làm nào khớp bộ lọc này"}
              </h3>
              <p className="mx-auto mt-1 max-w-md text-xs text-[var(--muted)]">
                Chọn một đề Tiếng Anh, hoàn thành và nộp bài để lưu kết quả tại đây.
              </p>
              {realAttempts.length === 0 && (
                <button
                  type="button"
                  onClick={() => setView("anh")}
                  className="mt-4 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-red-800 px-4 text-xs font-extrabold text-white hover:bg-red-900"
                >
                  Chọn đề làm ngay
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-[var(--line)] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-xs">
              {filteredDone.map((a) => {
                const wrongCount = Math.max(0, a.totalCount - a.correctCount);
                const isLow = a.score < 5;
                return (
                  <article
                    key={a.id}
                    className="flex flex-col justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--muted)]">
                        <span>{formatDateTime(a.createdAt)}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {formatClock(a.durationSeconds)}
                        </span>
                      </div>
                      <h3 className="text-sm font-extrabold text-[var(--ink)]">
                        {a.examTitle}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                        <span
                          className={`rounded-full px-2 py-0.5 tabular-nums ${
                            isLow
                              ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                              : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          }`}
                        >
                          {a.score}/10 điểm
                        </span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" /> {a.correctCount} đúng
                        </span>
                        <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-300">
                          <XCircle className="h-3.5 w-3.5" /> {wrongCount} sai
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <Link
                        href={`/de-thuc-chien/${a.examId}?review=${encodeURIComponent(a.id)}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-red-800 px-3.5 text-xs font-extrabold text-white transition hover:bg-red-900"
                      >
                        <Eye className="h-3.5 w-3.5" /> Xem bài làm
                      </Link>
                      <Link
                        href={`/de-thuc-chien/${a.examId}`}
                        className="inline-flex h-9 items-center rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 text-xs font-bold text-[var(--ink)] hover:border-[var(--muted)]"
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

      {/* ==================== START EXAM CONFIRMATION MODAL ==================== */}
      {confirmExam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="animate-backdrop-fade absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setConfirmExam(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-exam-title"
            className="animate-sheet-up relative w-full max-w-sm rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setConfirmExam(null)}
              aria-label="Đóng"
              className="absolute right-4 top-4 grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--pill-bg)] hover:text-[var(--ink)]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-amber-300">
              <Timer className="h-5 w-5" />
            </span>

            <h2 id="confirm-exam-title" className="mt-3 text-lg font-black text-[var(--ink)]">
              Bắt đầu {confirmExam.label}?
            </h2>

            <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
              {confirmExam.subtitle} ·{" "}
              <strong>
                {confirmExam.questionCount} {confirmExam.subject === "toan" ? "bài" : "câu"} · {confirmExam.durationMinutes} phút
              </strong>{" "}
              · Thang điểm 10.
            </p>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
              <p>
                <strong>Bắt buộc toàn màn hình.</strong> Thoát toàn màn hình lần 1, 2 sẽ bị cảnh báo; <strong>lần 3 sẽ xóa toàn bộ bài đang làm và báo vi phạm</strong>.{" "}
                <span className="block pt-1 text-[11px] opacity-85 sm:inline sm:pt-0">
                  (Trên điện thoại, hạn chế chuyển ứng dụng hoặc kéo thanh thông báo khi đang làm bài.)
                </span>
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmExam(null)}
                className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg)] text-xs font-bold text-[var(--ink)] hover:border-[var(--muted)]"
              >
                Để sau
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = `/de-thuc-chien/${confirmExam.id}`;
                  setConfirmExam(null);
                  try {
                    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
                      void document.documentElement.requestFullscreen().catch(() => {});
                    }
                  } catch {}
                  router.push(target);
                }}
                className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-red-800 text-xs font-extrabold text-white transition hover:bg-red-900 active:scale-[0.98]"
              >
                Bắt đầu làm bài <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
