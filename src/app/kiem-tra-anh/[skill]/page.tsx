"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Save,
  Sparkles,
  Timer,
  X,
  XCircle,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { SAMPLE_QUESTIONS } from "@/data/sampleData";
import { PRONUNCIATION_TESTS, type SkillTestSet } from "@/data/engPronunciation";
import { STRESS_TESTS } from "@/data/engStress";
import { MCQ_TESTS } from "@/data/engMcq";
import { SIGN_TESTS } from "@/data/engSigns";
import { READING_TESTS } from "@/data/engReading";
import { CLOZE_TESTS } from "@/data/engCloze";
import { WORDFORM_TESTS } from "@/data/engWordform";
import { DICTIONARY_TESTS } from "@/data/engDictionary";
import { REWRITE_TESTS } from "@/data/engRewrite";
import { ENGLISH_SKILLS, type EnglishCategory, type ExamAttempt, type QuestionItem } from "@/types";
import { MathText } from "@/components/MathText";
import { SignCard } from "@/components/SignCard";
import { DictionaryCard } from "@/components/DictionaryCard";
import { HighlightablePassage } from "@/components/HighlightablePassage";
import {
  PROGRESS_SYNC_EVENT,
  clearEnglishSkillProgress,
  getAttempts,
  getEnglishProgress,
  saveAttempt,
  saveEnglishAnswer,
} from "@/lib/storage";

