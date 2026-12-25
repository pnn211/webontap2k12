"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookA,
  BookOpenText,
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
import { ENGLISH_SKILLS, type EnglishCategory } from "@/types";
import { PROGRESS_SYNC_EVENT, getAttempts, getEnglishProgress } from "@/lib/storage";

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

export default function KiemTraAnhIndexPage() {
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [attemptIds, setAttemptIds] = useState<string[]>([]);

  useEffect(() => {
    const load = () => {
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
        <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
          Tiếng Anh · {ENGLISH_SKILLS.length} chuyên đề ·{" "}
          {MCQ_TESTS.length +
            PRONUNCIATION_TESTS.length +
            STRESS_TESTS.length +
            SIGN_TESTS.length +
            READING_TESTS.length +
            CLOZE_TESTS.length +
            WORDFORM_TESTS.length +
            DICTIONARY_TESTS.length +
            REWRITE_TESTS.length}{" "}
          đề luyện
        </span>
        <h1 className="mt-2 text-xl font-black sm:text-3xl">
          Ôn tập theo chuyên đề
        </h1>
        <p className="mt-0.5 text-xs text-[var(--muted)] sm:text-sm">
          Chọn <strong>Ôn từ vựng</strong> để học Flashcard hoặc luyện từng chuyên đề bên dưới.
        </p>

        {/* 2 Compact Side-by-Side Switcher Cards (always keeps Flashcards accessible) */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3.5">
          <Link
            href="/tieng-anh?tab=flashcard"
            className="group flex flex-col justify-between gap-2 rounded-2xl border-2 border-[var(--line)] bg-[var(--bg)] p-3 text-left text-[var(--ink)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-sm active:scale-[0.98] sm:flex-row sm:items-center sm:gap-3 sm:p-4"
          >
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 sm:h-11 sm:w-11">
                <Layers className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-black leading-tight sm:text-base">
                  Ôn từ vựng
                </p>
                <p className="mt-0.5 hidden truncate text-xs text-[var(--muted)] sm:block">
                  Flashcard &amp; trắc nghiệm
                </p>
              </div>
            </div>
            <span className="w-fit shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              {SAMPLE_DECKS.length} chủ đề
            </span>
          </Link>

          <div
            aria-current="page"
            className="flex flex-col justify-between gap-2 rounded-2xl border-2 border-red-800 bg-gradient-to-br from-red-700 to-rose-800 p-3 text-left text-white shadow-md sm:flex-row sm:items-center sm:gap-3 sm:p-4"
          >
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/20 text-white sm:h-11 sm:w-11">
                <ListChecks className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-black leading-tight sm:text-base">
                  Chuyên đề
                </p>
                <p className="mt-0.5 hidden truncate text-xs text-white/85 sm:block">
                  Đọc hiểu, ngữ pháp, viết
                </p>
              </div>
            </div>
            <span className="w-fit shrink-0 rounded-full bg-white/25 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
              {ENGLISH_SKILLS.length} phần
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
        {ENGLISH_SKILLS.map((sk) => {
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
              className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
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
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
