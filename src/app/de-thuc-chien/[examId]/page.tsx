"use client";

import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flag,
  History,
  Maximize2,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  XCircle,
} from "lucide-react";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  REAL_ENGLISH_EXAMS,
  isRealAnswerCorrect,
  type RealExamQuestion,
} from "@/data/engRealExams";
import {
  MATH_REFERENCE_QUESTIONS,
  MATH_REFERENCE_SETS,
} from "@/data/mathExams";
import { MATH_STRUCTURE } from "@/types";
import { SignCard } from "@/components/SignCard";
import { DictionaryCard } from "@/components/DictionaryCard";
import { HighlightablePassage } from "@/components/HighlightablePassage";
import { MathText } from "@/components/MathText";
import { PROGRESS_SYNC_EVENT, getAttempts, saveAttempt, updateAttemptScore } from "@/lib/storage";
import type { ExamAttempt } from "@/types";

function renderUnderlined(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? (
      <u
        key={i}
        className="font-extrabold text-red-800 decoration-2 underline-offset-2 dark:text-amber-300"
      >
        {p.slice(2, -2)}
      </u>
    ) : (
      <span key={i}>{p}</span>
    )
  );
}

function formatClock(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function RealExamRoomInner() {
  const { examId } = useParams<{ examId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const reviewId = searchParams.get("review");
  const exam = REAL_ENGLISH_EXAMS.find((e) => e.id === examId);
  const isPractice = searchParams.get("mode") === "practice" && Boolean(exam) && !reviewId;
  const mathSet = !exam
    ? MATH_REFERENCE_SETS.find((s) => s.id === examId)
    : undefined;
  const mathQuestions = useMemo(
    () =>
      mathSet
        ? mathSet.questionIds
            .map((id) => MATH_REFERENCE_QUESTIONS.find((q) => q.id === id))
            .filter((q): q is NonNullable<typeof q> => Boolean(q))
        : [],
    [mathSet]
  );

  const totalSec = exam
    ? exam.durationMinutes * 60
    : mathSet
    ? 120 * 60
    : 90 * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSec);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [textAnswers, setTextAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [practiceChecked, setPracticeChecked] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [reviewAttempt, setReviewAttempt] = useState<ExamAttempt | null>(null);
  const [exitOpen, setExitOpen] = useState(false);
  const [zoomImg, setZoomImg] = useState<string | null>(null);
  const [mathAttemptId, setMathAttemptId] = useState<string | null>(null);
  const [selfScoreInput, setSelfScoreInput] = useState("");
  const [selfScoreSaved, setSelfScoreSaved] = useState(false);
  const submittedRef = useRef(false);

  // Fullscreen anti-cheat state
  const [fsSupported, setFsSupported] = useState(false);
  const [hasEnteredFs, setHasEnteredFs] = useState(false);
  const [fsViolations, setFsViolations] = useState(0);
  const [fsWarningOpen, setFsWarningOpen] = useState(false);
  const [violated, setViolated] = useState(false);
  const hasEnteredFsRef = useRef(false);
  const violatedRef = useRef(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const supported = Boolean(
      document.fullscreenEnabled && document.documentElement.requestFullscreen
    );
    setFsSupported(supported);
    if (document.fullscreenElement) {
      hasEnteredFsRef.current = true;
      setHasEnteredFs(true);
    }
  }, []);

  const enterFullscreen = useCallback(async () => {
    if (typeof document === "undefined") return;
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
      hasEnteredFsRef.current = true;
      setHasEnteredFs(true);
      setFsWarningOpen(false);
    } catch {
      // Browser blocked or unsupported; allow continuing if API fails
    }
  }, []);

  const leaveFullscreenSafely = useCallback(() => {
    if (typeof document === "undefined") return;
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        void document.exitFullscreen().catch(() => {});
      }
    } catch {}
  }, []);

  useEffect(() => {
    if ((!exam && !mathSet) || reviewId || isPractice || !fsSupported) return;
    const onFsChange = () => {
      const active = Boolean(document.fullscreenElement);
      if (active) {
        hasEnteredFsRef.current = true;
        setHasEnteredFs(true);
        setFsWarningOpen(false);
        return;
      }
      if (hasEnteredFsRef.current && !submittedRef.current && !violatedRef.current) {
        setFsViolations((prev) => {
          const next = prev + 1;
          if (next >= 3) {
            violatedRef.current = true;
            setViolated(true);
            setFsWarningOpen(false);
            setMcqAnswers({});
            setTextAnswers({});
            setFlagged({});
            setSecondsLeft(totalSec);
          } else {
            setFsWarningOpen(true);
          }
          return next;
        });
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, [exam, mathSet, reviewId, isPractice, fsSupported, totalSec]);

  // Load saved practice progress for ?mode=practice
  useEffect(() => {
    if (!isPractice || !exam || typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem("v10_eng_exam_practice_v1");
      if (!raw) return;
      const all = JSON.parse(raw) as Record<
        string,
        {
          mcq?: Record<string, number>;
          text?: Record<string, string>;
          checked?: Record<string, boolean>;
        }
      >;
      const saved = all[exam.id];
      if (saved) {
        setMcqAnswers(saved.mcq || {});
        setTextAnswers(saved.text || {});
        setPracticeChecked(saved.checked || {});
      }
    } catch {}
  }, [isPractice, exam]);

  const persistPractice = useCallback(
    (
      nextMcq: Record<string, number>,
      nextText: Record<string, string>,
      nextChecked: Record<string, boolean>
    ) => {
      if (!isPractice || !exam || typeof window === "undefined") return;
      try {
        const raw = window.localStorage.getItem("v10_eng_exam_practice_v1");
        const all = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
        all[exam.id] = { mcq: nextMcq, text: nextText, checked: nextChecked };
        window.localStorage.setItem("v10_eng_exam_practice_v1", JSON.stringify(all));
        window.dispatchEvent(new Event(PROGRESS_SYNC_EVENT));
      } catch {}
    },
    [isPractice, exam]
  );

  const askAiForQuestion = useCallback(
    (q: RealExamQuestion) => {
      const sec = exam?.sections.find((s) => s.part === q.part);
      const optsText = q.options
        ? "\n" +
          q.options
            .map((o, idx) => `${String.fromCharCode(65 + idx)}. ${o.replace(/\*\*/g, "")}`)
            .join("\n")
        : "";
      const passageSnippet = sec?.passage
        ? `\nĐoạn văn tham khảo (${sec.title}):\n${sec.passage.slice(0, 600)}...`
        : "";
      const prompt = `Giải thích chi tiết giúp mình câu ${q.num} (${sec?.title || q.part}) trong ${exam?.title || "đề Tiếng Anh"}:\n${q.prompt}${q.baseWord ? ` (${q.baseWord})` : ""}${q.rewritePrefix ? `\nViết lại bắt đầu bằng: ${q.rewritePrefix}` : ""}${optsText}${passageSnippet}`;
      window.dispatchEvent(new CustomEvent("ask-ai", { detail: { prompt } }));
    },
    [exam]
  );

  // Load saved attempt when opening ?review=<attemptId>
  useEffect(() => {
    const activeId = exam?.id || mathSet?.id;
    if (!activeId || !reviewId) {
      setReviewAttempt(null);
      return;
    }
    const found = getAttempts().find(
      (a) => a.id === reviewId && a.examId === activeId
    );
    if (!found) return;
    setReviewAttempt(found);
    setMathAttemptId(found.id);
    setSelfScoreInput(found.score > 0 ? String(found.score) : "");
    setSelfScoreSaved(false);
    setMcqAnswers(found.mcqAnswers || {});
    setTextAnswers(found.textAnswers || {});
    setSecondsLeft(Math.max(0, totalSec - (found.durationSeconds || 0)));
    submittedRef.current = true;
    setSubmitted(true);
  }, [exam, reviewId, totalSec]);

  const hasSavedAnswers = useMemo(
    () =>
      !reviewAttempt ||
      Boolean(
        (reviewAttempt.mcqAnswers &&
          Object.keys(reviewAttempt.mcqAnswers).length > 0) ||
          (reviewAttempt.textAnswers &&
            Object.keys(reviewAttempt.textAnswers).length > 0)
      ),
    [reviewAttempt]
  );

  const isQuestionCorrect = useCallback(
    (q: RealExamQuestion) => {
      if (reviewAttempt && !hasSavedAnswers) {
        return !reviewAttempt.wrongQuestionIds.includes(q.id);
      }
      return isRealAnswerCorrect(q, mcqAnswers, textAnswers);
    },
    [reviewAttempt, hasSavedAnswers, mcqAnswers, textAnswers]
  );

  const isAnswered = useCallback(
    (q: RealExamQuestion) =>
      q.qtype === "mcq"
        ? mcqAnswers[q.id] !== undefined
        : Boolean(textAnswers[q.id]?.trim()),
    [mcqAnswers, textAnswers]
  );

  const handleSubmit = useCallback(() => {
    if (submittedRef.current || violatedRef.current) return;
    if (exam) {
      submittedRef.current = true;
      const correct = exam.questions.filter((q) =>
        isRealAnswerCorrect(q, mcqAnswers, textAnswers)
      ).length;
      const wrongIds = exam.questions
        .filter((q) => !isRealAnswerCorrect(q, mcqAnswers, textAnswers))
        .map((q) => q.id);
      const score = Number(((correct / exam.questions.length) * 10).toFixed(2));

      saveAttempt({
        id: `real-${exam.id}-${Date.now()}`,
        examId: exam.id,
        examTitle: exam.title,
        subject: "anh",
        score,
        correctCount: correct,
        totalCount: exam.questions.length,
        wrongQuestionIds: wrongIds,
        durationSeconds: Math.max(0, totalSec - secondsLeft),
        createdAt: new Date().toISOString(),
        mcqAnswers,
        textAnswers,
      });
      setSubmitted(true);
      leaveFullscreenSafely();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (mathSet) {
      submittedRef.current = true;
      const newAttemptId = `real-${mathSet.id}-${Date.now()}`;
      setMathAttemptId(newAttemptId);
      setSelfScoreInput("");
      setSelfScoreSaved(false);
      saveAttempt({
        id: newAttemptId,
        examId: mathSet.id,
        examTitle: mathSet.title,
        subject: "toan",
        score: 0,
        correctCount: 0,
        totalCount: mathQuestions.length,
        wrongQuestionIds: [],
        durationSeconds: Math.max(0, totalSec - secondsLeft),
        createdAt: new Date().toISOString(),
        textAnswers,
      });
      setSubmitted(true);
      leaveFullscreenSafely();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [exam, mathSet, mathQuestions.length, mcqAnswers, textAnswers, secondsLeft, totalSec, leaveFullscreenSafely]);

  useEffect(() => {
    if ((!exam && !mathSet) || submitted || violated || isPractice) return;
    if (fsSupported && !reviewId && !hasEnteredFs) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [exam, mathSet, submitted, violated, isPractice, fsSupported, reviewId, hasEnteredFs, handleSubmit]);

  // Warn before reloading/closing tab during active exam (progress is NOT saved)
  useEffect(() => {
    if ((!exam && !mathSet) || submitted || violated || isPractice) return;
    const answeredCount = exam
      ? exam.questions.filter(isAnswered).length
      : mathQuestions.filter((q) => Boolean(textAnswers[q.id]?.trim())).length;
    if (answeredCount === 0) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [exam, mathSet, mathQuestions, submitted, violated, isAnswered, textAnswers]);

  const resetExam = () => {
    submittedRef.current = false;
    violatedRef.current = false;
    setViolated(false);
    setFsViolations(0);
    setFsWarningOpen(false);
    setReviewAttempt(null);
    setMcqAnswers({});
    setTextAnswers({});
    setFlagged({});
    setPracticeChecked({});
    persistPractice({}, {}, {});
    setSecondsLeft(totalSec);
    setSubmitted(false);
    const activeId = exam?.id || mathSet?.id;
    if (reviewId && activeId) {
      router.replace(`/de-thuc-chien/${activeId}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const questionsByPart = useMemo(() => {
    if (!exam) return {};
    const map: Record<string, RealExamQuestion[]> = {};
    for (const q of exam.questions) {
      if (!map[q.part]) map[q.part] = [];
      map[q.part].push(q);
    }
    return map;
  }, [exam]);

  if (!exam && !mathSet) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center shadow-sm">
        <h1 className="text-xl font-black text-[var(--ink)]">
          Không tìm thấy đề thi
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Đề thi bạn chọn hiện chưa có hoặc đã được cập nhật lại.
        </p>
        <Link
          href="/de-thuc-chien"
          className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-red-800 px-5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Quay lại Đề thực chiến
        </Link>
      </div>
    );
  }

  if (violated) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border-2 border-rose-400 bg-rose-50/90 p-8 text-center shadow-lg dark:border-rose-700 dark:bg-rose-950/60">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-rose-600 text-white shadow-md">
          <ShieldAlert className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-xl font-black uppercase tracking-wide text-rose-800 dark:text-rose-200">
          Báo vi phạm quy chế thi
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-rose-900/90 dark:text-rose-200/90">
          Bạn đã thoát khỏi chế độ toàn màn hình <strong>3 lần</strong>. Toàn bộ tiến trình và bài làm đang thực hiện đã bị <strong>xóa và hủy kết quả</strong>.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              leaveFullscreenSafely();
              router.push("/de-thuc-chien");
            }}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-rose-700 px-5 text-xs font-extrabold text-white hover:bg-rose-800"
          >
            <ArrowLeft className="h-4 w-4" /> Về danh sách Đề thực chiến
          </button>
          <button
            type="button"
            onClick={() => {
              resetExam();
              void enterFullscreen();
            }}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-rose-300 bg-white px-4 text-xs font-bold text-rose-800 hover:bg-rose-50 dark:border-rose-700 dark:bg-transparent dark:text-rose-200"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Làm lại từ đầu
          </button>
        </div>
      </div>
    );
  }

  const fullscreenOverlays = isPractice ? null : (
    <>
      {fsSupported && !reviewId && !submitted && !hasEnteredFs && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 text-center shadow-2xl">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-red-800 text-amber-300">
              <Maximize2 className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-lg font-black text-[var(--ink)]">
              Chế độ Toàn màn hình bắt buộc
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
              Phòng thi thực chiến yêu cầu bật toàn màn hình trong suốt quá trình làm bài. Thoát ra lần 1, 2 sẽ bị cảnh cáo; <strong>lần 3 sẽ xóa toàn bộ tiến trình đang làm và báo vi phạm</strong>.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => void enterFullscreen()}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-800 text-sm font-extrabold text-white hover:bg-red-900"
              >
                <Maximize2 className="h-4 w-4" /> Vào toàn màn hình &amp; làm bài
              </button>
              <button
                type="button"
                onClick={() => router.push("/de-thuc-chien")}
                className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-xl border border-[var(--line)] text-xs font-bold text-[var(--muted)] hover:text-[var(--ink)]"
              >
                Quay lại
              </button>
            </div>
          </div>
        </div>
      )}

      {fsWarningOpen && !submitted && !violated && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border-2 border-amber-400 bg-[var(--surface)] p-6 text-center shadow-2xl">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              <AlertTriangle className="h-6 w-6" />
            </span>
            <h2 className="mt-3 text-lg font-black text-amber-800 dark:text-amber-300">
              Cảnh báo vi phạm lần {fsViolations}/3
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink)]/90">
              {fsViolations === 1
                ? "Bạn vừa thoát khỏi chế độ toàn màn hình. Vui lòng quay lại toàn màn hình ngay để tiếp tục làm bài."
                : "Cảnh báo lần 2! Nếu bạn thoát chế độ toàn màn hình thêm 1 lần nữa, toàn bộ bài đang làm sẽ bị XÓA và báo vi phạm."}
            </p>
            <button
              type="button"
              onClick={() => void enterFullscreen()}
              className="mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-800 text-sm font-extrabold text-white hover:bg-red-900"
            >
              <Maximize2 className="h-4 w-4" /> Quay lại toàn màn hình
            </button>
          </div>
        </div>
      )}
    </>
  );

  if (mathSet) {
    const mathAnsweredCount = mathQuestions.filter((q) =>
      Boolean(textAnswers[q.id]?.trim())
    ).length;
    const isLowTime = secondsLeft <= 300 && !submitted;
    const usedSeconds = reviewAttempt
      ? reviewAttempt.durationSeconds
      : Math.max(0, totalSec - secondsLeft);

    return (
      <div className="mx-auto max-w-5xl space-y-4 sm:space-y-5">
        {fullscreenOverlays}

        <div className="sticky top-2 z-30 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/95 px-3.5 py-2.5 shadow-sm backdrop-blur-sm sm:px-5 sm:py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (!submitted) setExitOpen(true);
                else {
                  leaveFullscreenSafely();
                  router.push("/de-thuc-chien");
                }
              }}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-[var(--muted)] hover:bg-[var(--pill-bg)] hover:text-[var(--ink)]"
            >
              <ArrowLeft className="h-4 w-4" /> Thoát
            </button>
            <div className="hidden h-5 w-px bg-[var(--line)] sm:block" />
            <div className="min-w-0">
              <p className="truncate text-xs font-black sm:text-sm">{mathSet.title}</p>
              <p className="text-[11px] font-semibold text-[var(--muted)]">
                Thực chiến Toán · {mathQuestions.length} bài tự luận · Không AI
                {fsSupported && !submitted && fsViolations > 0 && (
                  <span className="ml-2 text-amber-700 dark:text-amber-300">
                    · Cảnh báo: {fsViolations}/3
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-black tabular-nums sm:px-3.5 sm:text-sm ${
                isLowTime
                  ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                  : "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-amber-300"
              }`}
            >
              <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              {formatClock(secondsLeft)}
            </span>
            {!submitted && (
              <button
                type="button"
                onClick={handleSubmit}
                className="h-9 cursor-pointer rounded-full bg-red-800 px-4 text-xs font-extrabold text-white transition hover:bg-red-900 active:scale-95 sm:px-5"
              >
                Nộp bài
              </button>
            )}
          </div>
        </div>

        {submitted && (
          <div className="animate-card-rise rounded-2xl border-2 border-emerald-400 bg-emerald-50/70 p-5 text-center shadow-sm dark:border-emerald-700 dark:bg-emerald-950/30">
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              {reviewAttempt ? "Xem lại bài thực chiến Toán" : "Đã hoàn thành bài thực chiến Toán"}
            </p>
            <p className="mt-1.5 text-sm font-bold text-[var(--ink)]">
              Thời gian làm bài: {formatClock(usedSeconds)} · Đáp án chi tiết từng bài đã được mở ở bên dưới để bạn tự đối chiếu.
            </p>

            {/* Self-Score Input Box */}
            <div className="mx-auto mt-4 max-w-md rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-left shadow-xs">
              <label
                htmlFor="math-self-score"
                className="block text-xs font-extrabold uppercase tracking-wide text-[var(--ink)]"
              >
                Tự chấm &amp; nhập điểm bài làm (thang 10)
              </label>
              <p className="mt-0.5 text-[11px] text-[var(--muted)]">
                Đối chiếu bài làm của bạn với lời giải bên dưới rồi nhập điểm để lưu vào Tiến độ &amp; Bài đã làm.
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <input
                  id="math-self-score"
                  type="number"
                  min={0}
                  max={10}
                  step={0.25}
                  value={selfScoreInput}
                  onChange={(e) => {
                    setSelfScoreInput(e.target.value);
                    setSelfScoreSaved(false);
                  }}
                  placeholder="VD: 8.5"
                  className="h-10 w-28 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 text-sm font-black tabular-nums outline-none focus:border-red-500"
                />
                <button
                  type="button"
                  onClick={async () => {
                    const num = Number(selfScoreInput.replace(",", "."));
                    if (Number.isNaN(num) || num < 0 || num > 10 || !mathAttemptId) return;
                    const rounded = Math.round(num * 100) / 100;
                    setSelfScoreInput(String(rounded));
                    setSelfScoreSaved(true);
                    await updateAttemptScore(mathAttemptId, rounded);
                  }}
                  disabled={!selfScoreInput.trim() || Number(selfScoreInput) < 0 || Number(selfScoreInput) > 10}
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-red-800 px-4 text-xs font-extrabold text-white transition hover:bg-red-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Lưu điểm
                </button>
                {selfScoreSaved && (
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Đã lưu {selfScoreInput}/10!
                  </span>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={resetExam}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-red-800 px-4 py-2 text-xs font-bold text-white hover:bg-red-900"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Làm lại đề này
              </button>
              <Link
                href="/de-thuc-chien"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-bold text-[var(--ink)]"
              >
                Về Đề thực chiến
              </Link>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {mathQuestions.map((q) => {
            const struct = MATH_STRUCTURE.find((s) => s.id === q.category);
            return (
              <article
                key={q.id}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-xs"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-red-800 px-3 py-0.5 text-xs font-bold text-white">
                    {struct?.label || "Toán"} {struct ? `(${struct.points})` : ""}
                  </span>
                </div>

                <div className="rounded-xl border border-[var(--line)] bg-[var(--pill-bg)] p-4">
                  <MathText
                    content={q.prompt}
                    className="text-[15px] font-medium text-[var(--ink)]"
                  />
                  {q.promptImages && q.promptImages.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-3">
                      {q.promptImages.map((src, idx) => (
                        <button
                          key={src + idx}
                          type="button"
                          onClick={() => setZoomImg(src)}
                          className="group cursor-zoom-in overflow-hidden rounded-xl border border-[var(--line)] bg-white p-1.5 shadow-xs"
                        >
                          <img
                            src={src}
                            alt={`Hình minh họa ${q.id}`}
                            className="max-h-72 w-auto max-w-full rounded-lg object-contain"
                            loading="lazy"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {submitted && (
                  <div className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-sm">
                    <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-red-800 dark:text-amber-300">
                      Lời giải chi tiết
                    </p>
                    {q.solutionImage && (
                      <button
                        type="button"
                        onClick={() => setZoomImg(q.solutionImage!)}
                        className="mb-3 block cursor-zoom-in rounded-lg border border-[var(--line)] bg-white p-1"
                      >
                        <img
                          src={q.solutionImage}
                          alt="Hình lời giải"
                          className="max-h-80 max-w-full rounded object-contain"
                        />
                      </button>
                    )}
                    <MathText content={q.solution} />
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {zoomImg && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setZoomImg(null)}
          >
            <div
              className="relative max-h-[90vh] max-w-4xl overflow-auto rounded-2xl bg-white p-3 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={zoomImg}
                alt="Phóng to hình"
                className="max-h-[82vh] w-auto max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setZoomImg(null)}
                className="mt-2 w-full cursor-pointer rounded-xl bg-slate-900 py-2 text-xs font-bold text-white hover:bg-slate-700"
              >
                Đóng ảnh
              </button>
            </div>
          </div>
        )}

        {exitOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
            onClick={() => setExitOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="animate-chat-pop w-full max-w-sm rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-2xl"
            >
              <div className="flex items-center gap-2.5 text-rose-700 dark:text-rose-300">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <h3 className="text-base font-black">Thoát phòng thi thực chiến?</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                Nếu thoát lúc này, toàn bộ bài đang làm sẽ <strong>bị mất và không được lưu</strong>.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setExitOpen(false)}
                  className="h-10 w-full cursor-pointer rounded-xl bg-red-800 text-xs font-extrabold text-white hover:bg-red-900"
                >
                  Ở lại làm bài tiếp
                </button>
                <button
                  type="button"
                  onClick={() => {
                    leaveFullscreenSafely();
                    router.push("/de-thuc-chien");
                  }}
                  className="h-10 w-full cursor-pointer rounded-xl border border-rose-300 text-xs font-bold text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-300"
                >
                  Thoát và hủy bài làm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (!exam) return null;

  const answeredCount = exam.questions.filter(isAnswered).length;
  const correctCount =
    reviewAttempt && !hasSavedAnswers
      ? reviewAttempt.correctCount
      : exam.questions.filter(isQuestionCorrect).length;
  const wrongCount = Math.max(0, exam.questions.length - correctCount);
  const scoreNum =
    reviewAttempt && !hasSavedAnswers
      ? reviewAttempt.score
      : Number(((correctCount / exam.questions.length) * 10).toFixed(2));
  const usedSeconds = reviewAttempt
    ? reviewAttempt.durationSeconds
    : Math.max(0, totalSec - secondsLeft);
  const isLowScore = scoreNum < 5;
  const isLowTime = secondsLeft <= 300 && !submitted;

  const jumpToQuestion = (num: number) => {
    const el = document.getElementById(`q-${num}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-4 sm:space-y-5">
      {fullscreenOverlays}
      {/* Sticky Top Exam Bar */}
      <div className="sticky top-2 z-30 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/95 px-3.5 py-2.5 shadow-sm backdrop-blur-sm sm:px-5 sm:py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              if (isPractice) {
                router.push("/tieng-anh?tab=luyen-de");
              } else if (!submitted && answeredCount > 0) {
                setExitOpen(true);
              } else {
                router.push("/de-thuc-chien");
              }
            }}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-[var(--muted)] hover:bg-[var(--pill-bg)] hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-4 w-4" /> Thoát
          </button>
          <div className="hidden h-5 w-px bg-[var(--line)] sm:block" />
          <div className="min-w-0">
            <p className="truncate text-xs font-black sm:text-sm">{exam.title}</p>
            <p className="text-[11px] font-semibold text-[var(--muted)]">
              {isPractice
                ? `Luyện tập · Đã làm ${answeredCount}/${exam.questions.length} câu · Có đáp án & AI`
                : `Thực chiến · ${answeredCount}/${exam.questions.length} câu · Không AI`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isPractice ? (
            <>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {exam.questions.filter((q) => practiceChecked[q.id] && isQuestionCorrect(q)).length}/
                {exam.questions.length} đúng
              </span>
              <button
                type="button"
                onClick={resetExam}
                className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3.5 text-xs font-bold text-[var(--ink)] transition hover:border-red-300"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Làm lại
              </button>
            </>
          ) : (
            <>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-black tabular-nums sm:px-3.5 sm:text-sm ${
                  isLowTime
                    ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                    : "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-amber-300"
                }`}
              >
                <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {formatClock(secondsLeft)}
              </span>
              {!submitted && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="h-9 cursor-pointer rounded-full bg-red-800 px-4 text-xs font-extrabold text-white transition hover:bg-red-900 active:scale-95 sm:px-5"
                >
                  Nộp bài
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Result Banner */}
      {submitted && (
        <div
          role={isLowScore ? "alert" : undefined}
          className={`animate-card-rise rounded-2xl border-2 p-6 text-center shadow-sm ${
            isLowScore
              ? "border-rose-500 bg-rose-50 dark:bg-rose-950/40"
              : "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
          }`}
        >
          <p
            className={`text-xs font-extrabold uppercase tracking-wider ${
              isLowScore
                ? "text-rose-700 dark:text-rose-300"
                : "text-emerald-700 dark:text-emerald-300"
            }`}
          >
            {reviewAttempt
              ? `Xem lại bài làm · ${new Date(reviewAttempt.createdAt).toLocaleString("vi-VN")}`
              : isLowScore
              ? "Cảnh báo: Điểm dưới 5 — cần ôn tập thêm!"
              : "Đã lưu điểm & bài làm vào Lịch sử!"}
          </p>
          <p
            className={`mt-2 text-4xl font-black tabular-nums sm:text-5xl ${
              isLowScore
                ? "text-rose-700 dark:text-rose-200"
                : "text-emerald-800 dark:text-emerald-200"
            }`}
          >
            {scoreNum} / 10 điểm
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" /> {correctCount} câu đúng
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
              <XCircle className="h-3.5 w-3.5" /> {wrongCount} câu sai
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-[var(--ink)] dark:bg-black/25">
              <Clock className="h-3.5 w-3.5" /> {formatClock(usedSeconds)}
            </span>
          </div>
          {reviewAttempt && !hasSavedAnswers && (
            <p className="mx-auto mt-2.5 max-w-md text-[11px] font-semibold text-[var(--muted)]">
              Bài làm cũ chỉ lưu kết quả đúng/sai (chưa lưu từng lựa chọn). Bạn vẫn xem được đầy đủ đáp án đúng và giải thích bên dưới.
            </p>
          )}
          {isLowScore && (
            <p className="mx-auto mt-2 max-w-md text-xs font-semibold text-rose-700 dark:text-rose-300">
              Hãy xem kỹ đáp án và lời giải từng câu bên dưới, sau đó ôn thêm ở mục Tiếng Anh nhé!
            </p>
          )}
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={resetExam}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-current bg-white px-5 text-xs font-bold text-[var(--ink)] dark:bg-transparent"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Làm lại đề này
            </button>
            <Link
              href="/de-thuc-chien"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-red-800 px-5 text-xs font-bold text-white"
            >
              <History className="h-3.5 w-3.5" /> Về danh sách &amp; lịch sử
            </Link>
          </div>
        </div>
      )}

      {/* Mobile Compact Question Strip */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2 lg:hidden">
        {exam.questions.map((q) => {
          const done = isAnswered(q);
          const ok = isQuestionCorrect(q);
          const showResult = submitted || (isPractice && Boolean(practiceChecked[q.id]));
          let cls = "border-[var(--line)] bg-[var(--bg)] text-[var(--muted)]";
          if (showResult) {
            cls = ok
              ? "border-emerald-500 bg-emerald-500 text-white"
              : "border-rose-500 bg-rose-500 text-white";
          } else if (flagged[q.id]) {
            cls = "border-amber-500 bg-amber-400 text-red-950";
          } else if (done) {
            cls = "border-blue-600 bg-blue-600 text-white";
          }
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => jumpToQuestion(q.num)}
              className={`grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-lg border text-xs font-extrabold ${cls}`}
            >
              {q.num}
            </button>
          );
        })}
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid gap-5 lg:grid-cols-[1fr_270px] lg:items-start">
        <div className="min-w-0 space-y-6">
          {exam.sections.map((sec) => {
            const secQuestions = questionsByPart[sec.part] || [];
            return (
              <section key={sec.part} className="space-y-3.5">
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-xs sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-base font-black text-red-800 dark:text-amber-300 sm:text-lg">
                      {sec.title}
                    </h2>
                    <span className="rounded-full bg-[var(--pill-bg)] px-2.5 py-0.5 text-xs font-bold text-[var(--muted)]">
                      {sec.points}
                    </span>
                  </div>
                  {sec.instruction && (
                    <p className="mt-1 text-xs text-[var(--muted)]">{sec.instruction}</p>
                  )}
                </div>

                {sec.passage && (
                  <HighlightablePassage
                    storageKey={`real-exam-${exam.id}-${sec.part}`}
                    title={sec.passageTitle}
                    passage={sec.passage}
                  />
                )}

                {sec.dictEntry && <DictionaryCard entry={sec.dictEntry} />}

                <div className="space-y-3">
                  {secQuestions.map((q) => {
                    const picked = mcqAnswers[q.id];
                    const typed = textAnswers[q.id] || "";
                    const ok = isQuestionCorrect(q);
                    const isFlag = Boolean(flagged[q.id]);
                    const isChecked = submitted || (isPractice && Boolean(practiceChecked[q.id]));

                    return (
                      <article
                        key={q.id}
                        id={`q-${q.num}`}
                        className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:p-5"
                      >
                        <div className="mb-2.5 flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[var(--pill-bg)] px-2.5 py-0.5 text-xs font-bold text-[var(--muted)]">
                            Câu {q.num}
                          </span>

                          <div className="flex items-center gap-2">
                            {isPractice && (
                              <button
                                type="button"
                                onClick={() => askAiForQuestion(q)}
                                title="Hỏi gia sư AI câu này"
                                aria-label="Hỏi gia sư AI câu này"
                                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-amber-300 bg-amber-50 text-amber-700 transition hover:bg-amber-100 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-300"
                              >
                                <Sparkles className="h-3.5 w-3.5" />
                              </button>
                            )}
                            {isChecked && (
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                  ok
                                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                                    : "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                                }`}
                              >
                                {ok ? (
                                  <>
                                    <CheckCircle2 className="h-3.5 w-3.5" /> Đúng
                                  </>
                                ) : (
                                  <>
                                    <XCircle className="h-3.5 w-3.5" /> Sai
                                  </>
                                )}
                              </span>
                            )}
                            {!isChecked && !isPractice && (
                              <button
                                type="button"
                                onClick={() =>
                                  setFlagged((f) => ({ ...f, [q.id]: !f[q.id] }))
                                }
                                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
                                  isFlag
                                    ? "bg-amber-400 text-red-950"
                                    : "border border-[var(--line)] text-[var(--muted)] hover:border-amber-400"
                                }`}
                              >
                                <Flag className="h-3 w-3" />
                                {isFlag ? "Đã đánh dấu" : "Đánh dấu"}
                              </button>
                            )}
                          </div>
                        </div>

                        <p className="whitespace-pre-line text-sm font-bold leading-relaxed sm:text-[15px]">
                          {q.prompt}{" "}
                          {q.baseWord && (
                            <span className="ml-1 inline-block rounded-lg bg-red-50 px-2 py-0.5 text-xs font-black text-red-800 dark:bg-red-950/60 dark:text-amber-300">
                              ({q.baseWord})
                            </span>
                          )}
                        </p>

                        {q.signImage ? (
                          <div className="my-3 flex justify-center">
                            <div className="inline-flex rounded-2xl border border-[var(--line)] bg-white p-3 shadow-xs">
                              <img
                                src={q.signImage}
                                alt={`Hình minh hoạ câu ${q.num}`}
                                className="max-h-52 w-auto object-contain sm:max-h-60"
                              />
                            </div>
                          </div>
                        ) : (
                          q.signText && <SignCard text={q.signText} kind={q.signKind} />
                        )}

                        {q.qtype === "mcq" ? (
                          <div className="mt-3 grid gap-2 sm:grid-cols-2">
                            {q.options?.map((opt, oi) => {
                              const letter = String.fromCharCode(65 + oi);
                              const chosen = picked === oi;
                              const isCorrectOpt = q.correctIndex === oi;
                              let cls =
                                "border-[var(--line)] bg-[var(--bg)] hover:border-blue-400";
                              if (!isChecked && chosen) {
                                cls =
                                  "border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-400 dark:bg-blue-950/50 dark:text-blue-200";
                              } else if (isChecked) {
                                if (isCorrectOpt) {
                                  cls =
                                    "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200";
                                } else if (chosen) {
                                  cls =
                                    "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200";
                                } else {
                                  cls =
                                    "border-[var(--line)] bg-[var(--bg)] opacity-60";
                                }
                              }
                              return (
                                <button
                                  key={oi}
                                  type="button"
                                  disabled={submitted}
                                  onClick={() => {
                                    const nextMcq = { ...mcqAnswers, [q.id]: oi };
                                    setMcqAnswers(nextMcq);
                                    if (isPractice) {
                                      const nextChecked = { ...practiceChecked, [q.id]: true };
                                      setPracticeChecked(nextChecked);
                                      persistPractice(nextMcq, textAnswers, nextChecked);
                                    }
                                  }}
                                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition disabled:cursor-default ${cls}`}
                                >
                                  <span className="flex items-start gap-2">
                                    <span className="font-extrabold">{letter}.</span>
                                    <span>{renderUnderlined(opt)}</span>
                                  </span>
                                  {isChecked && isCorrectOpt && (
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                                  )}
                                  {isChecked && chosen && !isCorrectOpt && (
                                    <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="mt-3 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              {q.rewritePrefix && (
                                <span className="text-sm font-extrabold text-red-800 dark:text-amber-300">
                                  → {q.rewritePrefix}
                                </span>
                              )}
                              <input
                                type="text"
                                value={typed}
                                disabled={submitted}
                                onChange={(e) => {
                                  const nextText = {
                                    ...textAnswers,
                                    [q.id]: e.target.value,
                                  };
                                  setTextAnswers(nextText);
                                  if (isPractice && practiceChecked[q.id]) {
                                    const nextChecked = { ...practiceChecked, [q.id]: false };
                                    setPracticeChecked(nextChecked);
                                    persistPractice(mcqAnswers, nextText, nextChecked);
                                  }
                                }}
                                onKeyDown={(e) => {
                                  if (isPractice && e.key === "Enter") {
                                    e.preventDefault();
                                    const nextChecked = { ...practiceChecked, [q.id]: true };
                                    setPracticeChecked(nextChecked);
                                    persistPractice(mcqAnswers, textAnswers, nextChecked);
                                  }
                                }}
                                placeholder={
                                  q.rewritePrefix
                                    ? "Viết tiếp phần còn lại..."
                                    : q.baseWord
                                    ? `Dạng đúng của "${q.baseWord}"...`
                                    : "Nhập câu trả lời..."
                                }
                                aria-label={`Đáp án câu ${q.num}`}
                                autoCapitalize="none"
                                autoCorrect="off"
                                spellCheck={false}
                                className={`h-11 min-w-[200px] flex-1 rounded-xl border px-3.5 text-sm font-semibold outline-none transition disabled:cursor-default ${
                                  isChecked
                                    ? ok
                                      ? "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200"
                                      : "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200"
                                    : typed.trim()
                                    ? "border-blue-500 bg-blue-50/40 dark:bg-blue-950/30"
                                    : "border-[var(--line)] bg-[var(--bg)] focus:border-blue-500"
                                }`}
                              />
                              {isPractice && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const nextChecked = { ...practiceChecked, [q.id]: true };
                                    setPracticeChecked(nextChecked);
                                    persistPractice(mcqAnswers, textAnswers, nextChecked);
                                  }}
                                  className="h-11 shrink-0 cursor-pointer rounded-xl bg-emerald-700 px-4 text-xs font-extrabold text-white transition hover:bg-emerald-800 active:scale-95"
                                >
                                  Kiểm tra
                                </button>
                              )}
                            </div>
                            {isChecked && !ok && (
                              <p className="text-xs font-extrabold text-rose-700 dark:text-rose-300">
                                Đáp án tham khảo: {q.answer}
                              </p>
                            )}
                          </div>
                        )}

                        {isChecked && (
                          <div className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-xs leading-relaxed">
                            <strong>Giải thích: </strong>
                            <MathText content={q.solution} className="inline" />
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {!submitted && !isPractice && (
            <div className="flex justify-center pb-6 pt-2">
              <button
                type="button"
                onClick={handleSubmit}
                className="h-12 cursor-pointer rounded-full bg-red-800 px-10 text-sm font-extrabold text-white shadow-lg transition hover:bg-red-900 active:scale-95"
              >
                Nộp bài &amp; Chấm điểm ({answeredCount}/{exam.questions.length} câu)
              </button>
            </div>
          )}
        </div>

        {/* Desktop Sidebar Navigator */}
        <aside className="hidden lg:sticky lg:top-24 lg:block">
          <div className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm">
            <div>
              <h3 className="text-sm font-black text-[var(--ink)]">
                Danh sách câu hỏi
              </h3>
              <p className="mt-0.5 text-[11px] text-[var(--muted)]">
                Đã trả lời {answeredCount}/{exam.questions.length} câu
              </p>
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {exam.questions.map((q) => {
                const done = isAnswered(q);
                const ok = isQuestionCorrect(q);
                const showResult = submitted || (isPractice && Boolean(practiceChecked[q.id]));
                let cls =
                  "border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:border-blue-400";
                if (showResult) {
                  cls = ok
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : "border-rose-500 bg-rose-500 text-white";
                } else if (flagged[q.id]) {
                  cls = "border-amber-500 bg-amber-400 text-red-950";
                } else if (done) {
                  cls = "border-blue-600 bg-blue-600 text-white";
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => jumpToQuestion(q.num)}
                    className={`grid h-9 w-full cursor-pointer place-items-center rounded-lg border text-xs font-extrabold transition ${cls}`}
                  >
                    {q.num}
                  </button>
                );
              })}
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-2.5 text-[11px] leading-snug text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                {isPractice
                  ? "Chế độ luyện tập: tự động lưu tiến độ và được hỏi Gia sư AI."
                  : "Không lưu nháp khi thoát phòng thi thực chiến."}
              </span>
            </div>

            {!submitted && !isPractice && (
              <button
                type="button"
                onClick={handleSubmit}
                className="h-10 w-full cursor-pointer rounded-xl bg-red-800 text-xs font-extrabold text-white transition hover:bg-red-900"
              >
                Nộp bài ngay
              </button>
            )}
          </div>
        </aside>
      </div>

      {/* Exit Confirmation Modal (progress will be lost) */}
      {exitOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          onClick={() => setExitOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-chat-pop w-full max-w-sm rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-2xl"
          >
            <div className="flex items-center gap-2.5 text-rose-700 dark:text-rose-300">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <h3 className="text-base font-black">Thoát phòng thi thực chiến?</h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
              Bạn đã làm <strong>{answeredCount}/{exam.questions.length} câu</strong>. Nếu thoát lúc này, toàn bộ bài đang làm sẽ <strong>bị mất và không được lưu</strong>.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setExitOpen(false)}
                className="h-10 w-full cursor-pointer rounded-xl bg-red-800 text-xs font-extrabold text-white hover:bg-red-900"
              >
                Ở lại làm bài tiếp
              </button>
              <button
                type="button"
                onClick={() => {
                  leaveFullscreenSafely();
                  router.push("/de-thuc-chien");
                }}
                className="h-10 w-full cursor-pointer rounded-xl border border-rose-300 text-xs font-bold text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-300 dark:hover:bg-rose-950/40"
              >
                Thoát và hủy bài làm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function RealExamRoomPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm font-semibold text-[var(--muted)]">
          Đang tải phòng thi…
        </div>
      }
    >
      <RealExamRoomInner />
    </Suspense>
  );
}