function renderUnderlined(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? (
      <u
        key={i}
        className="font-extrabold decoration-2 underline-offset-2 text-red-800 dark:text-amber-300"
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

const WORDFORM_STORAGE_KEY = "v10_wordform_progress";

function normalizeWord(s: string) {
  return s
    .trim()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[.!?]+$/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase();
}

function isTextCorrect(val: string | undefined, q: QuestionItem): boolean {
  if (!val || !val.trim()) return false;
  const user = normalizeWord(val);
  const targets = [q.answer || "", ...(q.acceptedAnswers || [])]
    .map(normalizeWord)
    .filter(Boolean);
  return targets.includes(user);
}

function isQuestionAnswered(
  q: QuestionItem,
  mcqMap: Record<string, number>,
  textMap: Record<string, string>
): boolean {
  return q.qtype === "input" ? Boolean(textMap[q.id]?.trim()) : mcqMap[q.id] !== undefined;
}

function isQuestionCorrect(
  q: QuestionItem,
  mcqMap: Record<string, number>,
  textMap: Record<string, string>
): boolean {
  return q.qtype === "input"
    ? isTextCorrect(textMap[q.id], q)
    : mcqMap[q.id] === q.correctIndex;
}

export default function KiemTraAnhSkillPage() {
  const params = useParams<{ skill: string }>();
  const skillId = params.skill as EnglishCategory;
  const skillInfo = ENGLISH_SKILLS.find((s) => s.id === skillId) || ENGLISH_SKILLS[0];

  const skillTests: SkillTestSet[] = useMemo(() => {
    if (skillInfo.id === "multiple_choice") return MCQ_TESTS;
    if (skillInfo.id === "pronunciation") return PRONUNCIATION_TESTS;
    if (skillInfo.id === "stress") return STRESS_TESTS;
    if (skillInfo.id === "signs") return SIGN_TESTS;
    if (skillInfo.id === "reading") return READING_TESTS;
    if (skillInfo.id === "cloze") return CLOZE_TESTS;
    if (skillInfo.id === "wordform") return WORDFORM_TESTS;
    if (skillInfo.id === "dictionary") return DICTIONARY_TESTS;
    if (skillInfo.id === "rewrite") return REWRITE_TESTS;
    return [];
  }, [skillInfo.id]);

  const isTestSkill = skillTests.length > 0;

  // Shared progress + attempts
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});
  const [practiceTextAnswers, setPracticeTextAnswers] = useState<Record<string, string>>({});
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);

  // Active test & mode (only used for pronunciation / stress)
  const [activeTest, setActiveTest] = useState<SkillTestSet | null>(null);
  const [mode, setMode] = useState<"practice" | "exam">("practice");

  // Timed exam state
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examTextAnswers, setExamTextAnswers] = useState<Record<string, string>>({});
  const [remainingSec, setRemainingSec] = useState(30 * 60);
  const [submitted, setSubmitted] = useState(false);
  const [practiceSubmitted, setPracticeSubmitted] = useState(false);
  const [examResult, setExamResult] = useState<ExamAttempt | null>(null);

  // Resume / Restart prompt modal state (practice mode only)
  const [resumePrompt, setResumePrompt] = useState<{
    test: SkillTestSet;
    answeredCount: number;
    correctCount: number;
  } | null>(null);
  const [practiceExitOpen, setPracticeExitOpen] = useState(false);
  const [mobileReadingPane, setMobileReadingPane] = useState<"passage" | "questions">("passage");

  const activePracticeAnswered = useMemo(() => {
    if (!activeTest || mode !== "practice" || practiceSubmitted) return 0;
    return activeTest.questions.filter((q) =>
      isQuestionAnswered(q, practiceAnswers, practiceTextAnswers)
    ).length;
  }, [activeTest, mode, practiceSubmitted, practiceAnswers, practiceTextAnswers]);

  // Warn before closing/reloading browser tab while practice test is in progress
  useEffect(() => {
    if (activePracticeAnswered === 0) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [activePracticeAnswered]);

  useEffect(() => {
    const load = () => {
      setPracticeAnswers(getEnglishProgress());
      setAttempts(getAttempts());
      try {
        const raw = window.localStorage.getItem(WORDFORM_STORAGE_KEY);
        if (raw) setPracticeTextAnswers(JSON.parse(raw) as Record<string, string>);
      } catch {}
    };
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  const saveWordformAnswer = (qId: string, val: string) => {
    setPracticeTextAnswers((prev) => {
      const next = { ...prev, [qId]: val };
      try {
        window.localStorage.setItem(WORDFORM_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const clearWordformAnswers = (qIds: string[]) => {
    setPracticeTextAnswers((prev) => {
      const next = { ...prev };
      for (const id of qIds) delete next[id];
      try {
        window.localStorage.setItem(WORDFORM_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const submitExam = useCallback(() => {
    if (!activeTest || submitted) return;
    const qs = activeTest.questions;
    const correct = qs.filter((q) =>
      isQuestionCorrect(q, examAnswers, examTextAnswers)
    ).length;
    const wrongIds = qs
      .filter((q) => !isQuestionCorrect(q, examAnswers, examTextAnswers))
      .map((q) => q.id);
    const score = Number(((correct / qs.length) * 10).toFixed(2));
    const usedSec = Math.max(1, activeTest.durationMinutes * 60 - remainingSec);

    const record: ExamAttempt = {
      id: `${activeTest.id}-${Date.now()}`,
      examId: activeTest.id,
      examTitle: `${activeTest.title} (Thực chiến ${activeTest.durationMinutes}p)`,
      subject: "anh",
      score,
      correctCount: correct,
      totalCount: qs.length,
      wrongQuestionIds: wrongIds,
      durationSeconds: usedSec,
      createdAt: new Date().toISOString(),
    };

    const nextAttempts = saveAttempt(record);
    setAttempts(nextAttempts);
    setExamResult(record);
    setSubmitted(true);
  }, [activeTest, submitted, examAnswers, examTextAnswers, remainingSec]);

  // Countdown timer ONLY in exam mode
  useEffect(() => {
    if (!activeTest || mode !== "exam" || submitted) return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeTest, mode, submitted]);

  // Hide FloatingChat completely while in timed Thực chiến mode
  useEffect(() => {
    const locked = Boolean(activeTest && mode === "exam" && !submitted);
    window.dispatchEvent(new CustomEvent("v10-exam-lock", { detail: { locked } }));
    return () => {
      window.dispatchEvent(new CustomEvent("v10-exam-lock", { detail: { locked: false } }));
    };
  }, [activeTest, mode, submitted]);

  // Auto-submit when timer hits 0
  useEffect(() => {
    if (activeTest && mode === "exam" && !submitted && remainingSec === 0) {
      submitExam();
    }
  }, [activeTest, mode, submitted, remainingSec, submitExam]);

  function startTest(
    test: SkillTestSet,
    chosenMode: "practice" | "exam",
    options?: { resume?: boolean; restart?: boolean }
  ) {
    if (chosenMode === "practice" && !options?.resume && !options?.restart) {
      const answeredCount = test.questions.filter((q) =>
        isQuestionAnswered(q, practiceAnswers, practiceTextAnswers)
      ).length;
      const correctCount = test.questions.filter((q) =>
        isQuestionCorrect(q, practiceAnswers, practiceTextAnswers)
      ).length;
      if (answeredCount > 0) {
        setResumePrompt({ test, answeredCount, correctCount });
        return;
      }
    }

    if (chosenMode === "practice" && options?.restart) {
      const next = clearEnglishSkillProgress(test.questions.map((q) => q.id));
      setPracticeAnswers(next);
      clearWordformAnswers(test.questions.map((q) => q.id));
    }

    setResumePrompt(null);
    setActiveTest(test);
    setMode(chosenMode);
    setExamAnswers({});
    setExamTextAnswers({});
    setRemainingSec(test.durationMinutes * 60);
    setSubmitted(false);
    setPracticeSubmitted(false);
    setMobileReadingPane("passage");
    setExamResult(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function pickPractice(qId: string, optionIdx: number) {
    if (practiceSubmitted) return;
    const next = saveEnglishAnswer(qId, optionIdx);
    setPracticeAnswers(next);
  }

  function resetPractice(qIds: string[]) {
    const next = clearEnglishSkillProgress(qIds);
    setPracticeAnswers(next);
    clearWordformAnswers(qIds);
    setPracticeSubmitted(false);
  }

  // Fallback for Vocabulary / Grammar (existing simple quiz)
  const fallbackQuestions = useMemo(
    () =>
      SAMPLE_QUESTIONS.filter(
        (q) => q.subject === "anh" && q.category === skillInfo.id
      ),
    [skillInfo.id]
  );

  /* ===================== TEST PICKER (Pronunciation / Stress) ===================== */
  if (isTestSkill && !activeTest) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <Link
          href="/kiem-tra-anh"
          className="inline-flex items-center gap-1 text-sm font-bold text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-4 w-4" /> Danh sách chuyên đề
        </Link>

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            {skillTests.length} đề ngắn · ~{skillTests[0]?.questions.length} câu/đề
          </span>
          <h1 className="mt-2 text-2xl font-black sm:text-3xl">
            Chuyên đề: {skillInfo.label}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Chọn từng đề nhỏ để làm nhẹ nhàng theo 2 chế độ: <strong>Luyện tập</strong> (không tính giờ, được hỏi AI, lưu riêng kết quả luyện tập) hoặc{" "}
            <strong>Thực chiến {skillTests[0]?.durationMinutes || 30}p</strong> (ẩn AI, tự động lưu điểm vào mục <strong>Tiến độ &amp; Điểm số</strong>).
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {skillTests.map((t) => {
            const pAnswered = t.questions.filter((q) =>
              isQuestionAnswered(q, practiceAnswers, practiceTextAnswers)
            ).length;
            const pCorrect = t.questions.filter((q) =>
              isQuestionCorrect(q, practiceAnswers, practiceTextAnswers)
            ).length;
            const pPct = Math.round((pCorrect / t.questions.length) * 100);

            const testAttempts = attempts.filter((a) => a.examId === t.id);
            const bestScore = testAttempts.length
              ? Math.max(...testAttempts.map((a) => a.score))
              : null;

            return (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-red-800 px-3 py-0.5 text-xs font-extrabold text-white">
                      {t.label}
                    </span>
                    <span className="text-xs font-bold text-[var(--muted)]">
                      {t.questions.length} câu
                    </span>
                  </div>
                  <h2 className="mt-3 text-base font-extrabold">{t.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                    {t.description}
                  </p>

                  {/* Practice stats */}
                  <div className="mt-4 rounded-xl bg-[var(--bg)] p-3 text-xs">
                    <div className="flex items-center justify-between font-bold">
                      <span>Luyện tập</span>
                      <span className="text-emerald-600 dark:text-emerald-400">
                        {pCorrect}/{t.questions.length} đúng ({pPct}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--pill-bg)]">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${pPct}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] text-[var(--muted)]">
                      Đã làm: {pAnswered}/{t.questions.length} câu
                    </p>
                  </div>

                  {/* Mock exam stats */}
                  <div className="mt-2 flex items-center justify-between rounded-xl bg-blue-50/70 px-3 py-2 text-xs font-bold text-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
                    <span>Thực chiến ({t.durationMinutes}p)</span>
                    <span>{bestScore !== null ? `Cao nhất: ${bestScore}đ` : "Chưa thi"}</span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={() => startTest(t, "practice")}
                    className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-emerald-600 bg-emerald-50 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300"
                  >
                    <BookOpen className="h-4 w-4" /> Luyện tập (Có AI)
                  </button>
                  <button
                    type="button"
                    onClick={() => startTest(t, "exam")}
                    className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-red-800 text-xs font-bold text-white transition hover:bg-red-900"
                  >
                    <Timer className="h-4 w-4" /> Thực chiến ({t.durationMinutes} phút)
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Resume or Restart Modal */}
        {resumePrompt && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="animate-backdrop-fade absolute inset-0 bg-black/45 backdrop-blur-[2px]"
              onClick={() => setResumePrompt(null)}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="resume-modal-title"
              className="animate-chat-pop relative w-full max-w-sm rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setResumePrompt(null)}
                className="absolute right-4 top-4 grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--pill-bg)]"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300">
                <Clock className="h-5 w-5" />
              </span>

              <h2 id="resume-modal-title" className="mt-3 text-lg font-black text-[var(--ink)]">
                Bạn đang luyện tập dở bài này
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                <strong>{resumePrompt.test.title}</strong> đã làm{" "}
                <strong className="text-red-800 dark:text-amber-300">
                  {resumePrompt.answeredCount}/{resumePrompt.test.questions.length} câu
                </strong>{" "}
                (đúng {resumePrompt.correctCount} câu). Bạn muốn tiếp tục tiến trình hay làm lại từ đầu?
              </p>

              <div className="mt-5 grid gap-2.5">
                <button
                  type="button"
                  onClick={() => startTest(resumePrompt.test, "practice", { resume: true })}
                  className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-800 text-sm font-bold text-white transition hover:bg-red-900 active:scale-[0.98]"
                >
                  <Play className="h-4 w-4" /> Tiếp tục tiến trình làm bài
                </button>
                <button
                  type="button"
                  onClick={() => startTest(resumePrompt.test, "practice", { restart: true })}
                  className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--pill-bg)] text-sm font-bold text-[var(--ink)] transition hover:border-red-400 active:scale-[0.98]"
                >
                  <RotateCcw className="h-4 w-4" /> Làm lại từ đầu
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ===================== ACTIVE TEST (Practice OR Timed Exam) ===================== */
  if (isTestSkill && activeTest) {
    const qs = activeTest.questions;

    if (mode === "practice") {
      const answeredCount = qs.filter((q) =>
        isQuestionAnswered(q, practiceAnswers, practiceTextAnswers)
      ).length;
      const correctCount = qs.filter((q) =>
        isQuestionCorrect(q, practiceAnswers, practiceTextAnswers)
      ).length;

      return (
        <div className={`mx-auto space-y-5 ${activeTest.passage ? "max-w-[1440px]" : "max-w-4xl"}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                if (!practiceSubmitted && answeredCount > 0) {
                  setPracticeExitOpen(true);
                } else {
                  setActiveTest(null);
                }
              }}
              className="inline-flex cursor-pointer items-center gap-1 text-sm font-bold text-[var(--muted)] hover:text-[var(--ink)]"
            >
              <ArrowLeft className="h-4 w-4" /> Chọn Test khác
            </button>

            <button
              type="button"
              onClick={() => resetPractice(qs.map((q) => q.id))}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-bold hover:border-red-400"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Làm lại phần luyện tập
            </button>
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <BookOpen className="h-3.5 w-3.5" /> Chế độ Luyện tập · Không tính giờ · Được hỏi AI
                </span>
                <h1 className="mt-2 text-xl font-black sm:text-2xl">{activeTest.title}</h1>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  Chọn đáp án (có thể đổi trước khi nộp). Làm xong bấm <strong>Nộp bài</strong> để xem số câu đúng và lời giải chi tiết.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm font-bold">
                <span className="text-[var(--muted)]">Đã chọn: {answeredCount}/{qs.length}</span>
                {practiceSubmitted ? (
                  <>
                    <span className="text-emerald-600">Đúng: {correctCount}</span>
                    <span className="text-rose-600">Sai: {qs.length - correctCount}</span>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setPracticeSubmitted(true);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="h-9 cursor-pointer rounded-full bg-red-800 px-5 text-xs font-bold text-white transition hover:bg-red-900 active:scale-95"
                  >
                    Nộp bài
                  </button>
                )}
              </div>
            </div>
          </div>

          {practiceSubmitted && (() => {
            const pScore = qs.length ? (correctCount / qs.length) * 10 : 0;
            const isLow = pScore < 5;
            return (
              <div
                role={isLow ? "alert" : undefined}
                className={`animate-card-rise rounded-2xl border-2 p-6 text-center ${
                  isLow
                    ? "border-rose-500 bg-rose-50 dark:bg-rose-950/40"
                    : "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
                }`}
              >
                <p
                  className={`text-xs font-extrabold uppercase tracking-wider ${
                    isLow
                      ? "text-rose-700 dark:text-rose-300"
                      : "text-emerald-700 dark:text-emerald-300"
                  }`}
                >
                  {isLow
                    ? "Cảnh báo: Điểm dưới 5 — cần ôn tập thêm!"
                    : "Kết quả luyện tập (không cộng vào bảng Điểm số thực chiến)"}
                </p>
                <p
                  className={`mt-2 text-4xl font-black ${
                    isLow
                      ? "text-rose-700 dark:text-rose-200"
                      : "text-emerald-800 dark:text-emerald-200"
                  }`}
                >
                  {pScore.toFixed(2)} / 10 điểm
                </p>
                <p
                  className={`mt-1 text-sm font-semibold ${
                    isLow
                      ? "text-rose-900/80 dark:text-rose-200/85"
                      : "text-emerald-900/80 dark:text-emerald-200/80"
                  }`}
                >
                  Đúng {correctCount}/{qs.length} câu · Sai {qs.length - correctCount} câu
                  {qs.length - answeredCount > 0 ? ` (chưa chọn ${qs.length - answeredCount} câu)` : ""}
                </p>
                {isLow && (
                  <p className="mt-2 text-xs font-semibold text-rose-700 dark:text-rose-300">
                    Hãy xem kỹ lời giải chi tiết từng câu bên dưới, hỏi Gia sư AI nếu chưa rõ rồi làm lại nhé!
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => resetPractice(qs.map((q) => q.id))}
                  className={`mt-4 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-5 text-xs font-bold text-white transition active:scale-95 ${
                    isLow
                      ? "bg-rose-600 hover:bg-rose-700"
                      : "bg-emerald-600 hover:bg-emerald-700"
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Làm lại phần luyện tập
                </button>
              </div>
            );
          })()}

          {activeTest.passage && (
            <div className="sticky top-14 z-20 grid grid-cols-2 gap-1.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/95 p-1.5 shadow-sm backdrop-blur-md lg:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileReadingPane("passage");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl text-xs font-extrabold transition-all duration-200 active:scale-95 ${
                  mobileReadingPane === "passage"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-[var(--muted)] hover:bg-[var(--pill-bg)]"
                }`}
              >
                Bài đọc
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileReadingPane("questions");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl text-xs font-extrabold transition-all duration-200 active:scale-95 ${
                  mobileReadingPane === "questions"
                    ? "bg-red-800 text-white shadow-sm"
                    : "text-[var(--muted)] hover:bg-[var(--pill-bg)]"
                }`}
              >
                Câu hỏi ({answeredCount}/{qs.length})
              </button>
            </div>
          )}

          <div
            className={
              activeTest.passage
                ? "grid gap-5 lg:grid-cols-2 lg:items-start"
                : ""
            }
          >
            {activeTest.passage && (
              <div
                className={`lg:sticky lg:top-6 lg:block lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto lg:pr-1 ${
                  mobileReadingPane === "passage" ? "animate-panel-switch block space-y-3" : "hidden"
                }`}
              >
                <HighlightablePassage
                  storageKey={`practice-${activeTest.id}`}
                  title={activeTest.passageTitle}
                  passage={activeTest.passage}
                />
                <button
                  type="button"
                  onClick={() => {
                    setMobileReadingPane("questions");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-red-800 text-sm font-extrabold text-white shadow-md transition active:scale-[0.98] lg:hidden"
                >
                  Chuyển sang trả lời câu hỏi ({answeredCount}/{qs.length}) →
                </button>
              </div>
            )}

            <div
              className={`space-y-4 ${
                activeTest.passage
                  ? `pb-16 lg:block lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto lg:pb-0 lg:pr-1 ${
                      mobileReadingPane === "questions" ? "animate-panel-switch block" : "hidden"
                    }`
                  : ""
              }`}
            >
            {qs.map((q, idx) => {
              const picked = practiceAnswers[q.id];
              const typed = practiceTextAnswers[q.id] || "";
              const isCorrect = isQuestionCorrect(q, practiceAnswers, practiceTextAnswers);

              const showDict =
                q.dictEntry &&
                (idx === 0 || qs[idx - 1].dictEntry?.word !== q.dictEntry.word);
              return (
                <div key={q.id} className="space-y-3">
                  {showDict && q.dictEntry && <DictionaryCard entry={q.dictEntry} />}
                  <article className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--pill-bg)] px-3 py-0.5 text-xs font-bold text-[var(--muted)]">
                      Câu {idx + 1} · {skillInfo.label}
                    </span>
                    <div className="flex items-center gap-2">
                      {practiceSubmitted && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            isCorrect
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                              : "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" /> Chính xác!
                            </>
                          ) : (
                            <>
                              <XCircle className="h-3.5 w-3.5" /> Chưa đúng
                            </>
                          )}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          const hasUnderline = Boolean(
                            q.options?.some((opt) => /\*\*[^*]+\*\*/.test(opt))
                          );
                          const fmt = (opt?: string) =>
                            (opt || "").replace(/\*\*([^*]+)\*\*/g, "[$1]");
                          const note = hasUnderline
                            ? "\n(Lưu ý: chữ nằm trong ngoặc [ ] là phần gạch chân cần xét phát âm.)"
                            : "";
                          const signPart = q.signText
                            ? `\n[Nội dung biển báo / thông báo]:\n${q.signText}`
                            : "";
                          const passagePart = activeTest.passage
                            ? `\n[Đoạn văn đọc hiểu]:\n${activeTest.passageTitle ? activeTest.passageTitle + "\n" : ""}${activeTest.passage}`
                            : "";
                          const optionsText = q.qtype === "input"
                            ? q.dictEntry
                              ? `\n[Mục từ điển]: ${q.dictEntry.word} ${q.dictEntry.phonetic} (${q.dictEntry.pos})\n${q.dictEntry.definitions.map((d) => `${d.meaning}\n- ${d.examples.join("\n- ")}`).join("\n")}`
                              : q.rewritePrefix
                              ? `\nGợi ý viết tiếp: → ${q.rewritePrefix} ...`
                              : `\nTừ gốc trong ngoặc: (${q.baseWord || ""})`
                            : (q.options || [])
                                .map((opt, oi) => `${String.fromCharCode(65 + oi)}. ${fmt(opt)}`)
                                .join("\n");
                          window.dispatchEvent(
                            new CustomEvent("ask-ai", {
                              detail: {
                                prompt: `Giải thích chi tiết câu Tiếng Anh (${skillInfo.label}) sau:\n${q.prompt}${signPart}${passagePart}${note}\n${optionsText}`,
                              },
                            })
                          );
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--pill-bg)] px-3 py-1 text-xs font-bold hover:border-red-400"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-amber-500" /> Hỏi AI
                      </button>
                    </div>
                  </div>

                  <p className="whitespace-pre-line text-sm font-bold leading-relaxed sm:text-[15px]">
                    {q.prompt}{" "}
                    {q.baseWord && (
                      <span className="ml-1 inline-block rounded-lg bg-red-50 px-2 py-0.5 text-xs font-black tracking-wide text-red-800 dark:bg-red-950/60 dark:text-amber-300">
                        ({q.baseWord})
                      </span>
                    )}
                  </p>
                  {(q.signImage || q.signText) && <SignCard image={q.signImage} text={q.signText} kind={q.signKind} />}

                  {q.qtype === "input" ? (
                    <div className="mt-3 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {q.rewritePrefix && (
                          <span className="text-sm font-extrabold text-teal-800 dark:text-amber-300">
                            → {q.rewritePrefix}
                          </span>
                        )}
                        <input
                          type="text"
                          value={typed}
                          disabled={practiceSubmitted}
                          onChange={(e) => saveWordformAnswer(q.id, e.target.value)}
                          placeholder={
                            q.rewritePrefix
                              ? "Viết tiếp phần còn lại của câu..."
                              : q.dictEntry
                              ? `Nhập cụm từ phù hợp từ "${q.dictEntry.word}"...`
                              : `Nhập dạng đúng của "${q.baseWord || ""}"...`
                          }
                          aria-label={`Đáp án câu ${idx + 1}`}
                          autoCapitalize="none"
                          autoCorrect="off"
                          spellCheck={false}
                          className={`h-11 rounded-xl border px-4 text-sm font-semibold outline-none transition disabled:cursor-default ${
                            q.rewritePrefix ? "min-w-[220px] flex-1" : "w-full sm:max-w-sm"
                          } ${
                            practiceSubmitted
                              ? isCorrect
                                ? "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200"
                                : "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200"
                              : typed.trim()
                              ? "border-blue-500 bg-blue-50/40 dark:bg-blue-950/30"
                              : "border-[var(--line)] bg-[var(--bg)] focus:border-blue-500"
                          }`}
                        />
                        {practiceSubmitted && (
                          <span
                            className={`text-xs font-extrabold ${
                              isCorrect
                                ? "text-emerald-700 dark:text-emerald-300"
                                : "text-rose-700 dark:text-rose-300"
                            }`}
                          >
                            {isCorrect ? "✓ Đúng!" : `Đáp án đúng: ${q.answer}`}
                          </span>
                        )}
                      </div>
                    </div>
                  ) : (
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options?.map((opt, oi) => {
                      const letter = String.fromCharCode(65 + oi);
                      const chosen = picked === oi;
                      const correctOpt = q.correctIndex === oi;

                      let cls =
                        "border-[var(--line)] bg-[var(--bg)] hover:border-blue-400";
                      if (!practiceSubmitted && chosen) {
                        cls =
                          "border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-400 dark:bg-blue-950/50 dark:text-blue-200";
                      } else if (practiceSubmitted) {
                        if (correctOpt) {
                          cls =
                            "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200";
                        } else if (chosen) {
                          cls =
                            "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200";
                        } else {
                          cls = "border-[var(--line)] bg-[var(--bg)] opacity-60";
                        }
                      }

                      return (
                        <button
                          key={oi}
                          type="button"
                          disabled={practiceSubmitted}
                          onClick={() => pickPractice(q.id, oi)}
                          className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition disabled:cursor-default ${cls}`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="font-extrabold">{letter}.</span>
                            <span>{renderUnderlined(opt)}</span>
                          </span>
                          {practiceSubmitted && correctOpt && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                          )}
                          {practiceSubmitted && chosen && !correctOpt && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  )}

                  {practiceSubmitted && (
                    <div
                      className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                        isCorrect
                          ? "border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-200"
                          : "border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-800/50 dark:bg-rose-950/30 dark:text-rose-200"
                      }`}
                    >
                      <strong>Giải thích: </strong>
                      <MathText content={q.solution} className="inline" />
                    </div>
                  )}
                  </article>
                </div>
              );
            })}

            {!practiceSubmitted && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setPracticeSubmitted(true);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="h-12 cursor-pointer rounded-full bg-red-800 px-8 text-sm font-extrabold text-white shadow-lg transition hover:bg-red-900 active:scale-95"
                >
                  Nộp bài &amp; xem đáp án ({answeredCount}/{qs.length} câu)
                </button>
              </div>
            )}
            </div>
          </div>

          {/* Save Progress Exit Confirmation Modal (Practice mode) */}
          {practiceExitOpen &&
            typeof document !== "undefined" &&
            createPortal(
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <div
                className="animate-backdrop-fade absolute inset-0 bg-black/45 backdrop-blur-[2px]"
                onClick={() => setPracticeExitOpen(false)}
              />
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="practice-exit-title"
                className="animate-chat-pop relative w-full max-w-sm rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setPracticeExitOpen(false)}
                  className="absolute right-4 top-4 grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--pill-bg)]"
                  aria-label="Đóng"
                >
                  <X className="h-4 w-4" />
                </button>

                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300">
                  <Save className="h-5 w-5" />
                </span>

                <h2 id="practice-exit-title" className="mt-3 text-lg font-black text-[var(--ink)]">
                  Bạn có muốn lưu tiến trình?
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                  Bạn đang làm dở{" "}
                  <strong className="text-red-800 dark:text-amber-300">
                    {answeredCount}/{qs.length} câu
                  </strong>{" "}
                  của <strong>{activeTest.title}</strong>. Chọn <strong>Lưu &amp; Thoát</strong> để lần sau tiếp tục, hoặc <strong>Không lưu &amp; Thoát</strong> để xóa các câu đã chọn.
                </p>

                <div className="mt-5 grid gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPracticeExitOpen(false);
                      setActiveTest(null);
                    }}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 text-sm font-bold text-white transition hover:bg-emerald-700 active:scale-[0.98]"
                  >
                    <Save className="h-4 w-4" /> Lưu tiến trình &amp; Thoát
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetPractice(qs.map((q) => q.id));
                      setPracticeExitOpen(false);
                      setActiveTest(null);
                    }}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-sm font-bold text-rose-700 transition hover:bg-rose-100 active:scale-[0.98] dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"
                  >
                    Không lưu &amp; Thoát
                  </button>
                  <button
                    type="button"
                    onClick={() => setPracticeExitOpen(false)}
                    className="h-9 cursor-pointer text-xs font-bold text-[var(--muted)] hover:text-[var(--ink)]"
                  >
                    Ở lại làm tiếp
                  </button>
                </div>
              </div>
            </div>,
              document.body
            )}
        </div>
      );
    }

    /* ---------- TIMED EXAM MODE (30 mins, NO AI, saves to Progress & Scores) ---------- */
    const answeredCount = qs.filter((q) =>
      isQuestionAnswered(q, examAnswers, examTextAnswers)
    ).length;
    const isLowTime = remainingSec <= 300;

    return (
      <div className={`mx-auto space-y-5 ${activeTest.passage ? "max-w-[1440px]" : "max-w-4xl"}`}>
        <div className="sticky top-3 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/95 px-5 py-3 shadow-sm backdrop-blur-sm md:top-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTest(null)}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[var(--muted)] hover:text-[var(--ink)]"
            >
              <ArrowLeft className="h-4 w-4" /> Thoát
            </button>
            <div className="h-5 w-px bg-[var(--line)]" />
            <div>
              <p className="text-sm font-black">{activeTest.title}</p>
              <p className="text-[11px] font-semibold text-[var(--muted)]">
                Chế độ Thực chiến · Đã chọn {answeredCount}/{qs.length} câu · Không hỏi AI
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-extrabold tabular-nums ${
                isLowTime
                  ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                  : "bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-200"
              }`}
            >
              <Clock className="h-4 w-4" /> {formatClock(remainingSec)}
            </span>

            {!submitted && (
              <button
                type="button"
                onClick={submitExam}
                className="h-9 cursor-pointer rounded-full bg-red-800 px-5 text-xs font-bold text-white transition hover:bg-red-900"
              >
                Nộp bài
              </button>
            )}
          </div>
        </div>

        {submitted && examResult && (() => {
          const isLow = examResult.score < 5;
          return (
            <div
              role={isLow ? "alert" : undefined}
              className={`rounded-2xl border-2 p-6 text-center ${
                isLow
                  ? "border-rose-500 bg-rose-50 dark:bg-rose-950/40"
                  : "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
              }`}
            >
              <p
                className={`text-xs font-extrabold uppercase tracking-wider ${
                  isLow
                    ? "text-rose-700 dark:text-rose-300"
                    : "text-emerald-700 dark:text-emerald-300"
                }`}
              >
                {isLow
                  ? "Cảnh báo: Điểm dưới 5 — cần ôn tập thêm!"
                  : "Đã lưu vào Tiến độ & Điểm số!"}
              </p>
              <p
                className={`mt-2 text-4xl font-black ${
                  isLow
                    ? "text-rose-700 dark:text-rose-200"
                    : "text-emerald-800 dark:text-emerald-200"
                }`}
              >
                {examResult.score} / 10 điểm
              </p>
              <p
                className={`mt-1 text-sm font-semibold ${
                  isLow
                    ? "text-rose-900/80 dark:text-rose-200/85"
                    : "text-emerald-900/80 dark:text-emerald-200/80"
                }`}
              >
                Đúng {examResult.correctCount}/{examResult.totalCount} câu · Thời gian:{" "}
                {formatClock(examResult.durationSeconds)}
              </p>
              {isLow && (
                <p className="mt-2 text-xs font-semibold text-rose-700 dark:text-rose-300">
                  Điểm đã được lưu. Hãy xem kỹ lời giải từng câu bên dưới và ôn tập thêm để cải thiện nhé!
                </p>
              )}
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => startTest(activeTest, "exam")}
                  className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border bg-white px-5 text-xs font-bold dark:bg-transparent ${
                    isLow
                      ? "border-rose-600 text-rose-700 dark:text-rose-200"
                      : "border-emerald-600 text-emerald-800 dark:text-emerald-200"
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Thi lại đề này
                </button>
                <Link
                  href="/tien-do"
                  className="inline-flex h-10 items-center rounded-full bg-red-800 px-5 text-xs font-bold text-white hover:bg-red-900"
                >
                  Xem bảng Điểm số →
                </Link>
              </div>
            </div>
          );
        })()}

        {activeTest.passage && (
          <div className="sticky top-[74px] z-20 grid grid-cols-2 gap-1.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/95 p-1.5 shadow-sm backdrop-blur-md lg:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileReadingPane("passage");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl text-xs font-extrabold transition-all duration-200 active:scale-95 ${
                mobileReadingPane === "passage"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-[var(--muted)] hover:bg-[var(--pill-bg)]"
              }`}
            >
              Bài đọc
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileReadingPane("questions");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl text-xs font-extrabold transition-all duration-200 active:scale-95 ${
                mobileReadingPane === "questions"
                  ? "bg-red-800 text-white shadow-sm"
                  : "text-[var(--muted)] hover:bg-[var(--pill-bg)]"
              }`}
            >
              Câu hỏi ({answeredCount}/{qs.length})
            </button>
          </div>
        )}

        <div
          className={
            activeTest.passage
              ? "grid gap-5 lg:grid-cols-2 lg:items-start"
              : ""
          }
        >
          {activeTest.passage && (
            <div
              className={`lg:sticky lg:top-20 lg:block lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto lg:pr-1 ${
                mobileReadingPane === "passage" ? "animate-panel-switch block space-y-3" : "hidden"
              }`}
            >
              <HighlightablePassage
                storageKey={`exam-${activeTest.id}`}
                title={activeTest.passageTitle}
                passage={activeTest.passage}
              />
              <button
                type="button"
                onClick={() => {
                  setMobileReadingPane("questions");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-red-800 text-sm font-extrabold text-white shadow-md transition active:scale-[0.98] lg:hidden"
              >
                Chuyển sang trả lời câu hỏi ({answeredCount}/{qs.length}) →
              </button>
            </div>
          )}

          <div
            className={`space-y-4 ${
              activeTest.passage
                ? `pb-16 lg:block lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto lg:pb-0 lg:pr-1 ${
                    mobileReadingPane === "questions" ? "animate-panel-switch block" : "hidden"
                  }`
                : ""
            }`}
          >
          {qs.map((q, idx) => {
            const picked = examAnswers[q.id];
            const typed = examTextAnswers[q.id] || "";
            const isCorrect = isQuestionCorrect(q, examAnswers, examTextAnswers);
            const showDict =
              q.dictEntry &&
              (idx === 0 || qs[idx - 1].dictEntry?.word !== q.dictEntry.word);
            return (
              <div key={q.id} className="space-y-3">
                {showDict && q.dictEntry && <DictionaryCard entry={q.dictEntry} />}
                <article className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm">
                <p className="mb-2 text-xs font-bold text-[var(--muted)]">
                  Câu {idx + 1} · {skillInfo.label}
                </p>
                <p className="whitespace-pre-line text-sm font-bold leading-relaxed sm:text-[15px]">
                  {q.prompt}{" "}
                  {q.baseWord && (
                    <span className="ml-1 inline-block rounded-lg bg-red-50 px-2 py-0.5 text-xs font-black tracking-wide text-red-800 dark:bg-red-950/60 dark:text-amber-300">
                      ({q.baseWord})
                    </span>
                  )}
                </p>
                {(q.signImage || q.signText) && <SignCard image={q.signImage} text={q.signText} kind={q.signKind} />}

                {q.qtype === "input" ? (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {q.rewritePrefix && (
                      <span className="text-sm font-extrabold text-teal-800 dark:text-amber-300">
                        → {q.rewritePrefix}
                      </span>
                    )}
                    <input
                      type="text"
                      value={typed}
                      disabled={submitted}
                      onChange={(e) =>
                        setExamTextAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder={
                        q.rewritePrefix
                          ? "Viết tiếp phần còn lại của câu..."
                          : q.dictEntry
                          ? `Nhập cụm từ phù hợp từ "${q.dictEntry.word}"...`
                          : `Nhập dạng đúng của "${q.baseWord || ""}"...`
                      }
                      aria-label={`Đáp án câu ${idx + 1}`}
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      className={`h-11 rounded-xl border px-4 text-sm font-semibold outline-none transition disabled:cursor-default ${
                        q.rewritePrefix ? "min-w-[220px] flex-1" : "w-full sm:max-w-sm"
                      } ${
                        submitted
                          ? isCorrect
                            ? "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200"
                            : "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200"
                          : typed.trim()
                          ? "border-blue-500 bg-blue-50/40 dark:bg-blue-950/30"
                          : "border-[var(--line)] bg-[var(--bg)] focus:border-blue-500"
                      }`}
                    />
                    {submitted && (
                      <span
                        className={`text-xs font-extrabold ${
                          isCorrect
                            ? "text-emerald-700 dark:text-emerald-300"
                            : "text-rose-700 dark:text-rose-300"
                        }`}
                      >
                        {isCorrect ? "✓ Đúng!" : `Đáp án đúng: ${q.answer}`}
                      </span>
                    )}
                  </div>
                ) : (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options?.map((opt, oi) => {
                    const letter = String.fromCharCode(65 + oi);
                    const chosen = picked === oi;
                    const correctOpt = q.correctIndex === oi;

                    let cls =
                      "border-[var(--line)] bg-[var(--bg)] hover:border-blue-400";
                    if (!submitted && chosen) {
                      cls =
                        "border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-400 dark:bg-blue-950/50 dark:text-blue-200";
                    } else if (submitted) {
                      if (correctOpt) {
                        cls =
                          "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200";
                      } else if (chosen) {
                        cls =
                          "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200";
                      } else {
                        cls = "border-[var(--line)] bg-[var(--bg)] opacity-60";
                      }
                    }

                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setExamAnswers((prev) => ({ ...prev, [q.id]: oi }))
                        }
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition disabled:cursor-default ${cls}`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-extrabold">{letter}.</span>
                          <span>{renderUnderlined(opt)}</span>
                        </span>
                        {submitted && correctOpt && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        {submitted && chosen && !correctOpt && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>
                )}

                {submitted && (
                  <div className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-xs leading-relaxed">
                    <strong>Giải thích: </strong>
                    <MathText content={q.solution} className="inline" />
                  </div>
                )}
                </article>
              </div>
            );
          })}
          </div>
        </div>

        {!submitted && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={submitExam}
              className="h-12 cursor-pointer rounded-full bg-red-800 px-10 text-sm font-bold text-white shadow-sm transition hover:bg-red-900"
            >
              Nộp bài &amp; Chấm điểm ({answeredCount}/{qs.length} câu)
            </button>
          </div>
        )}
      </div>
    );
  }

  /* ===================== FALLBACK: Vocabulary / Grammar ===================== */
  const answeredCount = fallbackQuestions.filter(
    (q) => practiceAnswers[q.id] !== undefined
  ).length;
  const correctCount = fallbackQuestions.filter(
    (q) => practiceAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/kiem-tra-anh"
          className="inline-flex items-center gap-1 text-sm font-bold text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-4 w-4" /> Danh sách chuyên đề
        </Link>
        <button
          type="button"
          onClick={() => resetPractice(fallbackQuestions.map((q) => q.id))}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-bold hover:border-red-400"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Làm lại phần này
        </button>
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm">
        <h1 className="text-2xl font-black">{skillInfo.label}</h1>
        <p className="mt-1 text-xs text-[var(--muted)]">
          Đã làm: {answeredCount}/{fallbackQuestions.length} · Đúng: {correctCount}
        </p>
      </div>

      <div className="space-y-4">
        {fallbackQuestions.map((q, idx) => {
          const picked = practiceAnswers[q.id];
          const answered = picked !== undefined;
          const isCorrect = answered && picked === q.correctIndex;

          return (
            <article
              key={q.id}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm"
            >
              <p className="mb-2 text-xs font-bold text-[var(--muted)]">
                Câu {idx + 1} · {skillInfo.label}
              </p>
              <MathText content={q.prompt} className="text-sm font-bold" />
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options?.map((opt, oi) => {
                  const letter = String.fromCharCode(65 + oi);
                  const chosen = picked === oi;
                  const correctOpt = q.correctIndex === oi;
                  let cls = "border-[var(--line)] bg-[var(--bg)] hover:border-blue-400";
                  if (answered) {
                    if (correctOpt) cls = "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200";
                    else if (chosen) cls = "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200";
                    else cls = "border-[var(--line)] bg-[var(--bg)] opacity-60";
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={answered}
                      onClick={() => pickPractice(q.id, oi)}
                      className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition disabled:cursor-default ${cls}`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-extrabold">{letter}.</span>
                        <MathText content={opt} className="inline" />
                      </span>
                      {answered && correctOpt && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                      {answered && chosen && !correctOpt && <XCircle className="h-4 w-4 text-rose-600" />}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div
                  className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs ${
                    isCorrect
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-200"
                      : "border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-800/50 dark:bg-rose-950/30 dark:text-rose-200"
                  }`}
                >
                  <strong>Giải thích: </strong>
                  <MathText content={q.solution} className="inline" />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
