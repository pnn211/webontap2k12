"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookA,
  BookOpen,
  BookOpenText,
  Clock,
  Eye,
  FilePenLine,
  Headphones,
  Layers,
  ListChecks,
  PenLine,
  Signpost,
  SpellCheck2,
  Timer,
  Type,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DURATION, EASE, gsap, useGSAP } from "@/lib/gsap";
import { SAMPLE_DECKS, SAMPLE_QUESTIONS } from "@/data/sampleData";
import { PRACTICE_ENGLISH_EXAMS, isRealAnswerCorrect } from "@/data/engRealExams";
import { PRONUNCIATION_TESTS } from "@/data/engPronunciation";
import { STRESS_TESTS } from "@/data/engStress";
import { MCQ_TESTS } from "@/data/engMcq";
import { SIGN_TESTS } from "@/data/engSigns";
import { READING_TESTS } from "@/data/engReading";
import { CLOZE_TESTS } from "@/data/engCloze";
import { WORDFORM_TESTS } from "@/data/engWordform";
import { DICTIONARY_TESTS } from "@/data/engDictionary";
import { REWRITE_TESTS } from "@/data/engRewrite";
import { ENGLISH_SKILLS, type EnglishCategory, type FlashcardDeck } from "@/types";
import { VocabListModal } from "@/components/VocabListModal";
import {
  PROGRESS_SYNC_EVENT,
  getAttempts,
  getEnglishProgress,
  getMasteredCards,
} from "@/lib/storage";
import type { ExamAttempt } from "@/types";

const SKILL_META: Record<
  EnglishCategory,
  { color: string; badge: string; icon: typeof BookA }
> = {
  multiple_choice: {
    color: "from-amber-600 to-orange-700",
    badge: "MULTIPLE CHOICE",
    icon: ListChecks,
  },
  pronunciation: {
    color: "from-blue-600 to-indigo-700",
    badge: "PRONUNCIATION",
    icon: Headphones,
  },
  stress: {
    color: "from-violet-600 to-purple-700",
    badge: "STRESS",
    icon: Type,
  },
  signs: {
    color: "from-teal-600 to-cyan-700",
    badge: "SIGNS & NOTICES",
    icon: Signpost,
  },
  reading: {
    color: "from-indigo-600 to-blue-700",
    badge: "READING",
    icon: BookOpenText,
  },
  cloze: {
    color: "from-rose-600 to-pink-700",
    badge: "CLOZE TEST",
    icon: FilePenLine,
  },
  wordform: {
    color: "from-orange-600 to-amber-700",
    badge: "WORD FORM",
    icon: PenLine,
  },
  dictionary: {
    color: "from-cyan-600 to-blue-700",
    badge: "DICTIONARY",
    icon: BookA,
  },
  rewrite: {
    color: "from-teal-600 to-emerald-700",
    badge: "REWRITE",
    icon: FilePenLine,
  },
  vocabulary: {
    color: "from-emerald-600 to-teal-700",
    badge: "VOCABULARY",
    icon: BookA,
  },
  grammar: {
    color: "from-rose-700 to-red-800",
    badge: "GRAMMAR",
    icon: SpellCheck2,
  },
};

