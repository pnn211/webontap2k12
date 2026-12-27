"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookA,
  BookOpenText,
  Eye,
  FilePenLine,
  Headphones,
  Layers,
  ListChecks,
  PenLine,
  Signpost,
  SpellCheck2,
  Type,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SAMPLE_DECKS, SAMPLE_QUESTIONS } from "@/data/sampleData";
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
  const [tab, setTab] = useState<"flashcard" | "chuyen-de">("flashcard");
  const [mastered, setMastered] = useState<string[]>([]);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [attemptIds, setAttemptIds] = useState<string[]>([]);
  const [previewDeck, setPreviewDeck] = useState<FlashcardDeck | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("tab");
    if (requested === "chuyen-de" || requested === "flashcard") {
      setTab(requested);
    }
    const load = () => {
      setMastered(getMasteredCards());
      setProgress(getEnglishProgress());
      setAttemptIds(getAttempts().map((a) => a.examId));
    };
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  const allEng = SAMPLE_QUESTIONS.filter((q) => q.subject === "anh");

  return (
    <div className="space-y-6">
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

        {/* 2 Compact Side-by-Side Feature Selector Cards */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3.5">
          <button
            type="button"
            onClick={() => setTab("flashcard")}
            className={`group flex cursor-pointer flex-col justify-between gap-2 rounded-2xl border-2 p-3 text-left transition-all duration-300 ease-out active:scale-[0.98] sm:flex-row sm:items-center sm:gap-3 sm:p-4 ${
              tab === "flashcard"
                ? "border-emerald-600 bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-sm"
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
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
                <p className="truncate text-sm font-black leading-tight sm:text-base">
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
              className={`w-fit shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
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
            className={`group flex cursor-pointer flex-col justify-between gap-2 rounded-2xl border-2 p-3 text-left transition-all duration-300 ease-out active:scale-[0.98] sm:flex-row sm:items-center sm:gap-3 sm:p-4 ${
              tab === "chuyen-de"
                ? "border-red-800 bg-gradient-to-br from-red-700 to-rose-800 text-white shadow-md"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:-translate-y-0.5 hover:border-red-400 hover:shadow-sm"
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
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
                <p className="truncate text-sm font-black leading-tight sm:text-base">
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
              className={`w-fit shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                tab === "chuyen-de"
                  ? "bg-white/25 text-white"
                  : "bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300"
              }`}
            >
              {ENGLISH_SKILLS.length} phần
            </span>
          </button>
        </div>
      </div>

      {tab === "flashcard" ? (
        <div key="flashcard" className="animate-panel-switch grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3">
          {SAMPLE_DECKS.map((deck, idx) => {
            const done = deck.cards.filter((c) => mastered.includes(c.id)).length;
            const pct = deck.cards.length ? Math.round((done / deck.cards.length) * 100) : 0;

            return (
              <article
                key={deck.id}
                style={{ animationDelay: `${idx * 45}ms` }}
                className="animate-card-rise group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md"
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
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreviewDeck(deck)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-bold text-[var(--ink)] transition hover:border-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                    >
                      <Eye className="h-3 w-3" /> Xem bộ từ
                    </button>

                    <Link
                      href={`/flashcards/${deck.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-red-800 hover:underline dark:text-amber-300"
                    >
                      Học ngay <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div key="chuyen-de" className="animate-panel-switch grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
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
                style={{ animationDelay: `${idx * 60}ms` }}
                className="animate-card-rise group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg active:scale-[0.985]"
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
