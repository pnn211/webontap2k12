"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flag,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SAMPLE_EXAMS, SAMPLE_QUESTIONS } from "@/data/sampleData";
import { MathText } from "@/components/MathText";
import { saveAttempt } from "@/lib/storage";

export default function ExamRoomPage() {
  const { examId } = useParams<{ examId: string }>();
  const exam = SAMPLE_EXAMS.find((e) => e.id === examId) || SAMPLE_EXAMS[0];

  const questions = useMemo(
    () =>
      exam.questionIds
        .map((id) => SAMPLE_QUESTIONS.find((q) => q.id === id))
        .filter((q): q is NonNullable<typeof q> => Boolean(q)),
    [exam]
  );

  const totalSec = exam.durationMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSec);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const submittedRef = useRef(false);

  const handleSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    const correct = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const wrongIds = questions
      .filter((q) => answers[q.id] !== q.correctIndex)
      .map((q) => q.id);
    const score = questions.length
      ? Number(((correct / questions.length) * 10).toFixed(2))
      : 0;

    saveAttempt({
      id: `mock-${Date.now()}`,
      examId: exam.id,
      examTitle: exam.title,
      subject: exam.subject,
      score,
      correctCount: correct,
      totalCount: questions.length,
      wrongQuestionIds: wrongIds,
      durationSeconds: Math.max(0, totalSec - secondsLeft),
      createdAt: new Date().toISOString(),
    });
    setSubmitted(true);
  }, [answers, exam, questions, secondsLeft, totalSec]);

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted, handleSubmit]);

  function resetExam() {
    submittedRef.current = false;
    setAnswers({});
    setFlagged({});
    setSecondsLeft(totalSec);
    setSubmitted(false);
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const isLow = secondsLeft <= 300 && !submitted;

  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const finalScore = questions.length ? ((correctCount / questions.length) * 10).toFixed(2) : "0";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/de-thuc-chien"
          className="inline-flex items-center gap-1 text-sm font-bold text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-4 w-4" /> Danh sách đề thực chiến
        </Link>

        <div
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-black tabular-nums ${
            isLow
              ? "border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
              : "border-[var(--line)] bg-[var(--surface)] text-red-800 dark:text-amber-300"
          }`}
        >
          <Clock className="h-4 w-4" />
          {mm}:{ss}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
        {/* Left: Questions */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm">
            <h1 className="text-xl font-black">{exam.title}</h1>
            <p className="mt-1 text-sm text-[var(--muted)]">{exam.description}</p>
          </div>

          {submitted && (() => {
            const isLowScore = Number(finalScore) < 5;
            return (
              <div
                role={isLowScore ? "alert" : undefined}
                className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 p-5 ${
                  isLowScore
                    ? "border-rose-500 bg-rose-50 dark:border-rose-700/70 dark:bg-rose-950/40"
                    : "border-emerald-300 bg-emerald-50 dark:border-emerald-700/60 dark:bg-emerald-950/40"
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-extrabold uppercase ${
                      isLowScore
                        ? "text-rose-700 dark:text-rose-300"
                        : "text-emerald-700 dark:text-emerald-300"
                    }`}
                  >
                    {isLowScore
                      ? "Cảnh báo: Điểm dưới 5 — cần ôn tập thêm!"
                      : "Đã nộp bài & lưu điểm"}
                  </p>
                  <p
                    className={`text-3xl font-black ${
                      isLowScore
                        ? "text-rose-700 dark:text-rose-100"
                        : "text-emerald-900 dark:text-emerald-100"
                    }`}
                  >
                    {finalScore} / 10 điểm
                  </p>
                  <p
                    className={`text-sm ${
                      isLowScore
                        ? "text-rose-900/85 dark:text-rose-200/85"
                        : "text-emerald-800/80 dark:text-emerald-200/80"
                    }`}
                  >
                    Đúng {correctCount}/{questions.length} câu · Thời gian: {Math.floor((totalSec - secondsLeft) / 60)}p {(totalSec - secondsLeft) % 60}s
                  </p>
                  {isLowScore && (
                    <p className="mt-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
                      Hãy xem lại lời giải các câu sai bên dưới và ôn tập thêm trước khi thi lại nhé!
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={resetExam}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white ${
                    isLowScore ? "bg-rose-600 hover:bg-rose-700" : "bg-emerald-600 hover:bg-emerald-700"
                  }`}
                >
                  <RotateCcw className="h-4 w-4" /> Làm lại đề
                </button>
              </div>
            );
          })()}

          {questions.map((q, i) => {
            const chosen = answers[q.id];
            return (
              <div
                key={q.id}
                id={`q-${i + 1}`}
                className="scroll-mt-24 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-red-800 dark:text-amber-300">
                    Câu {i + 1}
                  </span>
                  {!submitted && (
                    <button
                      type="button"
                      onClick={() => setFlagged((p) => ({ ...p, [q.id]: !p[q.id] }))}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        flagged[q.id]
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                          : "bg-[var(--pill-bg)] text-[var(--muted)]"
                      }`}
                    >
                      <Flag className="h-3 w-3" /> {flagged[q.id] ? "Đã đánh dấu" : "Đánh dấu"}
                    </button>
                  )}
                </div>

                <MathText content={q.prompt} className="mb-3 text-[15px] font-medium" />

                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options?.map((opt, oi) => {
                    const isPicked = chosen === oi;
                    const isCorrect = q.correctIndex === oi;
                    let cls = "border-[var(--line)] bg-[var(--bg)] hover:border-red-300";
                    if (submitted) {
                      if (isCorrect) cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50";
                      else if (isPicked) cls = "border-rose-500 bg-rose-50 dark:bg-rose-950/50";
                    } else if (isPicked) {
                      cls =
                        "border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600/20 dark:border-blue-400 dark:bg-blue-950/50 dark:text-blue-100";
                    }

                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: oi }))}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition disabled:cursor-default ${cls}`}
                      >
                        <span className="flex items-center gap-2">
                          <strong className="shrink-0">{String.fromCharCode(65 + oi)}.</strong>
                          <MathText content={opt} className="[&>p]:mb-0" />
                        </span>
                        {submitted && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                        {submitted && isPicked && !isCorrect && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-3 rounded-xl bg-[var(--pill-bg)] p-3 text-sm">
                    <strong className="text-emerald-700 dark:text-emerald-300">Lời giải: </strong>
                    <MathText content={q.solution} className="inline" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Sticky Question Navigator */}
        <aside className="h-fit space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm lg:sticky lg:top-20">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
            Danh sách câu hỏi
          </p>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, i) => {
              const answered = answers[q.id] !== undefined;
              const isFlag = Boolean(flagged[q.id]);
              const isRight = submitted && answers[q.id] === q.correctIndex;
              const isWrong = submitted && answers[q.id] !== q.correctIndex;
              let cls = "border-[var(--line)] bg-[var(--bg)] text-[var(--muted)]";
              if (submitted) {
                cls = isRight
                  ? "border-emerald-500 bg-emerald-500 text-white"
                  : isWrong
                  ? "border-rose-500 bg-rose-500 text-white"
                  : cls;
              } else if (isFlag) {
                cls = "border-amber-400 bg-amber-100 text-amber-900";
              } else if (answered) {
                cls = "border-blue-600 bg-blue-600 text-white";
              }

              return (
                <a
                  key={q.id}
                  href={`#q-${i + 1}`}
                  className={`grid h-9 place-items-center rounded-lg border text-xs font-bold transition ${cls}`}
                >
                  {i + 1}
                </a>
              );
            })}
          </div>

          <p className="text-xs text-[var(--muted)]">
            Đã chọn: <strong>{Object.keys(answers).length}</strong> / {questions.length} câu
          </p>

          {!submitted && (
            <button
              type="button"
              onClick={handleSubmit}
              className="h-11 w-full cursor-pointer rounded-xl bg-red-800 text-sm font-extrabold text-white transition hover:bg-red-900"
            >
              Nộp bài ngay
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}