export default function TiengAnhPage() {
  const [tab, setTab] = useState<"flashcard" | "chuyen-de" | "luyen-de">("flashcard");
  const [mastered, setMastered] = useState<string[]>([]);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [attemptIds, setAttemptIds] = useState<string[]>([]);
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [examPracticeMap, setExamPracticeMap] = useState<
    Record<
      string,
      {
        mcq?: Record<string, number>;
        text?: Record<string, string>;
        checked?: Record<string, boolean>;
      }
    >
  >({});
  const [previewDeck, setPreviewDeck] = useState<FlashcardDeck | null>(null);
  const engRootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = engRootRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".eng-tab-card",
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: DURATION.base,
            ease: EASE.enter,
            stagger: { amount: 0.35, from: "start" },
            clearProps: "transform",
          }
        );
        gsap.fromTo(
          ".eng-progress-fill",
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.6,
            ease: "power2.out",
            delay: 0.08,
          }
        );
      });
      return () => mm.revert();
    },
    { dependencies: [tab], scope: engRootRef }
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("tab");
    if (requested === "chuyen-de" || requested === "flashcard" || requested === "luyen-de") {
      setTab(requested);
    }
    const load = () => {
      setMastered(getMasteredCards());
      setProgress(getEnglishProgress());
      const allAttempts = getAttempts();
      setAttempts(allAttempts);
      setAttemptIds(allAttempts.map((a) => a.examId));
      try {
        const raw = window.localStorage.getItem("v10_eng_exam_practice_v1");
        setExamPracticeMap(raw ? JSON.parse(raw) : {});
      } catch {
        setExamPracticeMap({});
      }
    };
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  const allEng = SAMPLE_QUESTIONS.filter((q) => q.subject === "anh");

  return (
    <div ref={engRootRef} className="space-y-6">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:p-5">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
          Tiếng Anh · Tuyển sinh vào 10 TP.HCM
        </span>
        <h1 className="mt-2 text-xl font-black sm:text-3xl">
          Ôn tập Tiếng Anh toàn diện
        </h1>
        <p className="mt-0.5 text-xs text-[var(--muted)] sm:text-sm">
          Chọn phần muốn ôn luyện bên dưới.
        </p>

        {/* 3 Compact Side-by-Side Feature Selector Cards */}
        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3.5">
          <button
            type="button"
            onClick={() => setTab("flashcard")}
            className={`group flex cursor-pointer flex-col items-center justify-between gap-1.5 rounded-2xl border-2 p-2.5 text-center transition-all duration-300 ease-out active:scale-[0.98] sm:flex-row sm:items-center sm:gap-3 sm:p-4 sm:text-left ${
              tab === "flashcard"
                ? "border-emerald-600 bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-sm"
            }`}
          >
            <div className="flex min-w-0 flex-col items-center gap-1.5 sm:flex-row sm:gap-3">
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl sm:h-11 sm:w-11 ${
                  tab === "flashcard"
                    ? "bg-white/20 text-white"
                    : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                }`}
              >
                <Layers className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-black leading-tight sm:truncate sm:text-base">
                  Ôn từ vựng
                </p>
                <p
                  className={`mt-0.5 hidden truncate text-xs sm:block ${
                    tab === "flashcard" ? "text-white/85" : "text-[var(--muted)]"
                  }`}
                >
                  Flashcard &amp; trắc nghiệm
                </p>
              </div>
            </div>
            <span
              className={`w-fit shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold sm:px-2.5 sm:text-[11px] ${
                tab === "flashcard"
                  ? "bg-white/25 text-white"
                  : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
              }`}
            >
              {SAMPLE_DECKS.length} chủ đề
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTab("chuyen-de")}
            className={`group flex cursor-pointer flex-col items-center justify-between gap-1.5 rounded-2xl border-2 p-2.5 text-center transition-all duration-300 ease-out active:scale-[0.98] sm:flex-row sm:items-center sm:gap-3 sm:p-4 sm:text-left ${
              tab === "chuyen-de"
                ? "border-red-800 bg-gradient-to-br from-red-700 to-rose-800 text-white shadow-md"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:-translate-y-0.5 hover:border-red-400 hover:shadow-sm"
            }`}
          >
            <div className="flex min-w-0 flex-col items-center gap-1.5 sm:flex-row sm:gap-3">
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl sm:h-11 sm:w-11 ${
                  tab === "chuyen-de"
                    ? "bg-white/20 text-white"
                    : "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300"
                }`}
              >
                <ListChecks className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-black leading-tight sm:truncate sm:text-base">
                  Chuyên đề
                </p>
                <p
                  className={`mt-0.5 hidden truncate text-xs sm:block ${
                    tab === "chuyen-de" ? "text-white/85" : "text-[var(--muted)]"
                  }`}
                >
                  Đọc hiểu, ngữ pháp, viết
                </p>
              </div>
            </div>
            <span
              className={`w-fit shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold sm:px-2.5 sm:text-[11px] ${
                tab === "chuyen-de"
                  ? "bg-white/25 text-white"
                  : "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300"
              }`}
            >
              {ENGLISH_SKILLS.length} phần
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTab("luyen-de")}
            className={`group flex cursor-pointer flex-col items-center justify-between gap-1.5 rounded-2xl border-2 p-2.5 text-center transition-all duration-300 ease-out active:scale-[0.98] sm:flex-row sm:items-center sm:gap-3 sm:p-4 sm:text-left ${
              tab === "luyen-de"
                ? "border-indigo-700 bg-gradient-to-br from-indigo-600 to-blue-700 text-white shadow-md"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-sm"
            }`}
          >
            <div className="flex min-w-0 flex-col items-center gap-1.5 sm:flex-row sm:gap-3">
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl sm:h-11 sm:w-11 ${
                  tab === "luyen-de"
                    ? "bg-white/20 text-white"
                    : "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                }`}
              >
                <Timer className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-black leading-tight sm:truncate sm:text-base">
                  Luyện đề
                </p>
                <p
                  className={`mt-0.5 hidden truncate text-xs sm:block ${
                    tab === "luyen-de" ? "text-white/85" : "text-[var(--muted)]"
                  }`}
                >
                  Đề tổng hợp 40 câu
                </p>
              </div>
            </div>
            <span
              className={`w-fit shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold sm:px-2.5 sm:text-[11px] ${
                tab === "luyen-de"
                  ? "bg-white/25 text-white"
                  : "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
              }`}
            >
              {PRACTICE_ENGLISH_EXAMS.length} đề
            </span>
          </button>
        </div>
      </div>

      {tab === "flashcard" ? (
        <div key="flashcard" className="animate-panel-switch grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
          {SAMPLE_DECKS.map((deck, idx) => {
            const done = deck.cards.filter((c) => mastered.includes(c.id)).length;
            const pct = deck.cards.length ? Math.round((done / deck.cards.length) * 100) : 0;

            return (
              <article
                key={deck.id}
                className="eng-tab-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition-shadow duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md"
              >
                <Link
                  href={`/flashcards/${deck.id}`}
                  className={`block bg-gradient-to-br ${deck.color} p-3 text-white sm:p-4`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      {deck.topic}
                    </span>
                    <Layers className="h-4 w-4 shrink-0 opacity-85" />
                  </div>
                  <h2 className="mt-2 line-clamp-2 text-sm font-extrabold leading-snug sm:mt-2.5 sm:text-base">
                    {deck.title}
                  </h2>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
                  <p className="hidden text-xs text-[var(--muted)] sm:line-clamp-2 sm:block">
                    {deck.description}
                  </p>

                  <div className="sm:mt-3">
                    <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
                      <span className="truncate">{done}/{deck.cards.length} từ</span>
                      <span className="text-emerald-700 dark:text-emerald-400">{pct}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--pill-bg)]">
                      <div
                        className="eng-progress-fill h-full origin-left rounded-full bg-emerald-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewDeck(deck)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow active:scale-95"
                    >
                      <Eye className="h-3.5 w-3.5" /> Xem bộ từ
                    </button>

                    <Link
                      href={`/flashcards/${deck.id}`}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-red-800 hover:underline dark:text-amber-300"
                    >
                      Học ngay <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : tab === "chuyen-de" ? (
        <div key="chuyen-de" className="animate-panel-switch grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
          {ENGLISH_SKILLS.map((sk, idx) => {
            const tests =
              sk.id === "multiple_choice"
                ? MCQ_TESTS
                : sk.id === "pronunciation"
                ? PRONUNCIATION_TESTS
                : sk.id === "stress"
                ? STRESS_TESTS
                : sk.id === "signs"
                ? SIGN_TESTS
                : sk.id === "reading"
                ? READING_TESTS
                : sk.id === "cloze"
                ? CLOZE_TESTS
                : sk.id === "wordform"
                ? WORDFORM_TESTS
                : sk.id === "dictionary"
                ? DICTIONARY_TESTS
                : sk.id === "rewrite"
                ? REWRITE_TESTS
                : [];
            const isTestSkill = tests.length > 0;
            const perTest = isTestSkill ? tests[0].questions.length : 0;

            const mockDone = isTestSkill
              ? tests.filter((t) => attemptIds.includes(t.id)).length
              : 0;
            const practicedDone = isTestSkill
              ? tests.filter((t) =>
                  t.questions.every((q) => progress[q.id] !== undefined)
                ).length
              : 0;

            const qs = !isTestSkill ? allEng.filter((q) => q.category === sk.id) : [];
            const simpleCorrect = !isTestSkill
              ? qs.filter((q) => progress[q.id] === q.correctIndex).length
              : 0;

            const barPct = isTestSkill
              ? Math.round((Math.max(mockDone, practicedDone) / tests.length) * 100)
              : qs.length
              ? Math.round((simpleCorrect / qs.length) * 100)
              : 0;

            const meta = SKILL_META[sk.id];
            const Icon = meta.icon;

            return (
              <Link
                key={sk.id}
                href={`/kiem-tra-anh/${sk.id}`}
                className="eng-tab-card group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition-shadow duration-300 ease-out hover:-translate-y-1 hover:shadow-lg active:scale-[0.985]"
              >
                <div className={`bg-gradient-to-br ${meta.color} p-3 text-white sm:p-4`}>
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="rounded-full bg-white/25 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                      {isTestSkill ? `${tests.length} ĐỀ` : meta.badge}
                    </span>
                    <Icon className="h-4 w-4 shrink-0 opacity-85" />
                  </div>
                  <h2 className="mt-2 line-clamp-2 text-sm font-extrabold leading-snug sm:text-base">
                    {sk.label}
                  </h2>
                  {isTestSkill && (
                    <p className="mt-0.5 hidden text-[11px] font-semibold text-white/85 sm:block">
                      ~{perTest} câu/đề · {tests[0].durationMinutes}p
                    </p>
                  )}
                </div>

                <div className="p-3 sm:p-4">
                  <p className="hidden min-h-[32px] text-[11px] leading-relaxed text-[var(--muted)] sm:line-clamp-2 sm:block">
                    {sk.desc}
                  </p>

                  <div className="sm:mt-2.5">
                    <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
                      <span className="truncate">
                        {isTestSkill ? `${mockDone}/${tests.length} đề` : `${simpleCorrect}/${qs.length} câu`}
                      </span>
                      <span className="text-emerald-700 dark:text-emerald-400">{barPct}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--pill-bg)]">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${barPct}%` }}
                      />
                    </div>
                    {isTestSkill && (
                      <p className="mt-1 hidden text-[10px] font-semibold text-[var(--muted)] sm:block">
                        Luyện xong: {practicedDone}/{tests.length} đề
                      </p>
                    )}
                  </div>

                  <div className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-red-800 group-hover:underline dark:text-amber-300">
                    {isTestSkill ? `Mở (${tests.length})` : "Mở"}{" "}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div key="luyen-de" className="animate-panel-switch space-y-4">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-xs sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-black text-[var(--ink)] sm:text-lg">
                  Bộ {PRACTICE_ENGLISH_EXAMS.length} đề luyện tập tổng hợp Tiếng Anh
                </h2>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  Câu hỏi đã được xáo trộn theo từng Part (giữ nguyên thứ tự Reading &amp; Cloze). Chọn <strong>Luyện tập</strong> (xem đáp án từng câu, có AI) hoặc <strong>Thực chiến 90p</strong>.
                </p>
              </div>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                40 câu / đề · 7 phần
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {PRACTICE_ENGLISH_EXAMS.map((exam, idx) => {
              const saved = examPracticeMap[exam.id];
              const mcqMap = saved?.mcq || {};
              const textMap = saved?.text || {};
              const checkedMap = saved?.checked || {};
              const checkedCount = exam.questions.filter((q) => Boolean(checkedMap[q.id])).length;
              const correctCount = exam.questions.filter(
                (q) => checkedMap[q.id] && isRealAnswerCorrect(q, mcqMap, textMap)
              ).length;
              const pct = Math.round((checkedCount / exam.questions.length) * 100);
              const bestAttempt = attempts
                .filter((a) => a.examId === exam.id)
                .reduce<ExamAttempt | null>(
                  (best, cur) => (!best || cur.score > best.score ? cur : best),
                  null
                );

              return (
                <article
                  key={exam.id}
                  className="eng-tab-card flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                        {exam.yearLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--muted)]">
                        <Clock className="h-3.5 w-3.5" /> {exam.durationMinutes}p · {exam.questions.length} câu
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-base font-black text-[var(--ink)]">
                      {exam.title}
                    </h3>

                    <div className="mt-3 rounded-xl bg-[var(--bg)] p-2.5">
                      <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
                        <span>Luyện tập</span>
                        <span className="text-emerald-700 dark:text-emerald-400">
                          {correctCount}/{exam.questions.length} đúng ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--pill-bg)]">
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="mt-1.5 flex items-center justify-between text-[11px] text-[var(--muted)]">
                        <span>Đã kiểm tra: {checkedCount}/{exam.questions.length}</span>
                        <span>
                          Thực chiến:{" "}
                          <strong className="text-[var(--ink)]">
                            {bestAttempt ? `${bestAttempt.score}/10` : "Chưa thi"}
                          </strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 flex flex-col gap-2">
                    <Link
                      href={`/de-thuc-chien/${exam.id}?mode=practice`}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-emerald-600 bg-emerald-50/70 text-xs font-extrabold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950/70"
                    >
                      <BookOpen className="h-3.5 w-3.5" /> Luyện tập (Có AI)
                    </Link>
                    <Link
                      href={`/de-thuc-chien/${exam.id}`}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-red-800 text-xs font-extrabold text-white transition hover:bg-red-900"
                    >
                      <Timer className="h-3.5 w-3.5" /> Thực chiến ({exam.durationMinutes} phút)
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      <VocabListModal
        deck={previewDeck}
        masteredIds={mastered}
        onMasteredChange={setMastered}
        onClose={() => setPreviewDeck(null)}
      />
    </div>
  );
}
